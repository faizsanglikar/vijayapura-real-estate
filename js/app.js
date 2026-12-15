import { COLONIES, HOUSE_STYLES, formatINR } from './data.js';

const STORAGE_CUSTOM_KEY = 'vjp_custom_layouts_v1';
const STORAGE_INQUIRIES_KEY = 'vjp_inquiries_v1';

const state = {
  view: 'explorer',
  goalFilter: 'all',
  plotFilter: 'all',
  essentialsTab: 'all',
  zoom: 1,
  colonies: [...COLONIES],
  selectedColonyId: COLONIES[0].id,
  selectedPlotId: COLONIES[0].layoutBlueprint.plots[0].id,
  selectedHouseStyle: null,
  inquiries: [],
  draftPins: [],
  draftImageDataUrl: '',
};

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getSelectedColony() {
  return state.colonies.find((c) => c.id === state.selectedColonyId) || state.colonies[0];
}

function getSelectedPlot(colony) {
  const plots = colony.layoutBlueprint?.plots || [];
  return plots.find((p) => p.id === state.selectedPlotId) || plots[0] || null;
}

async function fetchJsonSafe(url, options) {
  const res = await fetch(url, options);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

async function loadPlatformData() {
  let customLayouts = [];
  let inquiries = [];

  try {
    customLayouts = await fetchJsonSafe('/api/layouts');
    localStorage.setItem(STORAGE_CUSTOM_KEY, JSON.stringify(customLayouts));
  } catch {
    try {
      customLayouts = JSON.parse(localStorage.getItem(STORAGE_CUSTOM_KEY) || '[]');
    } catch {
      customLayouts = [];
    }
  }

  try {
    inquiries = await fetchJsonSafe('/api/inquiries');
    localStorage.setItem(STORAGE_INQUIRIES_KEY, JSON.stringify(inquiries));
  } catch {
    try {
      inquiries = JSON.parse(localStorage.getItem(STORAGE_INQUIRIES_KEY) || '[]');
    } catch {
      inquiries = [];
    }
  }

  state.colonies = [...customLayouts, ...COLONIES];
  state.inquiries = inquiries;

  const urlColonyId = new URLSearchParams(window.location.search).get('colony');
  if (urlColonyId && state.colonies.some((c) => c.id === urlColonyId)) {
    state.selectedColonyId = urlColonyId;
  } else if (!state.colonies.some((c) => c.id === state.selectedColonyId)) {
    state.selectedColonyId = state.colonies[0].id;
  }

  const activeColony = getSelectedColony();
  state.selectedPlotId = activeColony.layoutBlueprint?.plots?.[0]?.id || null;
}

/* ==================== NAVIGATION ==================== */
function switchView(viewName) {
  state.view = viewName;
  document.querySelectorAll('.nav-tab').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.view === viewName);
  });
  document.querySelectorAll('.view-section').forEach((sec) => {
    sec.classList.toggle('active', sec.id === `view-${viewName}`);
  });
  if (viewName === 'compare') renderCompareTable();
}

