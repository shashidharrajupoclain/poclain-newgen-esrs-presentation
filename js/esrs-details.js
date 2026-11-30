/* ============================================================
   NEW!GEN 2030 × CSR — Interactive ESRS Intelligence Popover
   Complete ESRS Disclosure Requirements (Set 1), Material
   Sub-Topics, Linked IROs & Verified FY2025 Statuses.
   ============================================================ */
(function() {
  'use strict';

  var ESRS_DATA = {
    e1: {
      code: 'ESRS E1',
      title: 'Climate Change',
      accent: '#2E8B57',
      chipClass: 'chip-e1',
      maturity: 'Advanced (Hypothesis)',
      maturityBadge: 'badge-available',
      topics: 'Climate change adaptation (physical risks) · Climate change mitigation (Scope 1, 2, 3) · Energy consumption & renewable mix.',
      iros: [
        { type: 'R', cls: 'iro-r', text: 'Energy cost volatility across 10 manufacturing sites.' },
        { type: 'I−', cls: 'iro-i', text: 'Factory operational GHG (Scope 1+2) & downstream machine use-phase losses (LCA).' },
        { type: 'O', cls: 'iro-o', text: 'Powertrain electrification (eFlow / eWheel, 30 eMobility prototypes in 2025), ESPR + DPP, PPWR & HEVO efficiency.' }
      ],
      drs: [
        { code: 'ESRS 2 GOV-3 / SBM-3 / IRO-1', desc: 'Board climate oversight, resilience & physical/transition risk assessment (Gap).', status: 'Partial', cls: 'badge-partial' },
        { code: 'E1-1', desc: 'Transition plan & SBTi validated targets (−42% S1+2 by 2030; −25% S3).', status: 'Available', cls: 'badge-available' },
        { code: 'E1-2 / E1-3', desc: 'ISO 50001, live energy dashboards, eco-design (Oct 2025) & eMobility prototypes.', status: 'Available', cls: 'badge-available' },
        { code: 'E1-4', desc: 'GHG targets: ≈−23% S1+2 achieved vs 2022 base; S3 target −25% (check data).', status: 'Partial', cls: 'badge-partial' },
        { code: 'E1-5', desc: 'Energy mix: Electricity 38,477 MWh (from 45,667); Gas 5,508 MWh (from 6,970).', status: 'Available', cls: 'badge-available' },
        { code: 'E1-6', desc: 'S1+2: 17,382 tCO₂e (22,703→21,284→18,278→17,382); S3: 27,504→20,844 (check unit; category split & EMSISO/MOTEG = Gap).', status: 'Partial / Gap', cls: 'badge-gap' },
        { code: 'E1-7', desc: 'Avoided-emissions study (CETIM / Carbone 4) kept strictly outside Scope 1–3 totals.', status: 'Voluntary', cls: 'badge-hypothesis' },
        { code: 'E1-8 / E1-9 (+10/11)', desc: 'Internal carbon pricing (E1-8) & anticipated financial effects (E1-9); E1-10/11 internal cross-refs.', status: 'Gap', cls: 'badge-gap' }
      ]
    },
    e2: {
      code: 'ESRS E2',
      title: 'Pollution',
      accent: '#2E8B57',
      chipClass: 'chip-e2',
      maturity: 'Planned (Hypothesis)',
      maturityBadge: 'badge-partial',
      topics: 'Air emissions (VOCs, particulates) · Water discharges & soil contamination · Substances of concern & SVHC (REACH / PFAS). Excludes microplastics & living organisms.',
      iros: [
        { type: 'R', cls: 'iro-r', text: 'Tightening substances-of-concern rules (REACH / PFAS) on hydraulic components.' },
        { type: 'I−', cls: 'iro-i', text: 'Industrial effluents, heat-treatment emissions & soil/water pollution risks.' }
      ],
      drs: [
        { code: 'ESRS 2 IRO-1', desc: 'Site-level pollution & substances screening.', status: 'Hypothesis', cls: 'badge-hypothesis' },
        { code: 'E2-1 / E2-2', desc: 'ISO 14001 rollout (100% by 2026) & heat-treatment robustness plan (May 2025).', status: 'Partial', cls: 'badge-partial' },
        { code: 'E2-3', desc: 'Quantitative pollution reduction targets to be structured per site.', status: 'Planned', cls: 'badge-partial' },
        { code: 'E2-4', desc: 'Pollution of air, water and soil — site-level pollutant quantification.', status: 'Gap', cls: 'badge-gap' },
        { code: 'E2-5', desc: 'Substances of concern & very high concern (SVHC) inventory.', status: 'Gap', cls: 'badge-gap' },
        { code: 'E2-6', desc: 'Anticipated financial effects from pollution-related risks & opportunities.', status: 'Gap', cls: 'badge-gap' }
      ]
    },
    e3: {
      code: 'ESRS E3',
      title: 'Water & Marine Resources',
      accent: '#2E8B57',
      chipClass: 'chip-e3',
      maturity: 'Planned (Hypothesis)',
      maturityBadge: 'badge-partial',
      topics: 'Water consumption · Water withdrawals · Water discharges · Water storage across manufacturing sites.',
      iros: [
        { type: 'I−', cls: 'iro-i', text: 'Industrial process water consumption & discharges, especially at arid / water-stressed sites.' }
      ],
      drs: [
        { code: 'ESRS 2 IRO-1', desc: 'Identification of water-stressed & arid manufacturing sites.', status: 'Hypothesis', cls: 'badge-hypothesis' },
        { code: 'E3-1 / E3-2', desc: 'ISO 14001 environmental management & site water stewardship actions.', status: 'Planned', cls: 'badge-partial' },
        { code: 'E3-3', desc: 'Water targets: −30% at arid sites / −15% Group (2022 base: 46,398).', status: 'Target Set', cls: 'badge-available' },
        { code: 'E3-4', desc: '2025 water consumption: not measured (site m³, discharge, storage & intensity KPIs due 2026–27).', status: 'Gap', cls: 'badge-gap' },
        { code: 'E3-5', desc: 'Anticipated financial effects from water-related risks & opportunities.', status: 'Gap', cls: 'badge-gap' }
      ]
    },
    e5: {
      code: 'ESRS E5',
      title: 'Resource Use & Circular Economy',
      accent: '#2E8B57',
      chipClass: 'chip-e5',
      maturity: 'Planned (Hypothesis)',
      maturityBadge: 'badge-partial',
      topics: 'Resource inflows (steel, castings, fluids, components) · Resource outflows (products, waste, recyclability & reman).',
      iros: [
        { type: 'R', cls: 'iro-r', text: 'Steel supply constraints & upstream raw material criticality.' },
        { type: 'O', cls: 'iro-o', text: 'Eco-design (ESPR compliance, 100% target by 2030) & after-market lifecycle extension.' }
      ],
      drs: [
        { code: 'ESRS 2 IRO-1', desc: 'Material inflows & circularity IRO screening.', status: 'Hypothesis', cls: 'badge-hypothesis' },
        { code: 'E5-1 / E5-2', desc: 'First eco-design project launched Oct 2025; Lean logistics & QRQC.', status: 'Partial', cls: 'badge-partial' },
        { code: 'E5-3', desc: 'Target: 100% eco-designed projects by 2030.', status: 'Available', cls: 'badge-available' },
        { code: 'E5-4', desc: 'Resource inflows (steel & component mass / recycled content tracking).', status: 'Gap', cls: 'badge-gap' },
        { code: 'E5-5', desc: 'Waste reduced to 5,527 t (from 8,695 t); product circularity outflows = Gap.', status: 'Partial / Gap', cls: 'badge-partial' },
        { code: 'E5-6', desc: 'Anticipated financial effects from resource & circularity risks.', status: 'Gap', cls: 'badge-gap' }
      ]
    },
    s1: {
      code: 'ESRS S1',
      title: 'Own Workforce',
      accent: '#E07B28',
      chipClass: 'chip-s1',
      maturity: 'Consolidating (Hypothesis)',
      maturityBadge: 'badge-partial',
      topics: 'ALL listed S1 sub-topics material: working conditions (time, wages, social dialogue, H&S, work-life balance), equal treatment (gender, training, inclusion) & workplace rights.',
      iros: [
        { type: 'R', cls: 'iro-r', text: 'Workplace safety performance (LTIR) & demographic / skills continuity.' },
        { type: 'O', cls: 'iro-o', text: 'Poclain Academy, DOJO, Certimetal, Verberie ergonomics & Mindset Charter (2026).' }
      ],
      drs: [
        { code: 'ESRS 2 SBM-3', desc: 'Material impacts & risks across global workforce (10 factories, 9 R&D).', status: 'Available', cls: 'badge-available' },
        { code: 'S1-1 → S1-4', desc: 'Policies, union dialogue, Mandatory Safety Rules (11 areas), Second Chances USA, Verberie ergonomics.', status: 'Available', cls: 'badge-available' },
        { code: 'S1-5', desc: 'Targets: LTIR 0.55 · Engagement 85 · Seniors 20%.', status: 'Available', cls: 'badge-available' },
        { code: 'S1-6 / S1-7 / S1-8', desc: 'Employee headcount (S1-6), non-employees (S1-7), collective bargaining % (S1-8).', status: 'Gap', cls: 'badge-gap' },
        { code: 'S1-9 → S1-12', desc: 'Diversity: Seniors (55+) 16.5% vs 20% (gender = Gap); wages (S1-10), social protection (S1-11), disability (S1-12).', status: 'Partial / Gap', cls: 'badge-gap' },
        { code: 'S1-13 / S1-14', desc: 'Poclain Academy / DOJO / Certimetal (hours = Gap); LTIR 1.5 (2022) → 0.92 (2025) vs 0.55; Engagement 72 vs 85.', status: 'Available', cls: 'badge-available' },
        { code: 'S1-15 / S1-16', desc: 'Work-life balance (S1-15) & remuneration / gender pay gap (S1-16).', status: 'Gap', cls: 'badge-gap' }
      ]
    },
    s2: {
      code: 'ESRS S2',
      title: 'Workers in the Value Chain',
      accent: '#E07B28',
      chipClass: 'chip-s2',
      maturity: 'Planned (Hypothesis)',
      maturityBadge: 'badge-partial',
      topics: 'Wages, work-life balance, working time, social protection, H&S, child & forced labour. (Open DMA items: training, gender, equal pay, disability, non-discrimination, harassment, water & sanitation).',
      iros: [
        { type: 'R', cls: 'iro-r', text: 'Upstream Tier-1/2 supplier labour conditions & human rights exposure.' }
      ],
      drs: [
        { code: 'ESRS 2 SBM-3', desc: 'Upstream value chain worker risk mapping (steel, components, logistics).', status: 'Hypothesis', cls: 'badge-hypothesis' },
        { code: 'S2-1', desc: 'Supplier Code of Conduct & UN Global Compact alignment (since 2024).', status: 'Partial', cls: 'badge-partial' },
        { code: 'S2-2 / S2-3', desc: 'Supplier Portal rollout (June 2026) for engagement & grievance channels.', status: 'Planned', cls: 'badge-partial' },
        { code: 'S2-4 / S2-5', desc: 'Upstream supplier social coverage, targets & unassessed S2 blanks.', status: 'Gap', cls: 'badge-gap' }
      ]
    },
    s4: {
      code: 'ESRS S4',
      title: 'Consumers & End-Users',
      accent: '#E07B28',
      chipClass: 'chip-s4',
      maturity: 'Planned (Hypothesis)',
      maturityBadge: 'badge-partial',
      topics: 'Personal health & safety of machine operators & technicians · Personal security in vehicle operations. Excludes other S4 consumer rights.',
      iros: [
        { type: 'R / O', cls: 'iro-o', text: 'Safe hydraulic & electric powertrain integration (eFlow/eWheel, software, compliance) for OEM operators.' }
      ],
      drs: [
        { code: 'ESRS 2 SBM-3', desc: 'Downstream OEM machine operator safety & vehicle security scope.', status: 'Hypothesis', cls: 'badge-hypothesis' },
        { code: 'S4-1 / S4-2', desc: 'Product safety governance, QRQC quality loops & OEM compliance processes.', status: 'Partial', cls: 'badge-partial' },
        { code: 'S4-3 / S4-4 / S4-5', desc: 'Remediation channels, eWheel POC safety validation (H2 2026) & safety targets.', status: 'Planned', cls: 'badge-partial' }
      ]
    },
    g1: {
      code: 'ESRS G1',
      title: 'Business Conduct',
      accent: '#6A3D9A',
      chipClass: 'chip-g1',
      maturity: 'Consolidating (Hypothesis)',
      maturityBadge: 'badge-partial',
      topics: 'Anti-corruption & bribery · Whistleblower protection · Payment practices & late payment to SMEs. Excludes animal welfare & political lobbying.',
      iros: [
        { type: 'R', cls: 'iro-r', text: 'Ethics & regulatory compliance, US tariffs/trade rules & SME payment discipline.' }
      ],
      drs: [
        { code: 'ESRS 2 GOV-1', desc: '5 Board committees, 4th-gen family presidency & updated 2025 risk map.', status: 'Available', cls: 'badge-available' },
        { code: 'G1-1', desc: 'Corporate culture & Ethics & Compliance procedure (updated 2025).', status: 'Available', cls: 'badge-available' },
        { code: 'G1-2', desc: 'Supplier relationship management & Supplier Portal (June 2026).', status: 'Partial', cls: 'badge-partial' },
        { code: 'G1-3 / G1-4', desc: 'Anti-corruption & whistleblower protection (case & incident metrics = Gap).', status: 'Partial / Gap', cls: 'badge-gap' },
        { code: 'G1-5', desc: 'Political influence & lobbying activities.', status: 'Not Material', cls: 'badge-hypothesis' },
        { code: 'G1-6', desc: 'Payment practices & late payment days to SMEs.', status: 'Gap', cls: 'badge-gap' }
      ]
    },
    esrs2: {
      code: 'ESRS 2',
      title: 'General Disclosures',
      accent: '#3A7BD5',
      chipClass: 'chip-esrs2',
      maturity: 'Mandatory Cross-Cutting',
      maturityBadge: 'badge-available',
      topics: 'Basis for Preparation, Governance, Strategy & Business Model, Value Chain, Double Materiality & IRO Management.',
      iros: [
        { type: 'R / O', cls: 'iro-o', text: 'Group-wide Board oversight, updated 2025 risk map & NEW!GEN 2030 alignment.' }
      ],
      drs: [
        { code: 'BP-1 / BP-2', desc: 'Pre-CSRD voluntary reporting boundary & progressive alignment basis.', status: 'Partial', cls: 'badge-partial' },
        { code: 'GOV-1 → GOV-5', desc: '3rd-gen family presidency (2025), 5 Board committees, Management Committee, Ethics & risk map (geopolitics, compliance).', status: 'Available', cls: 'badge-available' },
        { code: 'SBM-1 → SBM-3', desc: '10 factories, 9 R&D centres, 3 continents, local-for-local, −10% YoY volume, upstream/downstream (fret, IT) LCA.', status: 'Available', cls: 'badge-available' },
        { code: 'IRO-1 / IRO-2', desc: 'DMA (8 material standards; E4/S3 non-material) & IRO register (to validate); engagement frequency = Gap.', status: 'Hypothesis', cls: 'badge-hypothesis' }
      ]
    },
    'non-esrs': {
      code: 'NON-ESRS',
      title: 'Voluntary & Strategic Disclosures',
      accent: '#8899AA',
      chipClass: 'chip-non-esrs',
      maturity: 'Outside Statutory CSRD Scope',
      maturityBadge: 'badge-hypothesis',
      topics: 'Corporate Foundation (S3 not material) · Cybersecurity resilience · Strategic market & incubator initiatives.',
      iros: [
        { type: 'O', cls: 'iro-o', text: 'Digital resilience, community goodwill & long-horizon innovation beyond statutory ESRS.' }
      ],
      drs: [
        { code: 'Foundation', desc: '21 proposals evaluated, two flagship grants (UP for Humanness, Aux Captifs). S3 = Not material.', status: 'Voluntary', cls: 'badge-hypothesis' },
        { code: 'Cyber', desc: 'SWIFT, Cyberscore, NIS2 / CRA readiness across Group IT & operations.', status: 'Voluntary', cls: 'badge-available' },
        { code: 'Strategy', desc: 'The Hive incubator, external-growth readiness & Axis C ("Market Driven" — confirm name).', status: 'Voluntary', cls: 'badge-hypothesis' }
      ]
    },
    strategy: {
      code: 'DECISIONS',
      title: 'Executive Governance Decisions',
      accent: '#C99A1B',
      chipClass: 'chip-esrs2',
      maturity: 'Pre-CSRD Authorization',
      maturityBadge: 'badge-hypothesis',
      topics: 'Three formal governance actions requested to authorize the alignment pathway.',
      iros: [
        { type: 'O', cls: 'iro-o', text: 'Establishes formal accountability per ESRS topic ahead of 2026–27 deployment.' }
      ],
      drs: [
        { code: 'Decision 1', desc: 'Validate Double Materiality scores (8 topics) & IRO register.', status: '30 Days', cls: 'badge-hypothesis' },
        { code: 'Decision 2', desc: 'Nominate ESRS topic & DR owners across Operations, HR, Procurement, R&D.', status: 'Q1 2026', cls: 'badge-available' },
        { code: 'Decision 3', desc: 'Approve pre-CSRD reporting boundary, Scope 3 / LTIR fixes & 42 CSR milestones.', status: 'Q2 2026', cls: 'badge-partial' }
      ]
    }
  };

  var popover = null;
  var hideTimer = null;
  var pinnedChip = null;

  function ensurePopover() {
    if (popover) return popover;
    var container = document.getElementById('slide-container');
    if (!container) return null;

    popover = document.createElement('div');
    popover.id = 'esrs-popover';
    popover.setAttribute('role', 'tooltip');
    popover.style.position = 'absolute';
    popover.style.zIndex = '9999';
    container.appendChild(popover);

    popover.addEventListener('mouseenter', function() {
      if (hideTimer) clearTimeout(hideTimer);
    });
    popover.addEventListener('mouseleave', function() {
      if (!pinnedChip) scheduleHide();
    });

    return popover;
  }

  function renderPopoverContent(data, isPinned) {
    var iroHtml = data.iros.map(function(iro) {
      return '<div><span class="esrs-pop-iro-tag ' + iro.cls + '">' + iro.type + '</span>' + iro.text + '</div>';
    }).join('');

    var drHtml = data.drs.map(function(dr) {
      return (
        '<div class="esrs-pop-dr-row">' +
          '<span class="esrs-pop-dr-code">' + dr.code + '</span>' +
          '<span class="esrs-pop-dr-desc">' + dr.desc + '</span>' +
          '<span class="badge ' + dr.cls + '" style="font-size:10px; padding:2px 6px; flex-shrink:0;">' + dr.status + '</span>' +
        '</div>'
      );
    }).join('');

    return (
      '<div class="esrs-pop-header">' +
        '<div class="esrs-pop-title">' +
          '<span class="chip ' + data.chipClass + '" style="pointer-events:none;">' + data.code + '</span>' +
          '<span>' + data.title + '</span>' +
        '</div>' +
        '<span class="badge ' + data.maturityBadge + '">' + data.maturity + '</span>' +
      '</div>' +
      '<div class="esrs-pop-section">' +
        '<div class="esrs-pop-label"><span>Material Sub-Topics</span></div>' +
        '<div class="esrs-pop-topics">' + data.topics + '</div>' +
      '</div>' +
      '<div class="esrs-pop-section">' +
        '<div class="esrs-pop-label"><span>Linked IROs</span><span style="color:var(--white-40); font-weight:500;">Hypothesis – to validate</span></div>' +
        '<div class="esrs-pop-iro-list">' + iroHtml + '</div>' +
      '</div>' +
      '<div class="esrs-pop-section">' +
        '<div class="esrs-pop-label"><span>Complete ESRS Disclosure Requirements (FY2025 Status)</span></div>' +
        '<div class="esrs-pop-dr-list">' + drHtml + '</div>' +
      '</div>' +
      '<div class="esrs-pop-hint">' +
        '<span>' + (isPinned ? 'Pinned — click outside or press Esc to close' : 'Click chip to pin · Hover highlights linked elements') + '</span>' +
        '<span>ESRS Set 1 Aligned</span>' +
      '</div>'
    );
  }

  function positionPopover(chip) {
    var container = document.getElementById('slide-container');
    if (!container || !popover) return;

    var cRect = container.getBoundingClientRect();
    var chRect = chip.getBoundingClientRect();
    var scale = cRect.width / 1920 || 1;

    var chLeft = (chRect.left - cRect.left) / scale;
    var chRight = (chRect.right - cRect.left) / scale;
    var chTop = (chRect.top - cRect.top) / scale;

    var popW = popover.offsetWidth || 520;
    var popH = popover.offsetHeight || 420;

    // Place just beside the chip (to the right if space allows, else to the left)
    var left = chRight + 14;
    if (left + popW > 1880) {
      left = chLeft - popW - 14;
    }
    if (left < 40) {
      left = Math.max(40, Math.min(chLeft, 1880 - popW));
    }

    // Align vertically near the chip, clamped within 1920x1080 safe area
    var top = chTop - 24;
    if (top + popH > 1045) {
      top = 1045 - popH;
    }
    if (top < 36) top = 36;

    popover.style.left = Math.round(left) + 'px';
    popover.style.top = Math.round(top) + 'px';
  }

  function showForChip(chip, isPinned) {
    var key = chip.getAttribute('data-esrs');
    var data = ESRS_DATA[key];
    if (!data) return;

    var pop = ensurePopover();
    if (!pop) return;

    if (hideTimer) clearTimeout(hideTimer);

    pop.style.borderTopColor = data.accent;
    pop.innerHTML = renderPopoverContent(data, isPinned);
    pop.classList.toggle('pinned', !!isPinned);
    positionPopover(chip);
    pop.classList.add('visible');
  }

  function hidePopover() {
    if (!popover) return;
    popover.classList.remove('visible', 'pinned');
    pinnedChip = null;
  }

  function scheduleHide() {
    if (hideTimer) clearTimeout(hideTimer);
    hideTimer = setTimeout(function() {
      if (!pinnedChip) hidePopover();
    }, 90);
  }

  function init() {
    ensurePopover();

    document.addEventListener('mouseenter', function(e) {
      if (!e.target || typeof e.target.closest !== 'function') return;
      var chip = e.target.closest('.chip[data-esrs]');
      if (!chip) return;
      if (pinnedChip && pinnedChip !== chip) return;
      showForChip(chip, pinnedChip === chip);
    }, true);

    document.addEventListener('mouseleave', function(e) {
      if (!e.target || typeof e.target.closest !== 'function') return;
      var chip = e.target.closest('.chip[data-esrs]');
      if (!chip) return;
      if (!pinnedChip) scheduleHide();
    }, true);

    document.addEventListener('click', function(e) {
      if (!e.target || typeof e.target.closest !== 'function') return;
      var chip = e.target.closest('.chip[data-esrs]');
      if (chip) {
        e.stopPropagation();
        if (pinnedChip === chip) {
          hidePopover();
        } else {
          pinnedChip = chip;
          showForChip(chip, true);
        }
        return;
      }
      if (pinnedChip && !e.target.closest('#esrs-popover')) {
        hidePopover();
      }
    }, true);

    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && pinnedChip) {
        hidePopover();
      }
    });

    window.addEventListener('slide:enter', function() {
      hidePopover();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
