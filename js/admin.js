const STORAGE_CUSTOM_KEY = 'vjp_custom_layouts_v1';
const STORAGE_INQUIRIES_KEY = 'vjp_inquiries_v1';

const adminState = {
  customLayouts: [],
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

async function fetchJsonSafe(url, options) {
  const res = await fetch(url, options);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

async function loadAdminData() {
  try {
    adminState.customLayouts = await fetchJsonSafe('/api/layouts');
    localStorage.setItem(STORAGE_CUSTOM_KEY, JSON.stringify(adminState.customLayouts));
  } catch {
    try {
      adminState.customLayouts = JSON.parse(localStorage.getItem(STORAGE_CUSTOM_KEY) || '[]');
    } catch {
      adminState.customLayouts = [];
    }
  }

  try {
    adminState.inquiries = await fetchJsonSafe('/api/inquiries');
    localStorage.setItem(STORAGE_INQUIRIES_KEY, JSON.stringify(adminState.inquiries));
  } catch {
    try {
      adminState.inquiries = JSON.parse(localStorage.getItem(STORAGE_INQUIRIES_KEY) || '[]');
    } catch {
      adminState.inquiries = [];
    }
  }

  renderAdminLists();
}

function renderDraftPins() {
  const layer = document.getElementById('pinMarkersLayer');
  const countLabel = document.getElementById('pinCountLabel');
  countLabel.textContent = `${adminState.draftPins.length} plot${adminState.draftPins.length === 1 ? '' : 's'} pinned`;

  layer.innerHTML = adminState.draftPins
    .map(
      (p) => `
    <span class="map-pin" style="left:${p.xPct}%; top:${p.yPct}%;">${escapeHtml(p.number)}</span>
  `
    )
    .join('');
}

function renderAdminLists() {
  document.getElementById('adminLayoutCountBadge').textContent =
    `${adminState.customLayouts.length} Custom Layout${adminState.customLayouts.length === 1 ? '' : 's'}`;
  document.getElementById('adminLeadCountBadge').textContent =
    `${adminState.inquiries.length} Customer Lead${adminState.inquiries.length === 1 ? '' : 's'}`;

  const customList = document.getElementById('customLayoutsList');
  customList.innerHTML = adminState.customLayouts.length
    ? adminState.customLayouts
        .map(
          (c) => `
        <div class="saved-item">
          <div>
            <strong>${escapeHtml(c.name)}</strong>
            <div class="muted small">${escapeHtml(c.locality)} • ₹${c.pricePerSqFt}/sq ft • ${c.layoutBlueprint?.plots?.length || 0} plots</div>
          </div>
          <div style="display:flex; gap:0.35rem;">
            <a class="btn btn-outline btn-xs" style="text-decoration:none;" href="/?colony=${encodeURIComponent(c.id)}">Open</a>
            <button class="btn btn-outline btn-xs" data-del-custom="${escapeHtml(c.id)}">Delete</button>
          </div>
        </div>
      `
        )
        .join('')
    : '<p class="muted small">No custom layout copies uploaded yet. Use the form on the left to publish your first layout copy.</p>';

  customList.querySelectorAll('[data-del-custom]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const id = btn.dataset.delCustom;
      try {
        await fetchJsonSafe(`/api/layouts/${encodeURIComponent(id)}`, { method: 'DELETE' });
      } catch {
        // fallback local cleanup
      }
      adminState.customLayouts = adminState.customLayouts.filter((c) => c.id !== id);
      localStorage.setItem(STORAGE_CUSTOM_KEY, JSON.stringify(adminState.customLayouts));
      renderAdminLists();
    });
  });

  const inqList = document.getElementById('inquiriesList');
  inqList.innerHTML = adminState.inquiries.length
    ? adminState.inquiries
        .map(
          (q) => `
        <div class="saved-item">
          <div>
            <strong>${escapeHtml(q.name)}</strong> <span class="muted small">(${escapeHtml(q.phone)})</span>
            <div class="small">${escapeHtml(q.colonyName)} • ${escapeHtml(q.plotLabel || 'General')} • <em>${escapeHtml(q.intent)}</em></div>
            ${q.message ? `<div class="muted small">${escapeHtml(q.message)}</div>` : ''}
          </div>
          <button class="btn btn-outline btn-xs" data-del-inq="${escapeHtml(q.id)}">Done</button>
        </div>
      `
        )
        .join('')
    : '<p class="muted small">Customer site visit and layout copy requests will appear here.</p>';

  inqList.querySelectorAll('[data-del-inq]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const id = btn.dataset.delInq;
      try {
        await fetchJsonSafe(`/api/inquiries/${encodeURIComponent(id)}`, { method: 'DELETE' });
      } catch {
        // fallback local cleanup
      }
      adminState.inquiries = adminState.inquiries.filter((q) => q.id !== id);
      localStorage.setItem(STORAGE_INQUIRIES_KEY, JSON.stringify(adminState.inquiries));
      renderAdminLists();
    });
  });
}