/* ==================== COLONY STRIP ==================== */
function renderColonyStrip() {
  const container = document.getElementById('colonyStrip');
  const filtered = state.colonies.filter((c) => {
    if (state.goalFilter === 'all') return true;
    return c.bestFor === state.goalFilter || c.bestFor === 'both';
  });

  if (!filtered.some((c) => c.id === state.selectedColonyId) && filtered.length > 0) {
    state.selectedColonyId = filtered[0].id;
    state.selectedPlotId = filtered[0].layoutBlueprint?.plots?.[0]?.id || null;
    state.selectedHouseStyle = null;
  }

  container.innerHTML = filtered
    .map((c) => {
      const isSelected = c.id === state.selectedColonyId;
      const availCount = (c.layoutBlueprint?.plots || []).filter((p) => p.status === 'available').length;
      const tagClass =
        c.bestFor === 'house' ? 'tag-house' : c.bestFor === 'investment' ? 'tag-investment' : 'tag-both';
      return `
        <button class="colony-card ${isSelected ? 'active' : ''}" data-colony-id="${escapeHtml(c.id)}">
          <div class="colony-card-top">
            <span class="colony-zone">${escapeHtml(c.locality)}</span>
            <span class="tag ${c.isCustom ? 'tag-custom' : tagClass}">
              ${c.isCustom ? 'Uploaded Copy' : escapeHtml(c.bestForLabel)}
            </span>
          </div>
          <div class="colony-title">${escapeHtml(c.name)}</div>
          <div class="colony-meta">
            <span><strong>₹${Number(c.pricePerSqFt).toLocaleString('en-IN')}/sq ft</strong> • ★ ${c.areaRating.overall.toFixed(1)}</span>
            <span>${availCount} plots open</span>
          </div>
        </button>
      `;
    })
    .join('');

  container.querySelectorAll('[data-colony-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.selectedColonyId = btn.dataset.colonyId;
      const col = getSelectedColony();
      state.selectedPlotId = col.layoutBlueprint?.plots?.[0]?.id || null;
      state.selectedHouseStyle = null;
      renderExplorer();
    });
  });
}

/* ==================== COLONY HERO + 2026 IMPORTANCE ==================== */
function renderColonyHero(colony) {
  const el = document.getElementById('colonyHeroCard');
  const imp = colony.importance2026;

  el.innerHTML = `
    <div class="colony-hero-top">
      <div>
        <span class="eyebrow">${escapeHtml(colony.zone)} • ${escapeHtml(colony.locality)}</span>
        <h2>${escapeHtml(colony.name)}</h2>
        <p class="muted small" style="margin-top:0.25rem; max-width: 720px;">${escapeHtml(colony.summary)}</p>
      </div>
      <div class="hero-badges">
        <span class="badge-pill">${escapeHtml(colony.approvalBadge)}</span>
        <span class="badge-pill">${escapeHtml(colony.roadSpecs)}</span>
        <span class="badge-pill">Est. ${escapeHtml(colony.growth2030)}</span>
      </div>
    </div>

    <div class="importance-box">
      <div class="importance-box-head">
        <h3>${escapeHtml(imp.headline)}</h3>
        <span class="year-pill">Present Year 2026 Outlook</span>
      </div>
      <ul class="importance-list">
        ${imp.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join('')}
      </ul>
      <div class="year-metrics">
        ${imp.yearHighlights
          .map(
            (m) => `
          <div class="year-metric">
            <div class="year-metric-label">${escapeHtml(m.label)}</div>
            <div class="year-metric-val">${escapeHtml(m.value)}</div>
          </div>
        `
          )
          .join('')}
      </div>
    </div>
  `;
}

/* ==================== INTERACTIVE LAYOUT COPY ==================== */
function matchesPlotFilter(plot) {
  if (state.plotFilter === 'all') return true;
  if (state.plotFilter === 'available') return plot.status === 'available';
  if (state.plotFilter === 'house') return plot.suitability === 'house' || plot.suitability === 'both';
  if (state.plotFilter === 'investment') return plot.suitability === 'investment' || plot.suitability === 'both';
  if (state.plotFilter === 'corner') return Boolean(plot.corner);
  return true;
}

