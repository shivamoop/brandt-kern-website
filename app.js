(() => {
  'use strict';

  // --- Background Story Video Play/Pause Control ---
  const visionVideo = document.getElementById('visionVideo');
  const visionToggleBtn = document.getElementById('visionToggleBtn');
  if (visionVideo && visionToggleBtn) {
    const hasSource = Boolean(visionVideo.querySelector('source[src]'));
    if (!hasSource) {
      visionToggleBtn.setAttribute('hidden', '');
    } else {
      const iconEl = visionToggleBtn.querySelector('.toggle-icon');
      const textEl = visionToggleBtn.querySelector('.toggle-text');
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const syncVideoBtn = (isPaused) => {
        visionToggleBtn.setAttribute('aria-pressed', String(isPaused));
        visionToggleBtn.setAttribute('aria-label', isPaused ? 'Play background video' : 'Pause background video');
        if (iconEl) iconEl.innerHTML = isPaused ? '&#9654;' : '&#10074;&#10074;';
        if (textEl) textEl.textContent = isPaused ? 'Play Motion' : 'Pause Motion';
      };

      if (prefersReduced) {
        visionVideo.pause();
        syncVideoBtn(true);
      }

      visionToggleBtn.addEventListener('click', () => {
        if (visionVideo.paused) {
          visionVideo.play().catch(() => {});
          syncVideoBtn(false);
        } else {
          visionVideo.pause();
          syncVideoBtn(true);
        }
      });
    }
  }

  // --- Mobile Navigation Toggle ---
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');
  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', () => {
      const isHidden = mobileNav.hasAttribute('hidden');
      if (isHidden) {
        mobileNav.removeAttribute('hidden');
        mobileMenuBtn.setAttribute('aria-expanded', 'true');
      } else {
        mobileNav.setAttribute('hidden', '');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      }
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.setAttribute('hidden', '');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // --- Portfolio Category Filter ---
  const filterBtns = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.product-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      productCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        if (match) {
          card.removeAttribute('hidden');
        } else {
          card.setAttribute('hidden', '');
        }
      });
    });
  });

  // Ensure anchor links to specific product cards reset filter if needed
  document.querySelectorAll('a[href^="#product-"]').forEach((anchor) => {
    anchor.addEventListener('click', () => {
      const allBtn = document.querySelector('.filter-btn[data-filter="all"]');
      if (allBtn && !allBtn.classList.contains('active')) {
        allBtn.click();
      }
    });
  });

  // --- Explorer Tabs ---
  const expTabs = document.querySelectorAll('.exp-tab');
  const expPanels = document.querySelectorAll('.exp-panel');

  expTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      expTabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      expPanels.forEach((panel) => {
        if (panel.id === `panel-${target}`) {
          panel.classList.add('active');
          panel.removeAttribute('hidden');
        } else {
          panel.classList.remove('active');
          panel.setAttribute('hidden', '');
        }
      });
    });
  });

  // --- Novasil Configurator State ---
  const novasilState = {
    geometry: 'Round',
    surface: 'Micro-Textured',
    projection: 'Moderate'
  };

  const novasilProjData = {
    Low: { code: 'LP', vol: '120 cc – 480 cc', base: '9.2 cm – 14.5 cm', proj: '2.4 cm – 3.3 cm', gel: 'Grade I Soft Cohesive' },
    Moderate: { code: 'MP', vol: '150 cc – 650 cc', base: '9.5 cm – 14.8 cm', proj: '3.4 cm – 5.1 cm', gel: 'Grade II Form-Stable' },
    High: { code: 'HP', vol: '185 cc – 750 cc', base: '9.8 cm – 15.0 cm', proj: '4.2 cm – 6.2 cm', gel: 'Grade II/III High Cohesive' },
    Ultra: { code: 'UHP', vol: '220 cc – 850 cc', base: '10.0 cm – 15.2 cm', proj: '5.0 cm – 7.1 cm', gel: 'Grade III Sculpted Cohesive' }
  };

  function updateNovasilReadout() {
    const geomCode = novasilState.geometry === 'Round' ? 'R' : 'AN';
    const surfCode = novasilState.surface === 'Micro-Textured' ? 'MT' : 'SM';
    const proj = novasilProjData[novasilState.projection];
    const gelText = novasilState.geometry === 'Anatomical' ? 'Grade III Form-Stable Dual Gel' : proj.gel;

    document.getElementById('novasilRef').textContent = `REF BK-NV-${geomCode}-${surfCode}-${proj.code}`;
    document.getElementById('novasilVolume').textContent = proj.vol;
    document.getElementById('novasilBase').textContent = proj.base;
    document.getElementById('novasilProj').textContent = proj.proj;
    document.getElementById('novasilGel').textContent = gelText;
  }

  // --- Aurasil Configurator State ---
  const aurasilState = {
    aurasilPort: 'Integrated',
    aurasilZone: 'Breast'
  };

  function updateAurasilReadout() {
    const isInt = aurasilState.aurasilPort === 'Integrated';
    const isBreast = aurasilState.aurasilZone === 'Breast';
    const ref = `REF BK-AU-${isInt ? 'INT' : 'REM'}-${isBreast ? 'BR' : 'CF'}`;
    document.getElementById('aurasilRef').textContent = ref;
    document.getElementById('aurasilFill').textContent = isBreast ? '250 cc – 850 cc' : '50 cc – 400 cc';
    document.getElementById('aurasilLoc').textContent = isInt ? 'Rare-Earth Magnetic Finder' : 'Subcutaneous Palpable Dome';
    document.getElementById('aurasilValve').textContent = isInt ? '>100 Punctures (21G Huber)' : '>150 Punctures (Titanium Base)';
    document.getElementById('aurasilBase').textContent = isBreast ? 'Reinforced Anterior Projection' : 'Multi-Directional Low-Profile Base';
  }

  // --- LeukoSafe Configurator State ---
  const leukoModes = {
    RBC: {
      ref: 'REF BK-LS-RBC-400',
      eff: '99.994% (Log 4.2)',
      rec: '93.5% RBC Recovery',
      recPct: '93.5%',
      res: '< 5 × 10⁵ / Unit',
      time: '12 – 18 min (Gravity)',
      holdup: '26 mL (Ultra-Low Loss)',
      hemo: '< 0.15% Post-Filtration'
    },
    PLT: {
      ref: 'REF BK-LS-PLT-150',
      eff: '99.992% (Log 4.1)',
      rec: '91.8% Platelet Recovery',
      recPct: '91.8%',
      res: '< 8 × 10⁵ / Pool',
      time: '6 – 10 min (Gravity)',
      holdup: '14 mL (Compact Core)',
      hemo: 'Zero Shear Activation'
    },
    WB: {
      ref: 'REF BK-LS-WB-500',
      eff: '99.995% (Log 4.3)',
      rec: '94.0% Whole Blood Yield',
      recPct: '94%',
      res: '< 3 × 10⁵ / Unit',
      time: '14 – 20 min (Pre-Storage)',
      holdup: '29 mL (Inline Kit)',
      hemo: '< 0.12% Post-Filtration'
    }
  };

  function updateLeukoReadout(mode) {
    const d = leukoModes[mode];
    document.getElementById('leukoRef').textContent = d.ref;
    document.getElementById('leukoEfficiency').textContent = d.eff;
    document.getElementById('leukoRecovery').textContent = d.rec;
    document.getElementById('leukoRecoveryBar').style.width = d.recPct;
    document.getElementById('leukoResidual').textContent = d.res;
    document.getElementById('leukoTime').textContent = d.time;
    document.getElementById('leukoHoldup').textContent = d.holdup;
    document.getElementById('leukoHemolysis').textContent = d.hemo;
  }

  // --- Adaptive Cybernetics Configurator State ---
  const adaptiveModules = {
    Arm: {
      ref: 'MOD AC-ARM-2D',
      target: 'Shoulder & Elbow (Proximal)',
      control: '1,000 Hz Assist-As-Needed',
      weight: '14 kg • <60s Desk Clamp',
      acc: 'SmartGrip • Anti-Gravity Support',
      note: '<strong>Clinical Intelligence:</strong> Continuously measures movement smoothness, active effort, and range of motion during every repetition—automatically scaling resistance or support just like a skilled therapist.'
    },
    Hand: {
      ref: 'MOD AC-HAND-HAP',
      target: 'Hand, Wrist & Fine Pinch (Distal)',
      control: 'Functional Haptic Object Simulation',
      weight: 'Portable Desktop Unit (9 kg)',
      acc: 'ReGrip • RePower • ReFine • RePinch',
      note: '<strong>Functional Haptics:</strong> Simulates everyday object mechanics (door handles, cups, tools) with interchangeable grip modules spanning severe spasticity release to precision pinch control.'
    },
    Cloud: {
      ref: 'MOD AC-CARE-OS',
      target: 'Hospital, Day Rehab & Home Care',
      control: 'Automated Objective Motor Telemetry',
      weight: 'Cloud & On-Premise HL7/FHIR Sync',
      acc: 'Serious Games • Remote Rx Updates',
      note: '<strong>Tele-Rehabilitation Backbone:</strong> Generates structured recovery reports after each session, enabling therapists to monitor adherence and tune resistance curves remotely across multi-site care programs.'
    }
  };

  function updateAdaptiveReadout(mod) {
    const d = adaptiveModules[mod];
    document.getElementById('adaptiveRef').textContent = d.ref;
    document.getElementById('adaptiveTarget').textContent = d.target;
    document.getElementById('adaptiveControl').textContent = d.control;
    document.getElementById('adaptiveWeight').textContent = d.weight;
    document.getElementById('adaptiveModAcc').textContent = d.acc;
    document.getElementById('adaptiveNote').innerHTML = d.note;
  }

  // Wire all segmented controls
  document.querySelectorAll('.segmented').forEach((group) => {
    const configKey = group.dataset.config;
    group.querySelectorAll('.seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        group.querySelectorAll('.seg-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const val = btn.dataset.value;

        if (configKey in novasilState) {
          novasilState[configKey] = val;
          updateNovasilReadout();
        } else if (configKey in aurasilState) {
          aurasilState[configKey] = val;
          updateAurasilReadout();
        } else if (configKey === 'leukoMode') {
          updateLeukoReadout(val);
        } else if (configKey === 'adaptiveMod') {
          updateAdaptiveReadout(val);
        }
      });
    });
  });

  // --- Technical Specifications Modal ---
  const productSpecs = {
    novasil: {
      logo: 'assets/logos/novasil-logo.png',
      title: 'Novasil — Cohesive Silicone Gel Implants',
      rfqLabel: 'Novasil (Silicone Implants)',
      summary: 'High-purity medical-grade silicone elastomer implants engineered with a 7-layer low-bleed fluorosilicone barrier shell and form-stable cohesive gel matrices for reconstructive and aesthetic surgery.',
      rows: [
        ['Clinical Indications', 'Primary augmentation, post-mastectomy reconstruction, revision & asymmetry correction'],
        ['Available Geometries', 'Round Symmetrical & Anatomical Teardrop'],
        ['Surface Options', 'Micro-Textured (Ra 18 µm) & Ultra-Smooth'],
        ['Projection Profiles', 'Low, Moderate+, High, Ultra-High (120 cc – 850 cc)'],
        ['Elastomer Shell', '7-layer medical silicone with dedicated bleed-barrier layer'],
        ['Sterilization & Compliance', 'Dry-heat / EO validated sterile, ISO 14607, ISO 10993, ISO 13485:2016']
      ]
    },
    aurasil: {
      logo: 'assets/logos/aurasil-logo.png',
      title: 'Aurasil — Gentle Silicone Barrier Therapy Tissue Expander',
      rfqLabel: 'Aurasil (Tissue Expander)',
      summary: 'Atraumatic silicone tissue expansion systems engineered for staged soft-tissue reconstruction, featuring controlled anterior expansion bases and high-integrity self-sealing injection ports.',
      rows: [
        ['Clinical Indications', 'Staged breast reconstruction, burn scar revision, scalp & extremity soft-tissue expansion'],
        ['Port Configurations', 'Integrated Rare-Earth Magnetic Valve or Remote Titanium/Silicone Dome'],
        ['Expansion Volumes', '50 cc – 1,000 cc across anatomical, crescent, rectangular & round envelopes'],
        ['Needle-Stop Protection', 'Embedded titanium posterior guard plate (compatible with 21G Huber needles)'],
        ['Shell Formulation', 'Gentle silicone barrier therapy elastomer with reinforced Dacron/silicone base'],
        ['Sterilization & Compliance', 'Single-use sterile double-pouch, UDI serialized, ISO 13485 & ISO 10993']
      ]
    },
    leukosafe: {
      logo: 'assets/logos/leukosafe-logo.png',
      title: 'LeukoSafe — High-Efficiency Leukocyte Reduction Filter',
      rfqLabel: 'LeukoSafe (Leukocyte Filter)',
      summary: 'Next-generation clinical alternative to conventional leukocyte filters, utilizing surface-modified gradient PBT micro-fiber media for rapid Log 4+ WBC depletion and high RBC/platelet recovery.',
      rows: [
        ['Clinical Function', 'High-efficiency leukocyte depletion for packed RBCs, platelets, and whole blood'],
        ['Leukodepletion Rate', '>99.99% (Log 4.1 – 4.3 reduction; residual WBC < 1 × 10⁶ / unit)'],
        ['Component Recovery', '>93% RBC recovery / >91% Platelet recovery with 14–29 mL hold-up'],
        ['Configurations', 'Pre-storage laboratory inline kits & gravity bedside transfusion sets'],
        ['Housing & Media', 'DEHP-free medical polycarbonate housing + hydrophilic melt-blown PBT matrix'],
        ['Compliance', 'ISO 3826, AABB / EU Blood Directive leukoreduction thresholds, Pyrogen-free']
      ]
    },
    adaptive: {
      logo: 'assets/logos/adaptive-cybernetics-logo.png',
      title: 'Adaptive Cybernetics — Intelligent Neuro-Rehabilitation Robotics',
      rfqLabel: 'Adaptive Cybernetics (Rehab Robotics)',
      summary: 'Decentralized AI-assisted robotic rehabilitation suite combining portable 2D planar arm robotics, functional haptic hand/wrist rehabilitation, and connected tele-rehabilitation software across hospital and home care.',
      rows: [
        ['Core Hardware Modules', 'AC-Planar Arm Robot (proximal shoulder/elbow) & AC-Hand/Wrist Haptic Unit (distal)'],
        ['Physical Intelligence', '1,000 Hz closed-loop torque/position sensing with real-time assist-as-needed control'],
        ['Portability & Setup', '14 kg compact table-mounted unit; <1 minute clamp setup for ward, clinic, or home'],
        ['Modular Accessories', 'SmartGrip (sensorized grasp), Anti-Gravity Arm Support, ReGrip/RePinch handles'],
        ['Software Ecosystem', 'Care Telemetry Platform, automated objective motor assessment & serious rehab games'],
        ['Safety & Standards', 'IEC 60601-1 medical electrical safety, dual redundant torque limiters, CE / ISO 13485']
      ]
    }
  };

  const modal = document.getElementById('specModal');
  const modalContent = document.getElementById('modalContent');
  const modalCloseBtn = document.getElementById('modalCloseBtn');

  function openSpecModal(key) {
    const spec = productSpecs[key];
    if (!spec) return;

    const rowsHtml = spec.rows
      .map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`)
      .join('');

    modalContent.innerHTML = `
      <img src="${spec.logo}" alt="${spec.title}" class="modal-logo" />
      <h2 id="modalTitle">${spec.title}</h2>
      <p style="color: var(--text-muted); margin-top: 0;">${spec.summary}</p>
      <table class="modal-table">
        <tbody>${rowsHtml}</tbody>
      </table>
      <div style="display:flex; gap:0.75rem; flex-wrap:wrap;">
        <button type="button" class="btn btn-primary" id="modalAddRfqBtn">Add to Institutional Inquiry</button>
        <a href="#contact" class="btn btn-outline" id="modalJumpContact">Go to Request Form</a>
      </div>
    `;

    modal.removeAttribute('hidden');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    document.getElementById('modalAddRfqBtn').addEventListener('click', () => {
      toggleProductSelection(key, true);
      closeSpecModal();
      document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    });

    document.getElementById('modalJumpContact').addEventListener('click', () => {
      closeSpecModal();
    });
  }

  function closeSpecModal() {
    modal.setAttribute('hidden', '');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.open-modal-btn').forEach((btn) => {
    btn.addEventListener('click', () => openSpecModal(btn.dataset.product));
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeSpecModal);
  }
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeSpecModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.hasAttribute('hidden')) {
      closeSpecModal();
    }
  });

  // --- Shared RFQ / Inquiry Selection State ---
  const selectedProducts = new Set();
  const rfqBadge = document.getElementById('rfqBadge');
  const rfqCounterBtn = document.getElementById('rfqCounterBtn');
  const formCheckboxes = document.querySelectorAll('#formProductChecks input[type="checkbox"]');

  const keyToCheckboxValue = {
    novasil: 'Novasil (Silicone Implants)',
    aurasil: 'Aurasil (Tissue Expander)',
    leukosafe: 'LeukoSafe (Leukocyte Filter)',
    adaptive: 'Adaptive Cybernetics (Rehab Robotics)'
  };

  function syncSelectionUI() {
    if (rfqBadge) rfqBadge.textContent = String(selectedProducts.size);

    document.querySelectorAll('.add-rfq-btn').forEach((btn) => {
      const key = btn.dataset.product;
      const isAdded = selectedProducts.has(key);
      btn.classList.toggle('is-added', isAdded);
      btn.textContent = isAdded ? '✓ Added to Inquiry' : '+ Add to Inquiry';
    });

    formCheckboxes.forEach((cb) => {
      const matchedKey = Object.keys(keyToCheckboxValue).find(
        (k) => keyToCheckboxValue[k] === cb.value
      );
      if (matchedKey) {
        cb.checked = selectedProducts.has(matchedKey);
      }
    });
  }

  function toggleProductSelection(key, forceAdd = false) {
    if (forceAdd || !selectedProducts.has(key)) {
      selectedProducts.add(key);
    } else {
      selectedProducts.delete(key);
    }
    syncSelectionUI();
  }

  document.querySelectorAll('.add-rfq-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      toggleProductSelection(btn.dataset.product);
    });
  });

  formCheckboxes.forEach((cb) => {
    cb.addEventListener('change', () => {
      const matchedKey = Object.keys(keyToCheckboxValue).find(
        (k) => keyToCheckboxValue[k] === cb.value
      );
      if (!matchedKey) return;
      if (cb.checked) selectedProducts.add(matchedKey);
      else selectedProducts.delete(matchedKey);
      syncSelectionUI();
    });
  });

  if (rfqCounterBtn) {
    rfqCounterBtn.addEventListener('click', () => {
      document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    });
  }

  // --- Institutional Inquiry Form Submission ---
  const rfqForm = document.getElementById('rfqForm');
  const formFeedback = document.getElementById('formFeedback');

  if (rfqForm && formFeedback) {
    rfqForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const fullName = document.getElementById('fullName').value.trim();
      const organization = document.getElementById('organization').value.trim();
      const email = document.getElementById('email').value.trim();
      const facilityType = document.getElementById('facilityType').value;
      const checkedProducts = Array.from(formCheckboxes)
        .filter((cb) => cb.checked)
        .map((cb) => cb.value);

      if (!fullName || !organization || !email || !email.includes('@')) {
        formFeedback.className = 'form-feedback error';
        formFeedback.textContent = 'Please complete your name, institution, and a valid institutional email address.';
        formFeedback.removeAttribute('hidden');
        return;
      }

      const productSummary = checkedProducts.length > 0
        ? checkedProducts.join(', ')
        : 'Full Brandt & Kern Portfolio';

      const refId = `BK-2026-${Math.floor(1000 + Math.random() * 9000)}`;
      formFeedback.className = 'form-feedback success';
      formFeedback.innerHTML = `
        <strong>Inquiry Registered (${refId})</strong><br />
        Thank you, ${fullName} (${organization} &mdash; ${facilityType}).<br />
        Technical dossiers and institutional pricing for <strong>${productSummary}</strong> have been queued for dispatch to <strong>${email}</strong>.
      `;
      formFeedback.removeAttribute('hidden');
    });
  }
})();
