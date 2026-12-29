import { initGoldenOrbit } from './golden-orbit.js';

(function () {
  // 0. Golden Orbit 7-scene scroll-driven intro (Home only)
  initGoldenOrbit();

  // 1. Mobile navigation drawer
  const toggle = document.getElementById('mobile-menu-toggle');
  const drawer = document.getElementById('mobile-nav-drawer');

  const closeDrawer = (restoreFocus) => {
    if (!drawer || !toggle || drawer.hasAttribute('hidden')) return;
    drawer.setAttribute('hidden', '');
    toggle.setAttribute('aria-expanded', 'false');
    if (restoreFocus) toggle.focus();
  };

  if (toggle && drawer) {
    toggle.addEventListener('click', () => {
      const isHidden = drawer.hasAttribute('hidden');
      if (isHidden) {
        drawer.removeAttribute('hidden');
        toggle.setAttribute('aria-expanded', 'true');
      } else {
        drawer.setAttribute('hidden', '');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        closeDrawer(false);
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !drawer.hasAttribute('hidden')) {
        closeDrawer(true);
      }
    });
  }

  // 2. Scroll-squeeze header + golden scroll-progress hairline
  const siteHeader = document.getElementById('site-header');
  const scrollProgress = document.getElementById('scroll-progress');
  if (siteHeader || scrollProgress) {
    const onScroll = () => {
      if (siteHeader) {
        if (window.scrollY > 40) {
          siteHeader.classList.add('is-scrolled');
        } else {
          siteHeader.classList.remove('is-scrolled');
        }
      }
      if (scrollProgress) {
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docH > 0 ? Math.min(1, Math.max(0, window.scrollY / docH)) : 0;
        scrollProgress.style.transform = `scaleX(${pct})`;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // 3. Who We Serve interactive pyramid + horizontal slide (Home & Who We Serve)
  const serveTabs = document.querySelectorAll('.serve-tab');
  const serveTrack = document.getElementById('serve-slider-track');
  if (serveTabs.length > 0) {
    serveTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const idx = parseInt(tab.getAttribute('data-serve-index') || '0', 10);
        serveTabs.forEach((t) => {
          const active = t === tab;
          t.setAttribute('aria-selected', active ? 'true' : 'false');
          t.classList.toggle('bg-gold', active);
          t.classList.toggle('border-2', active);
          t.classList.toggle('border-gold-light', active);
          t.classList.toggle('shadow-[0_8px_20px_rgba(0,0,0,0.28)]', active);

          t.classList.toggle('bg-dark-surface', !active);
          t.classList.toggle('border', !active);
          t.classList.toggle('border-dark-outline-variant', !active);
          t.classList.toggle('hover:border-gold/80', !active);

          const labelEl = t.querySelector('.serve-tier-label');
          if (labelEl) {
            labelEl.classList.toggle('text-light-primary', active);
            labelEl.classList.toggle('text-gold-light', !active);
          }
          const titleEl = t.querySelector('.serve-tier-title');
          if (titleEl) {
            titleEl.classList.toggle('text-light-primary', active);
            titleEl.classList.toggle('text-light-on-primary', !active);
          }
          const subEl = t.querySelector('.serve-tier-sub');
          if (subEl) {
            subEl.classList.toggle('text-light-primary/85', active);
            subEl.classList.toggle('text-dark-on-surface-variant', !active);
          }
        });
        if (serveTrack) {
          serveTrack.style.transform = `translateX(-${idx * 100}%)`;
        }
      });
    });
  }

  // 4. What We Do capability selector (Home & What We Do)
  const serviceTabs = document.querySelectorAll('.service-tab');
  if (serviceTabs.length > 0) {
    const servicesData = {
      'wealth-management': {
        index: '01 / 07',
        num: '01',
        badge: 'Core Mandate',
        icon: 'account_balance',
        title: 'Wealth Management',
        desc: 'Holistic oversight of liquid and long-term capital, balancing growth ambition with capital preservation.',
        visual: '<svg viewBox="0 0 80 80" class="w-full h-full"><circle cx="40" cy="40" r="30" fill="none" stroke="rgba(230,193,132,0.22)" stroke-width="1.5"/><circle cx="40" cy="40" r="20" fill="none" stroke="rgba(230,193,132,0.55)" stroke-width="2" stroke-dasharray="90 36"/><circle cx="40" cy="40" r="9" fill="rgba(230,193,132,0.2)" stroke="#F4D9A0" stroke-width="1.5"/></svg>',
        points: [
          'Consolidated view of liquidity, reserves, and growth capital',
          'Disciplined risk calibration aligned to your personal horizon',
          'Ongoing reviews that adapt as life and business milestones evolve',
        ],
      },
      'mutual-funds': {
        index: '02 / 07',
        num: '02',
        badge: 'Open Architecture',
        icon: 'monitoring',
        title: 'Mutual Fund Investments',
        desc: 'Research-led mutual fund selection across equity, hybrid, and debt categories tailored to your horizon.',
        visual: '<svg viewBox="0 0 80 80" class="w-full h-full"><rect x="12" y="48" width="10" height="20" rx="2" fill="rgba(181,148,91,0.45)"/><rect x="27" y="38" width="10" height="30" rx="2" fill="rgba(181,148,91,0.65)"/><rect x="42" y="26" width="10" height="42" rx="2" fill="#E6C184"/><rect x="57" y="14" width="10" height="54" rx="2" fill="#F4D9A0"/></svg>',
        points: [
          'Open-architecture screening across fund houses and styles',
          'Portfolio overlap checks to keep allocations intentional',
          'Structured SIP, STP, and lump-sum deployment frameworks',
        ],
      },
      'financial-planning': {
        index: '03 / 07',
        num: '03',
        badge: 'Roadmap Design',
        icon: 'architecture',
        title: 'Strategic Financial Planning',
        desc: 'Goal-mapped roadmaps connecting cashflows, liquidity events, and milestone funding with precision.',
        visual: '<svg viewBox="0 0 80 80" class="w-full h-full"><path d="M12 62 L30 44 L46 50 L68 18" fill="none" stroke="#F4D9A0" stroke-width="2.5" stroke-linecap="round"/><circle cx="12" cy="62" r="4" fill="#B5945B"/><circle cx="30" cy="44" r="4" fill="#E6C184"/><circle cx="46" cy="50" r="4" fill="#E6C184"/><circle cx="68" cy="18" r="5" fill="#F4D9A0"/></svg>',
        points: [
          'Clear mapping of near-term liquidity and long-term goals',
          'Scenario planning around business exits or career transitions',
          'Structured contingency and reserve architecture',
        ],
      },
      'portfolio-structuring': {
        index: '04 / 07',
        num: '04',
        badge: 'Asset Allocation',
        icon: 'pie_chart',
        title: 'Portfolio Structuring',
        desc: 'Intentional asset-class diversification and risk calibration to reduce concentration and overlap.',
        visual: '<svg viewBox="0 0 80 80" class="w-full h-full"><circle cx="40" cy="40" r="24" fill="none" stroke="rgba(230,193,132,0.2)" stroke-width="10"/><circle cx="40" cy="40" r="24" fill="none" stroke="#E6C184" stroke-width="10" stroke-dasharray="88 64" transform="rotate(-90 40 40)"/><circle cx="40" cy="40" r="24" fill="none" stroke="#F4D9A0" stroke-width="10" stroke-dasharray="32 120" stroke-dashoffset="-88" transform="rotate(-90 40 40)"/></svg>',
        points: [
          'Strategic asset allocation tailored to drawdown comfort',
          'Periodic rebalancing when market moves shift weights',
          'Clear separation of core compounding and tactical liquidity',
        ],
      },
      'wealth-creation': {
        index: '05 / 07',
        num: '05',
        badge: 'Compounding',
        icon: 'trending_up',
        title: 'Long-Term Wealth Creation',
        desc: 'Disciplined compounding strategies built to endure market cycles rather than chase short-term noise.',
        visual: '<svg viewBox="0 0 80 80" class="w-full h-full"><path d="M10 64 Q 36 58, 50 40 T 70 14" fill="none" stroke="#F4D9A0" stroke-width="2.5" stroke-linecap="round"/><path d="M10 64 Q 36 58, 50 40 T 70 14 L 70 66 L 10 66 Z" fill="rgba(230,193,132,0.14)"/></svg>',
        points: [
          'Behavioural discipline through volatile market phases',
          'Multi-year capital growth anchored in fundamental quality',
          'Consistent review cadence without reactive over-trading',
        ],
      },
      'nri-oci': {
        index: '06 / 07',
        num: '06',
        badge: 'Cross-Border',
        icon: 'public',
        title: 'NRI & OCI Investment Solutions',
        desc: 'Compliant, thoughtfully structured Indian investment pathways for Non-Resident Indians and OCIs.',
        visual: '<svg viewBox="0 0 80 80" class="w-full h-full"><circle cx="40" cy="40" r="26" fill="none" stroke="rgba(230,193,132,0.45)" stroke-width="1.5"/><ellipse cx="40" cy="40" rx="12" ry="26" fill="none" stroke="rgba(230,193,132,0.35)" stroke-width="1.2"/><line x1="14" y1="40" x2="66" y2="40" stroke="rgba(230,193,132,0.35)" stroke-width="1.2"/><circle cx="52" cy="30" r="3.5" fill="#F4D9A0"/><circle cx="28" cy="48" r="3.5" fill="#E6C184"/></svg>',
        points: [
          'Guidance across NRE, NRO, and compliant Indian fund routes',
          'Cross-border clarity aligned with global residency goals',
          'Seamless remote onboarding and ongoing portfolio oversight',
        ],
      },
      'family-wealth': {
        index: '07 / 07',
        num: '07',
        badge: 'Stewardship',
        icon: 'diversity_3',
        title: 'Family Wealth Planning',
        desc: 'Coordinated multi-generational frameworks for shared family goals, education reserves, and purposeful legacy stewardship.',
        visual: '<svg viewBox="0 0 80 80" class="w-full h-full"><polygon points="40,12 64,26 64,54 40,68 16,54 16,26" fill="rgba(230,193,132,0.08)" stroke="rgba(230,193,132,0.6)" stroke-width="1.5"/><polygon points="40,26 52,33 52,47 40,54 28,47 28,33" fill="rgba(244,217,160,0.18)" stroke="#F4D9A0" stroke-width="1.5"/></svg>',
        points: [
          'Unified family balance-sheet visibility across generations',
          'Dedicated education, milestone, and legacy reserves',
          'Clear governance principles for long-term family continuity',
        ],
      },
    };

    const detailIcon = document.getElementById('service-detail-icon');
    const detailIndex = document.getElementById('service-detail-index');
    const detailTitle = document.getElementById('service-detail-title');
    const detailDesc = document.getElementById('service-detail-desc');
    const detailPoints = document.getElementById('service-detail-points');
    const detailWatermark = document.getElementById('service-detail-watermark');
    const detailBadge = document.getElementById('service-detail-badge');
    const detailVisual = document.getElementById('service-detail-visual');

    // Preserve exact inactive bg token per page ('bg-light-primary/85' on Home vs 'bg-dark-surface' on What We Do)
    const inactiveBgClass = Array.from(serviceTabs).some((t) =>
      t.classList.contains('bg-dark-surface')
    )
      ? 'bg-dark-surface'
      : 'bg-light-primary/85';

    serviceTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const key = tab.getAttribute('data-service-tab');
        const item = key ? servicesData[key] : null;
        if (!item) return;

        serviceTabs.forEach((t) => {
          const active = t === tab;
          t.setAttribute('aria-selected', active ? 'true' : 'false');
          t.classList.toggle('border-gold', active);
          t.classList.toggle('bg-light-primary', active);
          t.classList.toggle('border-dark-outline-variant', !active);
          t.classList.toggle(inactiveBgClass, !active);
          const titleEl = t.querySelector('.font-title');
          const numEl = t.querySelector('.font-label');
          const arrowEl = t.querySelector('.material-symbols-outlined');
          if (titleEl) {
            titleEl.classList.toggle('text-light-on-primary', active);
            titleEl.classList.toggle('text-dark-on-surface-variant', !active);
          }
          if (numEl) {
            numEl.classList.toggle('text-champagne-gold', active);
            numEl.classList.toggle('text-gold-light', !active);
          }
          if (arrowEl) {
            arrowEl.classList.toggle('text-champagne-gold', active);
            arrowEl.classList.toggle('text-dark-on-surface-variant', !active);
          }
        });

        if (detailIcon) detailIcon.textContent = item.icon;
        if (detailIndex) detailIndex.textContent = item.index;
        if (detailTitle) detailTitle.textContent = item.title;
        if (detailDesc) detailDesc.textContent = item.desc;
        if (detailWatermark && item.num) detailWatermark.textContent = item.num;
        if (detailBadge && item.badge) detailBadge.textContent = item.badge;
        if (detailVisual && item.visual) detailVisual.innerHTML = item.visual;
        if (detailPoints) {
          detailPoints.replaceChildren(
            ...item.points.map((pt) => {
              const li = document.createElement('li');
              li.className = 'flex items-center gap-gutter-sm bg-white/[0.03] border border-dark-outline-variant/80 rounded-xl px-4 py-3';
              const bullet = document.createElement('span');
              bullet.className = 'w-1.5 h-1.5 bg-gold rotate-45 shrink-0';
              bullet.setAttribute('aria-hidden', 'true');
              const text = document.createElement('span');
              text.textContent = pt;
              li.append(bullet, text);
              return li;
            })
          );
        }
      });
    });
  }

  // 5. Interactive 4-step ascending podium (Our Approach on Home & What We Do)
  const approachBtns = document.querySelectorAll('.approach-step');
  if (approachBtns.length > 0) {
    const approachStepsData = [
      {
        kicker: 'Step 01 Deliverable · Discovery & Mapping',
        detail:
          'Comprehensive balance-sheet mapping, liquidity separation, and time-horizon calibration before any allocation is proposed.',
        cadence: 'Phase 01 · Weeks 1–2',
      },
      {
        kicker: 'Step 02 Deliverable · Strategy Blueprint',
        detail:
          'Custom asset-allocation architecture balancing growth compounding, drawdown boundaries, and tax-aware fund selection.',
        cadence: 'Phase 02 · Weeks 3–4',
      },
      {
        kicker: 'Step 03 Deliverable · Disciplined Execution',
        detail:
          'Phased deployment across mutual funds, core reserves, and compliant resident or NRI/OCI investment channels.',
        cadence: 'Phase 03 · Month 1–2',
      },
      {
        kicker: 'Step 04 Deliverable · Ongoing Stewardship',
        detail:
          'Scheduled portfolio rebalancing, milestone check-ins, and strategic adjustments as life and business priorities evolve.',
        cadence: 'Phase 04 · Ongoing',
      },
    ];

    const approachKicker = document.getElementById('approach-focus-kicker');
    const approachDetail = document.getElementById('approach-focus-detail');
    const approachCadence = document.getElementById('approach-focus-cadence');
    const processRotator = document.getElementById('process-emblem-rotator');
    const processWheelBtn = document.getElementById('process-wheel-btn');
    const processWheelLabel = document.getElementById('process-wheel-label');
    const wheelDots = document.querySelectorAll('[data-wheel-dot]');
    let currentRaisedCount = 0;

    const setRaisedBars = (count, angleDeg) => {
      currentRaisedCount = count;

      approachBtns.forEach((b, bIdx) => {
        const isRaised = bIdx < count;
        const isLatest = bIdx === count - 1;
        const targetH = b.getAttribute('data-raised-height') || '240';
        b.setAttribute('aria-pressed', isRaised ? 'true' : 'false');
        b.style.minHeight = isRaised ? `${targetH}px` : '92px';
        b.classList.toggle('border-gold', isLatest);
        b.classList.toggle('border-dark-outline-variant', !isLatest);
        b.classList.toggle('border-t-4', isRaised);
        b.classList.toggle('border-t-2', !isRaised);
        const detailEl = b.querySelector('.step-detail');
        if (detailEl) {
          detailEl.classList.toggle('hidden', !isRaised);
        }
      });

      wheelDots.forEach((dot, dIdx) => {
        const active = dIdx < count;
        dot.classList.toggle('bg-gold', active);
        dot.classList.toggle('bg-light-outline-variant', !active);
      });

      if (processWheelLabel) {
        processWheelLabel.textContent = `0${count} / 04`;
      }
      if (processRotator && typeof angleDeg === 'number') {
        processRotator.style.transform = `rotate(${angleDeg}deg)`;
      }

      const stepData = approachStepsData[Math.max(0, count - 1)];
      if (stepData) {
        if (approachKicker) {
          approachKicker.textContent =
            count === 0 ? 'Click the rotating logo to raise each step' : stepData.kicker;
        }
        if (approachDetail) {
          approachDetail.textContent = stepData.detail;
        }
        if (approachCadence) {
          approachCadence.textContent = count === 0 ? '00 / 04 · Ready' : stepData.cadence;
        }
      }
    };

    approachBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-approach-step') || '0', 10);
        const nextCount = idx + 1;
        setRaisedBars(nextCount, nextCount * 90);
      });
    });

    if (processWheelBtn) {
      processWheelBtn.addEventListener('click', () => {
        const nextCount = (currentRaisedCount + 1) % 5;
        setRaisedBars(nextCount, nextCount * 90);
      });
    }
  }

  // 6. Home Insights featured perspective carousel
  const insightPrev = document.getElementById('insight-prev');
  const insightNext = document.getElementById('insight-next');
  const insightPicks = document.querySelectorAll('.insight-pick');
  if (insightPrev || insightNext || insightPicks.length > 0) {
    const insights = [
      {
        counter: '01 / 04',
        category: 'Founder Finances · Featured Essay',
        readtime: '6 MIN READ',
        title: 'Separating Personal Balance Sheets From Enterprise Risk',
        summary:
          'How founders can systematically build liquid, uncorrelated personal wealth alongside an illiquid operating company—without compromising either.',
      },
      {
        counter: '02 / 04',
        category: 'Investment Perspectives · Essay',
        readtime: '5 MIN READ',
        title: 'Asset Allocation Over Market Timing',
        summary:
          'Why structural portfolio weights and disciplined diversification explain the majority of long-term wealth outcomes.',
      },
      {
        counter: '03 / 04',
        category: 'Financial Planning · Cross-Border',
        readtime: '4 MIN READ',
        title: 'Cross-Border Clarity for NRIs & OCIs',
        summary:
          'Navigating NRE, NRO, and compliant Indian mutual fund pathways thoughtfully for global Indian families.',
      },
      {
        counter: '04 / 04',
        category: 'Long-Term Wealth · Discipline',
        readtime: '5 MIN READ',
        title: 'Compounding Without Interruption',
        summary:
          'How behavioural restraint and periodic rebalancing protect multi-decade capital growth through market cycles.',
      },
    ];

    let currentInsight = 0;
    const insightCounter = document.getElementById('insight-counter');
    const insightCategory = document.getElementById('insight-category');
    const insightReadtime = document.getElementById('insight-readtime');
    const insightTitle = document.getElementById('insight-title');
    const insightSummary = document.getElementById('insight-summary');

    const renderInsight = (idx) => {
      const data = insights[idx];
      if (!data) return;
      if (insightCounter) insightCounter.textContent = data.counter;
      if (insightCategory) insightCategory.textContent = data.category;
      if (insightReadtime) insightReadtime.textContent = data.readtime;
      if (insightTitle) insightTitle.textContent = data.title;
      if (insightSummary) insightSummary.textContent = data.summary;
    };

    if (insightPrev) {
      insightPrev.addEventListener('click', () => {
        currentInsight = (currentInsight - 1 + insights.length) % insights.length;
        renderInsight(currentInsight);
      });
    }
    if (insightNext) {
      insightNext.addEventListener('click', () => {
        currentInsight = (currentInsight + 1) % insights.length;
        renderInsight(currentInsight);
      });
    }
    insightPicks.forEach((pick) => {
      pick.addEventListener('click', () => {
        const idx = parseInt(pick.getAttribute('data-insight-index') || '0', 10);
        currentInsight = idx;
        renderInsight(currentInsight);
      });
    });
  }

  // 7. Insights page topic filter tabs & accessible essay modal
  const filters = document.querySelectorAll('.insight-filter');
  const cards = document.querySelectorAll('.insight-card');
  const countEl = document.getElementById('insight-count');
  if (filters.length > 0) {
    filters.forEach((btn) => {
      btn.addEventListener('click', () => {
        const topic = btn.getAttribute('data-filter') || 'all';
        let visible = 0;

        filters.forEach((f) => {
          const active = f === btn;
          f.setAttribute('aria-selected', active ? 'true' : 'false');
          f.classList.toggle('bg-gold', active);
          f.classList.toggle('border-gold-light', active);
          f.classList.toggle('bg-light-surface-container-lowest', !active);
          f.classList.toggle('border-light-outline-variant', !active);
        });

        cards.forEach((card) => {
          const match = topic === 'all' || card.getAttribute('data-category') === topic;
          if (match) {
            card.removeAttribute('hidden');
            visible += 1;
          } else {
            card.setAttribute('hidden', '');
          }
        });

        if (countEl) {
          countEl.textContent = `Showing ${visible}${visible === 1 ? ' essay' : ' essays'}`;
        }
      });
    });
  }

  const modal = document.getElementById('essay-modal');
  if (modal) {
    const ESSAYS = {
      featured: {
        category: 'Founder Finances · Featured Essay',
        time: '6 MIN READ',
        title: 'Separating Personal Balance Sheets From Enterprise Risk',
        paragraphs: [
          'Most founders experience an unintended concentration: their career, income, and net worth are all tied to the same operating enterprise. While that focus drives business value, it leaves personal and family milestones exposed to a single industry cycle.',
          'Building an independent personal balance sheet does not require stepping back from the business. It begins by establishing a disciplined cadence for transferring surplus liquidity or secondary proceeds into diversified, liquid structures governed by a clear personal investment policy.',
        ],
        takeaway:
          'Treat personal liquidity as an uncorrelated reserve—structured for family security and optionality, never as a second bet on your operating sector.',
      },
      allocation: {
        category: 'Investment Strategy',
        time: '5 MIN READ',
        title: 'Asset Allocation Over Market Timing',
        paragraphs: [
          'Short-term market forecasts rarely survive contact with real-world cycles. Across multi-year horizons, the mix between growth equity, high-grade debt, and liquid reserves explains the overwhelming share of portfolio stability and compounding.',
          'A well-defined allocation framework removes guesswork during volatile quarters, ensuring capital stays aligned with actual cash-flow timelines rather than headlines.',
        ],
        takeaway:
          'Anchor every portfolio decision to target risk weights and liquidity horizons rather than tactical market calls.',
      },
      rebalancing: {
        category: 'Wealth Management',
        time: '4 MIN READ',
        title: 'The Quiet Discipline of Rebalancing',
        paragraphs: [
          'When equity markets rally, portfolios quietly drift above their intended risk boundaries. Conversely, drawdowns leave investors under-allocated right when expected forward returns improve.',
          'Scheduled, rule-based rebalancing systematically trims excess risk and redeploys capital into underweighted sleeves—protecting downside without relying on emotional conviction.',
        ],
        takeaway:
          'Rebalancing enforces buying discipline and risk control automatically, keeping your portfolio true to its original mandate.',
      },
      'cross-border': {
        category: 'Cross-Border & Planning',
        time: '6 MIN READ',
        title: 'Cross-Border Clarity for NRIs & OCIs',
        paragraphs: [
          'Global Indian families often hold assets across multiple jurisdictions, currencies, and tax residencies. Without a unified structure, NRE/NRO accounts, repatriation rules, and Indian mutual fund allocations can quickly become fragmented.',
          'Coordinating residency status, FEMA-compliant account pathways, and long-term repatriation flexibility ensures Indian allocations integrate seamlessly with global wealth.',
        ],
        takeaway:
          'Map residency timelines and repatriation intent before selecting investment vehicles across NRE and NRO channels.',
      },
      compounding: {
        category: 'Long-Term Wealth',
        time: '5 MIN READ',
        title: 'Compounding Without Interruption',
        paragraphs: [
          'The mathematics of compounding is heavily back-loaded. Frequent portfolio churn, tax friction, and reactive exits during market corrections quietly erode decades of potential wealth creation.',
          'Structuring core holdings for low turnover and matching near-term spending to dedicated liquidity buckets allows core growth capital to remain undisturbed.',
        ],
        takeaway:
          'Separate near-term liquidity from long-term growth sleeves so market volatility never forces an untimely sale.',
      },
      'post-exit': {
        category: 'Founder Planning',
        time: '5 MIN READ',
        title: 'Structuring Post-Exit Liquidity',
        paragraphs: [
          'A liquidity event—whether a secondary sale, dividend, or acquisition—compresses years of illiquid effort into sudden capital. The months immediately following an exit are when permanent allocation mistakes most often occur.',
          'A staged deployment schedule parks proceeds in high-quality liquid instruments first, allowing time to clarify tax liabilities, family reserves, and long-term return objectives.',
        ],
        takeaway:
          'Use a 6-to-12-month staged deployment plan after any major liquidity event to avoid rushing into illiquid commitments.',
      },
      governance: {
        category: 'Family & Stewardship',
        time: '6 MIN READ',
        title: 'Governance Beyond the Balance Sheet',
        paragraphs: [
          'Multi-generational wealth endures when financial architecture is paired with shared clarity. Families benefit from documenting reserve policies, education and philanthropic mandates, and clear decision roles.',
          'Thoughtful governance reduces friction during transitions and ensures the next generation inherits both capital and the framework to steward it.',
        ],
        takeaway:
          'Pair consolidated reporting with a written family charter covering liquidity, stewardship roles, and review cadences.',
      },
    };

    const modalCat = document.getElementById('essay-modal-category');
    const modalTime = document.getElementById('essay-modal-time');
    const modalTitle = document.getElementById('essay-modal-title');
    const modalBody = document.getElementById('essay-modal-body');
    const modalTakeaway = document.getElementById('essay-modal-takeaway');
    const modalClose = document.getElementById('essay-modal-close');
    const landmarkTargets = [
      document.getElementById('site-header'),
      document.querySelector('main'),
      document.querySelector('footer'),
    ].filter(Boolean);

    let lastTrigger = null;

    const setBackgroundInert = (isInert) => {
      landmarkTargets.forEach((el) => {
        el.inert = isInert;
      });
    };

    const openModal = (id, trigger) => {
      const essay = id ? ESSAYS[id] : null;
      if (!essay) return;
      lastTrigger = trigger || null;
      if (modalCat) modalCat.textContent = essay.category;
      if (modalTime) modalTime.textContent = essay.time;
      if (modalTitle) modalTitle.textContent = essay.title;
      if (modalBody) {
        const nodes = essay.paragraphs.map((text) => {
          const p = document.createElement('p');
          p.textContent = text;
          return p;
        });
        modalBody.replaceChildren(...nodes);
      }
      if (modalTakeaway) modalTakeaway.textContent = essay.takeaway;
      setBackgroundInert(true);
      modal.removeAttribute('hidden');
      if (modalClose) modalClose.focus();
    };

    const closeModal = () => {
      if (modal.hasAttribute('hidden')) return;
      modal.setAttribute('hidden', '');
      setBackgroundInert(false);
      if (lastTrigger) {
        lastTrigger.focus();
        lastTrigger = null;
      }
    };

    document.querySelectorAll('.open-essay').forEach((btn) => {
      btn.addEventListener('click', () => {
        openModal(btn.getAttribute('data-essay-id'), btn);
      });
    });

    if (modalClose) modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.hasAttribute('hidden')) {
        closeModal();
      }
    });
  }

  // 8. Contact page priority pills + select sync + accessible client-side validation
  const pills = document.querySelectorAll('.priority-pill');
  const interestSelect = document.getElementById('contact-interest');
  const syncPills = (val) => {
    pills.forEach((pill) => {
      const active = pill.getAttribute('data-priority') === val;
      pill.classList.toggle('bg-gold', active);
      pill.classList.toggle('text-light-primary', active);
      pill.classList.toggle('border-gold-light', active);
      pill.classList.toggle('bg-dark-surface-container', !active);
      pill.classList.toggle('text-dark-on-surface-variant', !active);
      pill.classList.toggle('border-dark-outline-variant', !active);
    });
  };

  if (pills.length > 0 && interestSelect) {
    pills.forEach((pill) => {
      pill.addEventListener('click', () => {
        const val = pill.getAttribute('data-priority');
        if (val) {
          interestSelect.value = val;
          syncPills(val);
        }
      });
    });

    interestSelect.addEventListener('change', () => {
      syncPills(interestSelect.value);
    });
    syncPills(interestSelect.value);
  }

  const contactForm = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');
  const formError = document.getElementById('form-error');
  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');

  if (contactForm && feedback) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (nameInput) {
      nameInput.addEventListener('input', () => {
        if (nameInput.getAttribute('aria-invalid') === 'true' && nameInput.value.trim()) {
          nameInput.removeAttribute('aria-invalid');
        }
      });
    }

    if (emailInput) {
      emailInput.addEventListener('input', () => {
        if (
          emailInput.getAttribute('aria-invalid') === 'true' &&
          emailPattern.test(emailInput.value.trim())
        ) {
          emailInput.removeAttribute('aria-invalid');
        }
      });
    }

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const visitor = nameInput ? nameInput.value.trim() : '';
      const email = emailInput ? emailInput.value.trim() : '';
      const nameValid = visitor.length > 0;
      const emailValid = emailPattern.test(email);

      if (!nameValid || !emailValid) {
        feedback.setAttribute('hidden', '');
        if (nameInput) {
          if (nameValid) nameInput.removeAttribute('aria-invalid');
          else nameInput.setAttribute('aria-invalid', 'true');
        }
        if (emailInput) {
          if (emailValid) emailInput.removeAttribute('aria-invalid');
          else emailInput.setAttribute('aria-invalid', 'true');
        }
        if (formError) {
          const errMsgEl = formError.querySelector('p');
          if (errMsgEl) {
            if (!nameValid && !emailValid) {
              errMsgEl.textContent =
                'Please enter your full name and a valid email address so our advisory desk can respond.';
            } else if (!nameValid) {
              errMsgEl.textContent =
                'Please enter your full name so our advisory desk can respond.';
            } else {
              errMsgEl.textContent =
                'Please enter a valid email address so our advisory desk can respond.';
            }
          }
          formError.removeAttribute('hidden');
        }
        const firstInvalid = !nameValid ? nameInput : emailInput;
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      if (nameInput) nameInput.removeAttribute('aria-invalid');
      if (emailInput) emailInput.removeAttribute('aria-invalid');
      if (formError) formError.setAttribute('hidden', '');

      const topic = interestSelect ? interestSelect.value : 'Wealth Management';
      const msgEl = feedback.querySelector('p');
      if (msgEl) {
        msgEl.textContent = `Thank you, ${visitor}. Your inquiry regarding ${topic} has been received, and our advisory desk will connect with you within one business day.`;
      }
      feedback.removeAttribute('hidden');
      contactForm.reset();
      if (interestSelect) syncPills(interestSelect.value);
    });
  }

  // 10. Interactive 3D Golden Sphere & Upright Emblem (Home Hero)
  const heroSection = document.getElementById('hero-section');
  const heroStage = document.getElementById('hero-3d-stage');
  const heroWorld = document.getElementById('hero-3d-world');
  const heroEmblem = document.getElementById('hero-3d-emblem');
  let spinOffsetY = -14;

  if (heroSection && heroWorld) {
    heroSection.addEventListener('pointermove', (e) => {
      const rect = heroSection.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      const tiltY = spinOffsetY + nx * 28;
      const tiltX = 10 - ny * 22;
      heroWorld.style.transform = `rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg)`;
      if (heroEmblem) {
        heroEmblem.style.transform = `translate3d(${(nx * 14).toFixed(1)}px, ${(ny * 14).toFixed(1)}px, 0)`;
      }
    });

    heroSection.addEventListener('pointerleave', () => {
      heroWorld.style.transform = `rotateX(10deg) rotateY(${spinOffsetY}deg)`;
      if (heroEmblem) {
        heroEmblem.style.transform = 'translate3d(0, 0, 0)';
      }
    });
  }

  if (heroStage && heroWorld) {
    heroStage.addEventListener('click', () => {
      spinOffsetY += 180;
      heroWorld.style.transform = `rotateX(10deg) rotateY(${spinOffsetY}deg)`;
    });
  }

  // 11. Meteoric-inspired Scroll Animations (word-reveal, draw-rule, staggered rise, scroll-media fallback)
  const prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('has-scroll-anim');

    // A. Split non-hero display/headline headings into masked rising words
    const splitWordsForReveal = (el) => {
      if (!el || el.dataset.wordSplit === 'true') return;
      el.dataset.wordSplit = 'true';
      el.classList.add('fg-word-reveal');
      el.setAttribute('data-revealed', 'false');

      let wordIndex = 0;
      const walk = (node) => {
        if (node.nodeType === Node.TEXT_NODE) {
          const text = node.textContent || '';
          if (!text.trim()) return;
          const frag = document.createDocumentFragment();
          const tokens = text.split(/(\s+)/);
          tokens.forEach((tok) => {
            if (!tok) return;
            if (/^\s+$/.test(tok)) {
              frag.appendChild(document.createTextNode(tok));
            } else {
              const mask = document.createElement('span');
              mask.className = 'fg-word-mask';
              const unit = document.createElement('span');
              unit.className = 'fg-word-unit';
              unit.style.setProperty('--word-delay', `${Math.min(wordIndex * 45, 450)}ms`);
              unit.textContent = tok;
              mask.appendChild(unit);
              frag.appendChild(mask);
              wordIndex += 1;
            }
          });
          node.parentNode.replaceChild(frag, node);
        } else if (node.nodeType === Node.ELEMENT_NODE) {
          Array.from(node.childNodes).forEach(walk);
        }
      };

      Array.from(el.childNodes).forEach(walk);
    };

    document
      .querySelectorAll('main section:not(#hero-section) h2')
      .forEach((heading) => splitWordsForReveal(heading));

    // B. Gold hairline rules draw left-to-right on scroll
    const drawRules = document.querySelectorAll(
      'main section:not(#hero-section) span.bg-gold.h-px, main section:not(#hero-section) .draw-rule'
    );
    drawRules.forEach((rule) => {
      rule.classList.add('fg-draw-rule');
      rule.setAttribute('data-drawn', 'false');
    });

    // C. Staggered rise on cards, step bars, and grid items
    const riseContainers = document.querySelectorAll(
      'main section:not(#hero-section) .grid'
    );
    riseContainers.forEach((grid) => {
      const children = Array.from(grid.children).filter(
        (child) =>
          child.tagName !== 'SCRIPT' &&
          !child.classList.contains('hidden') &&
          child.offsetParent !== null
      );
      if (children.length < 2 || children.length > 8) return;
      children.forEach((child, idx) => {
        if (child.classList.contains('fg-scroll-rise')) return;
        child.classList.add('fg-scroll-rise');
        child.setAttribute('data-revealed', 'false');
        child.style.setProperty('--rise-delay', `${idx * 70}ms`);
      });
    });

    // D. Editorial media depth-in (CSS view() timeline where supported + IO fallback)
    const mediaFrames = document.querySelectorAll(
      'main section:not(#hero-section) img.object-cover'
    );
    const supportsViewTimeline =
      typeof CSS !== 'undefined' &&
      typeof CSS.supports === 'function' &&
      CSS.supports('(animation-timeline: view()) and (animation-range: entry)');

    mediaFrames.forEach((img) => {
      const frame = img.parentElement;
      if (!frame) return;
      if (supportsViewTimeline) {
        frame.classList.add('fg-scroll-media');
      } else {
        frame.classList.add('fg-scroll-rise');
        frame.setAttribute('data-revealed', 'false');
      }
    });

    // E. Clip-path wipe-in on dark conversion bands
    document
      .querySelectorAll('main .bg-dark-surface:not(.fg-marquee-band)')
      .forEach((band) => {
        band.classList.add('fg-cut-in');
        band.setAttribute('data-revealed', 'false');
      });

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const target = entry.target;
          if (target.classList.contains('fg-draw-rule')) {
            target.setAttribute('data-drawn', 'true');
          } else {
            target.setAttribute('data-revealed', 'true');
          }
          observer.unobserve(target);
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -4% 0px' }
    );

    document
      .querySelectorAll('.fg-word-reveal, .fg-draw-rule, .fg-scroll-rise, .fg-cut-in')
      .forEach((el) => revealObserver.observe(el));
  }

  // 12. Founder 3D Cuboid Flip & Full-Bleed Video Controls (About Us)
  const cuboid = document.getElementById('founder-cuboid');
  const trigger = document.getElementById('founder-cuboid-trigger');
  const ctaPlay = document.getElementById('founder-cta-play');
  const closeBtn = document.getElementById('founder-video-close');
  const videoPanel = document.getElementById('founder-video-panel');
  const videoStage = document.getElementById('founder-video-stage');
  const videoEl = document.getElementById('founder-video-element');
  const videoControls = document.getElementById('founder-video-controls');
  const playToggle = document.getElementById('founder-play-toggle');
  const playIcon = document.getElementById('founder-play-icon');

  if (cuboid && trigger && closeBtn) {
    let isPlaying = false;
    let controlsTimer = null;

    const setPlayingState = (playing) => {
      isPlaying = playing;
      if (videoStage) videoStage.classList.toggle('founder-video-active', playing);
      if (playIcon) playIcon.textContent = playing ? 'pause' : 'play_arrow';
      if (videoEl) {
        if (playing) {
          const playPromise = videoEl.play();
          if (playPromise && typeof playPromise.catch === 'function') {
            playPromise.catch(() => {});
          }
        } else {
          videoEl.pause();
        }
      }
    };

    const revealControlsTemporarily = () => {
      if (!videoControls) return;
      videoControls.classList.remove('opacity-0');
      videoControls.classList.add('opacity-100');
      if (controlsTimer) clearTimeout(controlsTimer);
      controlsTimer = setTimeout(() => {
        videoControls.classList.remove('opacity-100');
        videoControls.classList.add('opacity-0');
      }, 2500);
    };

    const openVideoCuboid = () => {
      cuboid.classList.add('is-flipped');
      if (videoPanel) videoPanel.setAttribute('aria-hidden', 'false');
      trigger.setAttribute('aria-expanded', 'true');
      setPlayingState(true);
    };

    const closeVideoCuboid = (e) => {
      if (e) e.stopPropagation();
      setPlayingState(false);
      cuboid.classList.remove('is-flipped');
      if (videoPanel) videoPanel.setAttribute('aria-hidden', 'true');
      trigger.setAttribute('aria-expanded', 'false');
    };

    trigger.addEventListener('click', openVideoCuboid);
    if (ctaPlay) {
      ctaPlay.addEventListener('click', () => {
        openVideoCuboid();
        cuboid.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    }
    closeBtn.addEventListener('click', closeVideoCuboid);

    if (playToggle) {
      playToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        setPlayingState(!isPlaying);
      });
    }

    if (videoStage) {
      videoStage.addEventListener('click', () => {
        setPlayingState(!isPlaying);
      });
      videoStage.addEventListener('dblclick', (e) => {
        e.preventDefault();
        revealControlsTemporarily();
      });
    }
  }

  // 13. Midnight Wealth Dark Mode Toggle & Asset Sync
  const themeToggle = document.getElementById('theme-toggle');
  const themeToggleIcon = document.getElementById('theme-toggle-icon');
  const logoFull = document.getElementById('logo-full');
  const logoSignImg = document.querySelector('#logo-sign img');
  const heroEmblemImg = document.getElementById('hero-emblem-img');
  const processRotatorImg = document.getElementById('process-emblem-rotator');

  const syncThemeAssets = (isDark) => {
    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', isDark ? 'true' : 'false');
      themeToggle.setAttribute(
        'aria-label',
        isDark ? 'Switch to light mode' : 'Switch to dark mode'
      );
    }
    if (themeToggleIcon) {
      themeToggleIcon.textContent = isDark ? 'light_mode' : 'dark_mode';
    }
    if (logoFull) {
      logoFull.src = isDark ? '/images/logo-footer.png' : '/images/logo-full.png';
    }
    const emblemSrc = isDark ? '/images/emblem-watermark.png' : '/images/logo-sign.png';
    if (logoSignImg) logoSignImg.src = emblemSrc;
    if (heroEmblemImg) heroEmblemImg.src = emblemSrc;
    if (processRotatorImg) processRotatorImg.src = emblemSrc;
  };

  syncThemeAssets(document.documentElement.classList.contains('dark'));

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const isDark = document.documentElement.classList.toggle('dark');
      try {
        localStorage.setItem('finius-theme', isDark ? 'dark' : 'light');
      } catch (_err) {
        // Ignore storage errors in restricted environments
      }
      syncThemeAssets(isDark);
    });
  }

  // 14. Cursor-tracking Gold Spotlight on Bento & Feature Cards
  if (window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.fg-spotlight').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${(e.clientX - rect.left).toFixed(1)}px`);
        card.style.setProperty('--my', `${(e.clientY - rect.top).toFixed(1)}px`);
      });
    });
  }

  // 15. Interactive Compounding Horizon Explorer (Home)
  const capInput = document.getElementById('compound-capital');
  const yrInput = document.getElementById('compound-years');
  const rateBtns = document.querySelectorAll('.compound-rate-btn');
  if (capInput && yrInput) {
    let activeRate = 12;
    const capValEl = document.getElementById('compound-capital-val');
    const yrValEl = document.getElementById('compound-years-val');
    const totalEl = document.getElementById('compound-total');
    const multEl = document.getElementById('compound-multiple');
    const deltaEl = document.getElementById('compound-delta');
    const linePath = document.getElementById('compound-line');
    const areaPath = document.getElementById('compound-area');
    const basePath = document.getElementById('compound-base-line');
    const endDot = document.getElementById('compound-end-dot');
    const endRing = document.getElementById('compound-end-ring');
    const midLabel = document.getElementById('compound-mid-label');
    const endLabel = document.getElementById('compound-end-label');

    const syncSliderCss = (el) => {
      el.style.setProperty('--attr-min', el.min || '0');
      el.style.setProperty('--attr-max', el.max || '100');
      el.style.setProperty('--control-value', el.value);
    };

    const formatCr = (val) => {
      if (val >= 100) return `₹${val.toFixed(0)} Cr`;
      return `₹${val.toFixed(1)} Cr`;
    };

    const renderCompoundChart = () => {
      syncSliderCss(capInput);
      syncSliderCss(yrInput);

      const cap = parseFloat(capInput.value);
      const yrs = parseInt(yrInput.value, 10);
      const r = activeRate / 100;
      const idleR = 0.04;

      capInput.setAttribute('aria-valuetext', `₹${cap.toFixed(1)} Crore`);
      yrInput.setAttribute('aria-valuetext', `${yrs} Years`);
      if (capValEl) capValEl.textContent = `₹${cap.toFixed(1)} Cr`;
      if (yrValEl) yrValEl.textContent = `${yrs} Years`;

      const finalVal = cap * Math.pow(1 + r, yrs);
      const idleVal = cap * Math.pow(1 + idleR, yrs);
      const mult = finalVal / cap;
      const delta = Math.max(0, finalVal - idleVal);

      if (totalEl) totalEl.textContent = formatCr(finalVal);
      if (multEl) multEl.textContent = `${mult.toFixed(1)}×`;
      if (deltaEl) deltaEl.textContent = `+${formatCr(delta)}`;
      if (midLabel) midLabel.textContent = `YEAR ${Math.round(yrs / 2)}`;
      if (endLabel) endLabel.textContent = `YEAR ${yrs}`;

      // Map values to SVG coordinates (x: 10..585, y: 205..20)
      const xMin = 10;
      const xMax = 585;
      const yBottom = 205;
      const yTop = 20;
      const yMaxVal = Math.max(finalVal, idleVal) * 1.08;

      const pts = [];
      const basePts = [];
      const steps = 40;
      for (let i = 0; i <= steps; i++) {
        const t = (i / steps) * yrs;
        const x = xMin + (i / steps) * (xMax - xMin);
        const v = cap * Math.pow(1 + r, t);
        const bv = cap * Math.pow(1 + idleR, t);
        const y = yBottom - ((v / yMaxVal) * (yBottom - yTop));
        const by = yBottom - ((bv / yMaxVal) * (yBottom - yTop));
        pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
        basePts.push(`${x.toFixed(1)},${by.toFixed(1)}`);
      }

      const dLine = `M ${pts.join(' L ')}`;
      const dArea = `${dLine} L ${xMax},${yBottom} L ${xMin},${yBottom} Z`;
      const dBase = `M ${basePts.join(' L ')}`;

      if (linePath) linePath.setAttribute('d', dLine);
      if (areaPath) areaPath.setAttribute('d', dArea);
      if (basePath) basePath.setAttribute('d', dBase);

      const last = pts[pts.length - 1].split(',');
      if (endDot) {
        endDot.setAttribute('cx', last[0]);
        endDot.setAttribute('cy', last[1]);
      }
      if (endRing) {
        endRing.setAttribute('cx', last[0]);
        endRing.setAttribute('cy', last[1]);
      }
    };

    capInput.addEventListener('input', renderCompoundChart);
    yrInput.addEventListener('input', renderCompoundChart);
    rateBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeRate = parseInt(btn.getAttribute('data-compound-rate') || '12', 10);
        rateBtns.forEach((b) => {
          const active = b === btn;
          b.setAttribute('aria-pressed', active ? 'true' : 'false');
          b.classList.toggle('bg-gold', active);
          b.classList.toggle('border-gold-light', active);
          b.classList.toggle('text-light-primary', active);
          b.classList.toggle('border-dark-outline-variant', !active);
          b.classList.toggle('text-dark-on-surface-variant', !active);
        });
        renderCompoundChart();
      });
    });

    renderCompoundChart();
  }

  // 16. Interactive Balance-Sheet Separation Toggle (Home Bento)
  const bsConc = document.getElementById('bs-toggle-concentrated');
  const bsSep = document.getElementById('bs-toggle-separated');
  if (bsConc && bsSep) {
    const nodeBiz = document.getElementById('bs-node-biz');
    const nodeFamily = document.getElementById('bs-node-family');
    const labelBiz = document.getElementById('bs-label-biz');
    const labelCore = document.getElementById('bs-label-core');
    const labelFamily = document.getElementById('bs-label-family');
    const labelRisk = document.getElementById('bs-label-risk');
    const connectors = document.getElementById('bs-connectors');
    const riskHalo = document.getElementById('bs-risk-halo');
    const caption = document.getElementById('bs-status-caption');

    const setBalanceState = (isSeparated) => {
      bsSep.setAttribute('aria-pressed', isSeparated ? 'true' : 'false');
      bsConc.setAttribute('aria-pressed', isSeparated ? 'false' : 'true');

      bsSep.classList.toggle('bg-gold', isSeparated);
      bsSep.classList.toggle('text-light-primary', isSeparated);
      bsSep.classList.toggle('text-dark-on-surface-variant', !isSeparated);

      bsConc.classList.toggle('bg-gold', !isSeparated);
      bsConc.classList.toggle('text-light-primary', !isSeparated);
      bsConc.classList.toggle('text-dark-on-surface-variant', isSeparated);

      if (nodeBiz) nodeBiz.style.transform = isSeparated ? 'translate(0px, 0px)' : 'translate(148px, 0px)';
      if (nodeFamily) nodeFamily.style.transform = isSeparated ? 'translate(0px, 0px)' : 'translate(-148px, 0px)';
      if (labelBiz) labelBiz.style.opacity = isSeparated ? '1' : '0';
      if (labelCore) labelCore.style.opacity = isSeparated ? '1' : '0';
      if (labelFamily) labelFamily.style.opacity = isSeparated ? '1' : '0';
      if (labelRisk) labelRisk.style.opacity = isSeparated ? '0' : '1';
      if (connectors) connectors.style.opacity = isSeparated ? '1' : '0';
      if (riskHalo) riskHalo.style.opacity = isSeparated ? '0' : '1';
      if (caption) {
        caption.textContent = isSeparated
          ? 'Separated: Personal milestones stay insulated from business cycles.'
          : 'Concentrated: One industry downturn risks your company, reserves, and legacy at once.';
        caption.classList.toggle('text-champagne-gold', isSeparated);
        caption.classList.toggle('text-[#FFB4AB]', !isSeparated);
      }
    };

    bsConc.addEventListener('click', () => setBalanceState(false));
    bsSep.addEventListener('click', () => setBalanceState(true));
  }

  // 17. Interactive Beyond Borders Corridor Map (Home)
  const corridorBtns = document.querySelectorAll('.corridor-btn');
  if (corridorBtns.length > 0) {
    const corridors = {
      uae: {
        kicker: 'UAE & Gulf → India',
        title: 'NRE & NRO Direct Compounding',
        c1: 'Repatriable NRE',
        c2: 'Remote KYC',
      },
      uk: {
        kicker: 'UK & Europe → India',
        title: 'Cross-Border Residency Alignment',
        c1: 'FEMA-Compliant',
        c2: 'Time-Zone Reviews',
      },
      sg: {
        kicker: 'Singapore & APAC → India',
        title: 'Unified Multi-Currency Growth',
        c1: 'Liquid India Core',
        c2: 'Family Governance',
      },
      us: {
        kicker: 'US & Canada → India',
        title: 'Structured Compliant Pathways',
        c1: 'Selected AMCs',
        c2: 'Repatriation Clarity',
      },
    };

    const cKicker = document.getElementById('corridor-kicker');
    const cTitle = document.getElementById('corridor-title');
    const cChip1 = document.getElementById('corridor-chip-1');
    const cChip2 = document.getElementById('corridor-chip-2');

    corridorBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-corridor');
        const info = key ? corridors[key] : null;
        if (!info) return;

        corridorBtns.forEach((b) => {
          const active = b === btn;
          b.setAttribute('aria-selected', active ? 'true' : 'false');
          b.classList.toggle('bg-gold', active);
          b.classList.toggle('border-gold-light', active);
          b.classList.toggle('text-light-primary', active);
          b.classList.toggle('bg-light-surface', !active);
          b.classList.toggle('border-light-outline-variant', !active);
          b.classList.toggle('dark:bg-dark-surface-container', !active);
          b.classList.toggle('dark:text-dark-on-surface', !active);
          b.classList.toggle('dark:border-dark-outline-variant', !active);
        });

        ['uae', 'uk', 'sg', 'us'].forEach((id) => {
          const arc = document.getElementById(`arc-${id}`);
          if (!arc) return;
          const active = id === key;
          arc.setAttribute('stroke', active ? '#F4D9A0' : 'rgba(230,193,132,0.22)');
          arc.setAttribute('stroke-width', active ? '2.5' : '1.5');
          arc.classList.toggle('fg-arc-active', active);
        });

        if (cKicker) cKicker.textContent = info.kicker;
        if (cTitle) cTitle.textContent = info.title;
        if (cChip1) cChip1.textContent = info.c1;
        if (cChip2) cChip2.textContent = info.c2;
      });
    });
  }
})();