function renderLayoutBlueprint(colony) {
  document.getElementById('layoutTitle').textContent = `${colony.name} — Layout Copy`;
  document.getElementById('layoutSubtitle').textContent =
    `${colony.layoutBlueprint.layoutCode} • ${colony.layoutBlueprint.orientationNote} • Rate ₹${colony.pricePerSqFt.toLocaleString('en-IN')}/sq ft`;

  const stage = document.getElementById('blueprintStage');
  stage.style.transform = `scale(${state.zoom})`;
  document.getElementById('zoomReadout').textContent = `${Math.round(state.zoom * 100)}%`;

  // Custom uploaded layout copy image + pins
  if (colony.layoutImageUrl) {
    const plots = colony.layoutBlueprint.plots || [];
    stage.innerHTML = `
      <div class="blueprint-sheet">
        <div class="sheet-header">
          <span>OFFICIAL UPLOADED LAYOUT COPY • ${escapeHtml(colony.layoutBlueprint.layoutCode)}</span>
          <span class="compass-badge">N ↑</span>
        </div>
        <div class="custom-layout-stage">
          <img src="${escapeHtml(colony.layoutImageUrl)}" alt="${escapeHtml(colony.name)} layout copy" />
          ${plots
            .map((p) => {
              const selected = p.id === state.selectedPlotId;
              const dimmed = !matchesPlotFilter(p);
              return `
                <button
                  type="button"
                  class="map-pin ${selected ? 'selected' : ''}"
                  style="left:${p.xPct}%; top:${p.yPct}%; opacity:${dimmed ? 0.25 : 1};"
                  data-plot-id="${escapeHtml(p.id)}"
                  title="${escapeHtml(p.number)} (${escapeHtml(p.dims)})"
                >
                  ${escapeHtml(p.number)}
                </button>
              `;
            })
            .join('')}
        </div>
      </div>
    `;
  } else {
    // Structured VUDA-style Architectural Blueprint Canvas
    const bp = colony.layoutBlueprint;
    const rows = [1, 2, 3]
      .map((rowNum) => bp.plots.filter((p) => p.row === rowNum))
      .filter((arr) => arr.length > 0);

    const renderPlotTile = (plot) => {
      const price = plot.sqft * colony.pricePerSqFt;
      const isSelected = plot.id === state.selectedPlotId;
      const dimmed = !matchesPlotFilter(plot);
      const suitBadge =
        plot.suitability === 'house'
          ? 'Home'
          : plot.suitability === 'investment'
          ? 'ROI'
          : 'Home+ROI';
      return `
        <button
          type="button"
          class="plot-tile ${escapeHtml(plot.status)} ${isSelected ? 'selected' : ''} ${dimmed ? 'dimmed' : ''}"
          style="grid-column: span ${plot.spanCol || 1};"
          data-plot-id="${escapeHtml(plot.id)}"
        >
          <div class="plot-tile-top">
            <span class="plot-num">${escapeHtml(plot.number)}</span>
            <span class="plot-badge">${plot.corner ? 'Corner' : suitBadge}</span>
          </div>
          <div class="plot-dims">${escapeHtml(plot.dims)} (${plot.sqft} sq ft)</div>
          <div class="plot-price">${formatINR(price)} • ${escapeHtml(plot.facing.split(' ')[0])}</div>
        </button>
      `;
    };

    stage.innerHTML = `
      <div class="blueprint-sheet">
        <div class="sheet-header">
          <span>VUDA LAYOUT COPY • ${escapeHtml(bp.layoutCode)} • ${escapeHtml(colony.totalAreaAcres)}</span>
          <span class="compass-badge">NORTH ↑</span>
        </div>

        <div class="road-strip"><span>${escapeHtml(bp.roadLabels.top)}</span></div>

        ${rows
          .map((rowPlots, idx) => {
            const totalCols = rowPlots.reduce((acc, p) => acc + (p.spanCol || 1), 0);
            const civicInsert =
              idx === rows.length - 1 && totalCols < 5
                ? `<div class="civic-park-tile" style="grid-column: span ${5 - totalCols};">${escapeHtml(bp.civicZoneLabel)}<br/>🌳 Civic Amenity</div>`
                : '';
            const roadBetween =
              idx === 0
                ? `<div class="road-strip"><span>${escapeHtml(bp.roadLabels.middleHorizontal)}</span></div>`
                : idx === 1
                ? `<div class="road-strip"><span>${escapeHtml(bp.roadLabels.middleVertical)}</span></div>`
                : '';
            return `
              <div class="plots-grid-row">
                ${rowPlots.map(renderPlotTile).join('')}
                ${civicInsert}
              </div>
              ${roadBetween}
            `;
          })
          .join('')}

        <div class="road-strip"><span>${escapeHtml(bp.roadLabels.bottom)}</span></div>
      </div>
    `;
  }

  stage.querySelectorAll('[data-plot-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.selectedPlotId = btn.dataset.plotId;
      state.selectedHouseStyle = null;
      renderLayoutBlueprint(colony);
      renderPlotInspector(colony);
    });
  });
}