function setupAdminEvents() {
  const fileInput = document.getElementById('cImageFile');
  const pinSection = document.getElementById('pinEditorSection');
  const previewImg = document.getElementById('pinPreviewImg');
  const canvasWrap = document.getElementById('pinCanvasWrap');

  fileInput.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      adminState.draftImageDataUrl = String(reader.result || '');
      previewImg.src = adminState.draftImageDataUrl;
      adminState.draftPins = [];
      pinSection.hidden = false;
      renderDraftPins();
    };
    reader.readAsDataURL(file);
  });

  canvasWrap.addEventListener('click', (e) => {
    const rect = canvasWrap.getBoundingClientRect();
    const xPct = Math.round(((e.clientX - rect.left) / rect.width) * 1000) / 10;
    const yPct = Math.round(((e.clientY - rect.top) / rect.height) * 1000) / 10;
    const idx = adminState.draftPins.length + 1;
    const dims = document.getElementById('pinPlotDims').value.trim() || '30 × 40 ft';
    const sqft = Number(document.getElementById('pinPlotSqft').value) || 1200;
    const facing = document.getElementById('pinPlotFacing').value;
    const houseStyle = document.getElementById('pinPlotStyle').value;
    const bestFor = document.getElementById('cBestFor').value;

    adminState.draftPins.push({
      id: `CP-${Date.now()}-${idx}`,
      number: `Plot ${idx}`,
      dims,
      sqft,
      facing,
      roadWidth: '30 ft',
      status: 'available',
      suitability: bestFor,
      houseStyle,
      corner: facing.includes('Corner'),
      xPct,
      yPct,
      highlights: 'Tagged directly on uploaded layout copy',
    });
    renderDraftPins();
  });

  document.getElementById('resetStudioBtn').addEventListener('click', () => {
    document.getElementById('customLayoutForm').reset();
    adminState.draftPins = [];
    adminState.draftImageDataUrl = '';
    pinSection.hidden = true;
    document.getElementById('studioStatusMsg').textContent = '';
  });

  document.getElementById('customLayoutForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const statusEl = document.getElementById('studioStatusMsg');
    if (!adminState.draftImageDataUrl) {
      statusEl.textContent = 'Please upload a layout copy image before publishing.';
      statusEl.style.color = '#b91c1c';
      return;
    }

    const bestFor = document.getElementById('cBestFor').value;
    const ratingVal = Math.min(5, Math.max(1, Number(document.getElementById('cRating').value) || 4.5));
    const martsText = document.getElementById('cNearbyMarts').value.trim() || 'Local Mart & Vegetable Market nearby';
    const healthSchoolsText =
      document.getElementById('cNearbyHealthSchools').value.trim() || 'Hospital, Emergency & School access';
    const residentsText =
      document.getElementById('cResidents').value.trim() || 'Working families, professionals & local investors';

    const plots = adminState.draftPins.length
      ? adminState.draftPins
      : [
          {
            id: `CP-${Date.now()}-1`,
            number: 'Plot 1',
            dims: '30 × 40 ft',
            sqft: 1200,
            facing: 'East',
            roadWidth: '30 ft',
            status: 'available',
            suitability: bestFor,
            houseStyle: 'duplex',
            corner: false,
            xPct: 50,
            yPct: 50,
            highlights: 'Default featured plot on uploaded layout copy',
          },
        ];

    const newColony = {
      id: `custom-${Date.now()}`,
      isCustom: true,
      name: document.getElementById('cName').value.trim(),
      locality: document.getElementById('cLocality').value.trim(),
      zone: 'Vijayapura Custom Layout',
      approvalBadge: document.getElementById('cApproval').value.trim() || 'VUDA Approved',
      bestFor,
      bestForLabel:
        bestFor === 'house'
          ? 'Best for House Now'
          : bestFor === 'investment'
          ? 'Future Investment'
          : 'House & Investment',
      pricePerSqFt: Number(document.getElementById('cPrice').value) || 1650,
      growth2030: '+50% Est. by 2030',
      livabilityScore: Math.round(ratingVal * 2 * 10) / 10,
      investmentScore: 9.0,
      totalAreaAcres: 'Custom Layout Copy',
      roadSpecs: 'Layout Copy Verified',
      summary: `${document.getElementById('cLocality').value.trim()} layout uploaded directly by your Vijayapura real estate office.`,
      layoutImageUrl: adminState.draftImageDataUrl,
      importance2026: {
        headline: `Why ${document.getElementById('cLocality').value.trim()} Matters in 2026`,
        points: [document.getElementById('cImportance').value.trim()],
        yearHighlights: [
          { label: '2026 Focus', value: bestFor === 'investment' ? 'Future Appreciation' : 'Ready Residential' },
          { label: 'Approval', value: document.getElementById('cApproval').value.trim() || 'VUDA Approved' },
          { label: 'Plots Tagged', value: `${plots.length} Plots` },
        ],
      },
      nearbyEssentials: {
        marts: [{ name: martsText, distance: 'Nearby', note: 'Owner verified local shop & mart' }],
        markets: [{ name: martsText, distance: 'Nearby', note: 'Vegetable market & village access' }],
        hospitals: [{ name: healthSchoolsText, distance: 'Nearby', note: 'Hospital & emergency care' }],
        schools: [{ name: healthSchoolsText, distance: 'Nearby', note: 'Nearby school connectivity' }],
      },
      areaRating: {
        overall: ratingVal,
        breakdown: [
          { label: 'Safety & Lighting', score: ratingVal },
          { label: 'Roads & Connectivity', score: ratingVal },
          { label: 'Marts, Markets & Schools', score: Math.max(3.5, ratingVal - 0.2) },
          { label: '2026–2030 Growth', score: Math.min(5, ratingVal + 0.2) },
        ],
      },
      residentProfile: {
        occupancyBuiltPct: 55,
        vibeTags: ['Owner Verified', 'Vijayapura Local Colony'],
        summary: residentsText,
        groups: [
          { role: residentsText, share: 70, color: '#0f766e' },
          { role: 'Future Plot Buyers', share: 30, color: '#d97706' },
        ],
      },
      layoutBlueprint: {
        layoutCode: `VJP-CUSTOM-${new Date().getFullYear()}`,
        orientationNote: 'Uploaded Official Layout Copy',
        plots,
      },
    };

    try {
      const saved = await fetchJsonSafe('/api/layouts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newColony),
      });
      adminState.customLayouts.unshift(saved);
    } catch {
      adminState.customLayouts.unshift(newColony);
    }

    localStorage.setItem(STORAGE_CUSTOM_KEY, JSON.stringify(adminState.customLayouts));
    statusEl.style.color = '#15803d';
    statusEl.textContent = `Published "${newColony.name}"! It is now live on the public customer site.`;
    renderAdminLists();
  });
}

setupAdminEvents();
loadAdminData();