/* ==================== NEARBY ESSENTIALS ==================== */
function renderEssentials(colony) {
  const container = document.getElementById('essentialsCard');
  const e = colony.nearbyEssentials;
  const groups = [
    { key: 'marts', label: 'Shops & Marts', items: e.marts || [] },
    { key: 'markets', label: 'Vegetable Market & Village', items: e.markets || [] },
    { key: 'hospitals', label: 'Hospitals & Emergency', items: e.hospitals || [] },
    { key: 'schools', label: 'Nearby Schools & Colleges', items: e.schools || [] },
  ];

  const tabs = [{ key: 'all', label: 'All Essentials' }, ...groups.map((g) => ({ key: g.key, label: g.label }))];
  const visibleItems =
    state.essentialsTab === 'all'
      ? groups.flatMap((g) => g.items.map((item) => ({ ...item, category: g.label, catKey: g.key })))
      : (groups.find((g) => g.key === state.essentialsTab)?.items || []).map((item) => ({
          ...item,
          category: groups.find((g) => g.key === state.essentialsTab)?.label,
          catKey: state.essentialsTab,
        }));

  container.innerHTML = `
    <div class="card-header" style="margin-bottom:0.7rem;">
      <div>
        <span class="eyebrow">Daily Life &amp; Safety Radius</span>
        <h3>Nearby Marts, Vegetable Markets, Hospitals, Emergency &amp; Schools</h3>
      </div>
    </div>

    <div class="essentials-tabs">
      ${tabs
        .map(
          (t) => `
        <button class="chip ${state.essentialsTab === t.key ? 'active' : ''}" data-ess-tab="${t.key}">
          ${escapeHtml(t.label)}
        </button>
      `
        )
        .join('')}
    </div>

    <div class="essential-list">
      ${visibleItems
        .map(
          (item) => `
        <div class="essential-item cat-${escapeHtml(item.catKey || 'marts')}">
          <div class="essential-top">
            <span class="essential-name">${escapeHtml(item.name)}</span>
            <span class="distance-pill">${escapeHtml(item.distance)}</span>
          </div>
          <span class="eyebrow" style="margin:0; font-size:0.65rem;">${escapeHtml(item.category)}</span>
          <p class="muted small">${escapeHtml(item.note)}</p>
        </div>
      `
        )
        .join('')}
    </div>
  `;

  container.querySelectorAll('[data-ess-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.essentialsTab = btn.dataset.essTab;
      renderEssentials(colony);
    });
  });
}

/* ==================== PLOT INSPECTOR (HOUSE EXAMPLE, RATING, RESIDENTS) ==================== */
function renderPlotInspector(colony) {
  const sidebar = document.getElementById('plotInspector');
  const plot = getSelectedPlot(colony);

  if (!plot) {
    sidebar.innerHTML = `
      <div class="card">
        <h3>Select a Plot</h3>
        <p class="muted small" style="margin-top:0.35rem;">Click any plot on the layout copy to preview a house design, area rating, and colony resident profile.</p>
      </div>
    `;
    return;
  }

  const totalPrice = plot.sqft * colony.pricePerSqFt;
  const activeStyleKey = state.selectedHouseStyle || plot.houseStyle || 'duplex';
  const houseStyle = HOUSE_STYLES[activeStyleKey] || HOUSE_STYLES.duplex;
  const estBuiltSqft = Math.round(plot.sqft * houseStyle.builtUpRatio);
  const estBuildCost = estBuiltSqft * houseStyle.costPerSqFt;
  const statusLabel =
    plot.status === 'available' ? 'Available Now' : plot.status === 'reserved' ? 'Reserved' : 'Sold / Built';
  const statusClass =
    plot.status === 'available' ? 'tag-house' : plot.status === 'reserved' ? 'tag-investment' : 'tag-both';

  sidebar.innerHTML = `
    <div class="card">
      <div class="plot-hero-header">
        <div>
          <span class="eyebrow">Selected Plot Details</span>
          <h3>${escapeHtml(plot.number)} — ${escapeHtml(colony.locality)}</h3>
          <p class="muted small">${escapeHtml(plot.highlights || '')}</p>
        </div>
        <span class="tag ${statusClass}">${statusLabel}</span>
      </div>

      <div class="plot-specs-grid">
        <div class="spec-box">
          <div class="spec-label">Dimensions</div>
          <div class="spec-val">${escapeHtml(plot.dims)} (${plot.sqft} sq ft)</div>
        </div>
        <div class="spec-box">
          <div class="spec-label">Plot Price</div>
          <div class="spec-val">${formatINR(totalPrice)}</div>
        </div>
        <div class="spec-box">
          <div class="spec-label">Facing &amp; Road</div>
          <div class="spec-val">${escapeHtml(plot.facing)} • ${escapeHtml(plot.roadWidth)}</div>
        </div>
        <div class="spec-box">
          <div class="spec-label">Best For</div>
          <div class="spec-val">${
            plot.suitability === 'house'
              ? 'Immediate Home'
              : plot.suitability === 'investment'
              ? 'Future Investment'
              : 'Home + Investment'
          }</div>
        </div>
      </div>

      <!-- House Example Visualization -->
      <div class="inspector-section">
        <span class="eyebrow">If You Build a House on ${escapeHtml(plot.number)}</span>
        <h4>Future Home Visual Example</h4>
        <div class="house-style-tabs">
          ${Object.values(HOUSE_STYLES)
            .map(
              (st) => `
            <button class="chip ${st.id === houseStyle.id ? 'active' : ''}" data-house-style="${st.id}">
              ${st.id === 'duplex' ? 'Duplex' : st.id === 'villa' ? 'Villa' : st.id === 'compact' ? '2BHK' : 'Corner+Shop'}
            </button>
          `
            )
            .join('')}
        </div>
        <div class="house-preview-frame">
          <img class="house-preview-img" src="${escapeHtml(houseStyle.image)}" alt="${escapeHtml(houseStyle.name)}" />
          <div class="house-preview-body">
            <strong>${escapeHtml(houseStyle.name)}</strong>
            <p class="muted small">${escapeHtml(houseStyle.floors)} • Est. ${estBuiltSqft.toLocaleString('en-IN')} sq ft built-up</p>
            <p class="small">${escapeHtml(houseStyle.rooms)}</p>
            <div class="house-cost-row">
              <span>Est. Construction Cost (Vijayapura)</span>
              <strong>~${formatINR(estBuildCost)}</strong>
            </div>
            <div class="vastu-note">
              <strong>Facing Note (${escapeHtml(plot.facing)}):</strong> ${escapeHtml(houseStyle.vastuTip)}
            </div>
          </div>
        </div>
      </div>

      <!-- Area Rating -->
      <div class="inspector-section">
        <span class="eyebrow">Colony Infrastructure &amp; Livability</span>
        <h4>Area Rating</h4>
        <div class="rating-overall">
          <div class="rating-score-box">${colony.areaRating.overall.toFixed(1)} ★</div>
          <div>
            <strong>${escapeHtml(colony.name)}</strong>
            <p class="muted small">Livability ${colony.livabilityScore}/10 • Investment ${colony.investmentScore}/10</p>
          </div>
        </div>
        <div class="rating-bars">
          ${colony.areaRating.breakdown
            .map((r, idx) => {
              const barPalette = ['#0d9488', '#0284c7', '#4f46e5', '#16a34a', '#e11d48', '#d97706'];
              const barColor = barPalette[idx % barPalette.length];
              return `
            <div class="rating-bar-row">
              <div class="rating-bar-label">
                <span>${escapeHtml(r.label)}</span>
                <span>${r.score.toFixed(1)} / 5</span>
              </div>
              <div class="bar-track">
                <div class="bar-fill" style="width:${(r.score / 5) * 100}%; background:${barColor};"></div>
              </div>
            </div>
          `;
            })
            .join('')}
        </div>
      </div>

      <!-- Who Lives in This Colony -->
      <div class="inspector-section">
        <span class="eyebrow">Neighborhood Community</span>
        <h4>Who Lives in This Colony</h4>
        <div class="resident-occupancy">
          <span>Colony Occupancy</span>
          <strong>${colony.residentProfile.occupancyBuiltPct}% Homes Built • ${100 - colony.residentProfile.occupancyBuiltPct}% Open Plots</strong>
        </div>
        <p class="muted small">${escapeHtml(colony.residentProfile.summary)}</p>
        <div class="vibe-tags">
          ${colony.residentProfile.vibeTags.map((t) => `<span class="vibe-tag">${escapeHtml(t)}</span>`).join('')}
        </div>
        <div class="resident-groups">
          ${colony.residentProfile.groups
            .map(
              (g) => `
            <div class="resident-row">
              <div class="resident-row-top">
                <span>${escapeHtml(g.role)}</span>
                <span>${g.share}%</span>
              </div>
              <div class="bar-track">
                <div class="bar-fill" style="width:${g.share}%; background:${escapeHtml(g.color)}"></div>
              </div>
            </div>
          `
            )
            .join('')}
        </div>
      </div>

      <div class="inspector-section" style="display:flex; gap:0.6rem; flex-wrap:wrap;">
        <button class="btn btn-primary" style="flex:1;" id="inspectorVisitBtn">
          Book Visit for ${escapeHtml(plot.number)}
        </button>
      </div>
    </div>
  `;

  sidebar.querySelectorAll('[data-house-style]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.selectedHouseStyle = btn.dataset.houseStyle;
      renderPlotInspector(colony);
    });
  });

  document.getElementById('inspectorVisitBtn')?.addEventListener('click', openInquiryModal);
}

/* ==================== COMPARE LOCATIONS ==================== */
function renderCompareTable() {
  const wrap = document.getElementById('compareTableWrap');
  wrap.innerHTML = `
    <table class="compare-table">
      <thead>
        <tr>
          <th>Colony &amp; Location</th>
          <th>Rate / sq ft</th>
          <th>Best Goal</th>
          <th>2026 Highlight</th>
          <th>Area Rating</th>
          <th>Who Lives Here</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        ${state.colonies
          .map(
            (c) => `
          <tr>
            <td>
              <strong>${escapeHtml(c.name)}</strong><br/>
              <span class="muted small">${escapeHtml(c.locality)}</span>
            </td>
            <td><strong>₹${Number(c.pricePerSqFt).toLocaleString('en-IN')}</strong><br/><span class="muted small">${escapeHtml(c.growth2030)}</span></td>
            <td>${escapeHtml(c.bestForLabel)}</td>
            <td style="max-width:260px;"><span class="small">${escapeHtml(c.importance2026.points[0] || '')}</span></td>
            <td><strong>${c.areaRating.overall.toFixed(1)} / 5.0</strong><br/><span class="muted small">${c.residentProfile.occupancyBuiltPct}% built</span></td>
            <td style="max-width:220px;"><span class="small">${escapeHtml(c.residentProfile.groups[0]?.role || 'Mixed Families')} (${c.residentProfile.groups[0]?.share || 50}%)</span></td>
            <td><button class="btn btn-outline btn-xs" data-jump-colony="${escapeHtml(c.id)}">Open Layout</button></td>
          </tr>
        `
          )
          .join('')}
      </tbody>
    </table>
  `;

  wrap.querySelectorAll('[data-jump-colony]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.selectedColonyId = btn.dataset.jumpColony;
      const col = getSelectedColony();
      state.selectedPlotId = col.layoutBlueprint?.plots?.[0]?.id || null;
      switchView('explorer');
      renderExplorer();
    });
  });
}

/* ==================== SITE VISIT MODAL ==================== */
function openInquiryModal() {
  const colony = getSelectedColony();
  const plot = getSelectedPlot(colony);
  document.getElementById('inqContext').value = `${colony.name}${plot ? ` — ${plot.number} (${plot.dims})` : ''}`;
  document.getElementById('inquiryStatusMsg').textContent = '';
  document.getElementById('inquiryModal').hidden = false;
}

function closeInquiryModal() {
  document.getElementById('inquiryModal').hidden = true;
}

function setupModalEvents() {
  document.getElementById('openInquiryBtn').addEventListener('click', openInquiryModal);
  document.getElementById('closeInquiryModal').addEventListener('click', closeInquiryModal);
  document.getElementById('cancelInquiryBtn').addEventListener('click', closeInquiryModal);

  document.getElementById('inquiryForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const colony = getSelectedColony();
    const plot = getSelectedPlot(colony);
    const payload = {
      name: document.getElementById('inqName').value.trim(),
      phone: document.getElementById('inqPhone').value.trim(),
      intent: document.getElementById('inqIntent').value,
      colonyId: colony.id,
      colonyName: colony.name,
      plotId: plot?.id || '',
      plotLabel: plot ? `${plot.number} (${plot.dims})` : '',
      message: document.getElementById('inqMessage').value.trim(),
    };

    try {
      const saved = await fetchJsonSafe('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      state.inquiries.unshift(saved);
    } catch {
      state.inquiries.unshift({ ...payload, id: `inq-${Date.now()}` });
    }

    localStorage.setItem(STORAGE_INQUIRIES_KEY, JSON.stringify(state.inquiries));
    document.getElementById('inquiryStatusMsg').textContent =
      'Request saved! Our Vijayapura team will contact you shortly.';
    document.getElementById('inquiryForm').reset();
    setTimeout(closeInquiryModal, 1100);
  });
}

/* ==================== MAIN RENDER ==================== */
function renderExplorer() {
  renderColonyStrip();
  const colony = getSelectedColony();
  renderColonyHero(colony);
  renderLayoutBlueprint(colony);
  renderEssentials(colony);
  renderPlotInspector(colony);
}

function setupControls() {
  document.querySelectorAll('.nav-tab').forEach((btn) => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });

  document.querySelectorAll('.goal-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.goalFilter = btn.dataset.goal;
      document.querySelectorAll('.goal-pill').forEach((b) => b.classList.toggle('active', b === btn));
      renderExplorer();
    });
  });

  document.querySelectorAll('#plotFilterPills .chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.plotFilter = btn.dataset.plotFilter;
      document
        .querySelectorAll('#plotFilterPills .chip')
        .forEach((b) => b.classList.toggle('active', b === btn));
      renderLayoutBlueprint(getSelectedColony());
    });
  });

  document.getElementById('zoomInBtn').addEventListener('click', () => {
    state.zoom = Math.min(1.5, Math.round((state.zoom + 0.15) * 100) / 100);
    renderLayoutBlueprint(getSelectedColony());
  });

  document.getElementById('zoomOutBtn').addEventListener('click', () => {
    state.zoom = Math.max(0.75, Math.round((state.zoom - 0.15) * 100) / 100);
    renderLayoutBlueprint(getSelectedColony());
  });

  document.getElementById('printLayoutBtn').addEventListener('click', () => window.print());
}

async function init() {
  setupControls();
  setupModalEvents();
  await loadPlatformData();
  renderExplorer();
}

init();
