import {
  pricingCategories,
  pricingNote,
  calculateEstimateTotals,
  formatPackageRange,
  getPackageById,
  type PricingCategoryId,
  type PricingPackage,
} from '../config/pricing';
import { trackEvent } from './analytics';

export interface PricingQuotePayload {
  packageIds: string[];
  packageNames: string[];
  scopeLines: string[];
  oneTimeText: string;
  monthlyText: string;
  enquiryService: string;
  plainSummary: string;
}

function buildQuotePayload(selected: PricingPackage[]): PricingQuotePayload {
  const totals = calculateEstimateTotals(selected);
  const scopeLines = selected.map(
    (p) => `${p.name} — ${formatPackageRange(p)}`
  );

  const lines = [
    'Selected Packages:',
    ...scopeLines.map((line) => `- ${line}`),
    '',
    `One-time estimate: ${totals.oneTimeText}`,
    `Monthly care: ${totals.monthlyText}`,
    '',
    pricingNote,
  ];

  return {
    packageIds: selected.map((p) => p.id),
    packageNames: selected.map((p) => p.name),
    scopeLines,
    oneTimeText: totals.oneTimeText,
    monthlyText: totals.monthlyText,
    enquiryService: totals.enquiryService,
    plainSummary: lines.join('\n'),
  };
}

export function initPricingSection(): void {
  const root = document.querySelector<HTMLElement>('[data-pricing-root]');
  if (!root || root.dataset.ready === '1') return;
  root.dataset.ready = '1';

  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-mp-tab]'));
  const panels = Array.from(root.querySelectorAll<HTMLElement>('[data-mp-panel]'));
  const artImg = root.querySelector<HTMLImageElement>('[data-mp-art-img]');
  const careStatus = root.querySelector<HTMLElement>('[data-mp-care-status]');
  const cards = Array.from(root.querySelectorAll<HTMLElement>('[data-mp-card]'));
  const pickBtns = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-mp-pick]'));
  const directLinks = Array.from(root.querySelectorAll<HTMLAnchorElement>('[data-mp-direct]'));
  const helperBtns = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-mp-helper]'));
  const helperReason = root.querySelector<HTMLElement>('[data-mp-helper-reason]');

  const oneTimeEl = root.querySelector<HTMLElement>('[data-mp-onetime]');
  const monthlyEl = root.querySelector<HTMLElement>('[data-mp-monthly]');
  const chipsEl = root.querySelector<HTMLElement>('[data-mp-chosen]');
  const openNoteEl = root.querySelector<HTMLElement>('[data-mp-open-note]');
  const requestBtn = root.querySelector<HTMLButtonElement>('[data-mp-request]');
  const copyBtn = root.querySelector<HTMLButtonElement>('[data-mp-copy]');
  const resetBtn = root.querySelector<HTMLButtonElement>('[data-mp-reset]');
  const feedbackEl = root.querySelector<HTMLElement>('[data-mp-feedback]');

  const selectedByCategory = new Map<PricingCategoryId, PricingPackage>();
  let activeCategoryId: PricingCategoryId = 'websites';
  let suggestedPackageId: string | null = null;
  const viewedCategories = new Set<PricingCategoryId>();

  let toastTimer: number | null = null;
  const showFeedback = (msg: string) => {
    if (!feedbackEl) return;
    feedbackEl.textContent = msg;
    if (toastTimer !== null) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      if (feedbackEl) feedbackEl.textContent = '';
    }, 3200);
  };

  const setActiveCategory = (id: PricingCategoryId, animate = true) => {
    const cat = pricingCategories.find((c) => c.id === id);
    if (!cat) return;
    activeCategoryId = id;

    tabs.forEach((tab) => {
      const active = tab.dataset.mpTab === id;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
    });

    panels.forEach((panel) => {
      const active = panel.dataset.mpPanel === id;
      panel.hidden = !active;
      panel.classList.remove('mp-in');
      if (active && animate) {
        void panel.offsetWidth;
        panel.classList.add('mp-in');
      }
    });

    if (artImg && careStatus) {
      if (cat.artwork) {
        artImg.src = cat.artwork;
        artImg.hidden = false;
        careStatus.hidden = true;
      } else {
        artImg.hidden = true;
        careStatus.hidden = false;
      }
    }

    if (!viewedCategories.has(id)) {
      viewedCategories.add(id);
      trackEvent('pricing_category_view', { service_category: id });
    }
  };

  const renderSelectionState = () => {
    const selectedList = Array.from(selectedByCategory.values());
    const totals = calculateEstimateTotals(selectedList);

    cards.forEach((card) => {
      const pid = card.dataset.mpCard || '';
      const catId = (card.dataset.mpCat || '') as PricingCategoryId;
      const isPicked = selectedByCategory.get(catId)?.id === pid;
      card.dataset.picked = String(isPicked);
      card.classList.toggle('is-suggested', suggestedPackageId === pid);
    });

    pickBtns.forEach((btn) => {
      const pid = btn.dataset.mpPick || '';
      const pkg = getPackageById(pid);
      const isPicked = pkg
        ? selectedByCategory.get(pkg.categoryId)?.id === pid
        : false;
      btn.setAttribute('aria-pressed', String(isPicked));
      btn.textContent = isPicked ? 'Remove from estimate' : 'Add to estimate';
    });

    if (oneTimeEl) oneTimeEl.textContent = totals.oneTimeText;
    if (monthlyEl) monthlyEl.textContent = totals.monthlyText;

    if (openNoteEl) {
      const showPlus = totals.hasOpenEndedOneTime || totals.hasOpenEndedMonthly;
      openNoteEl.hidden = !showPlus;
    }

    if (chipsEl) {
      chipsEl.innerHTML = '';
      if (!selectedList.length) {
        const empty = document.createElement('p');
        empty.className = 'mp-sum-empty';
        empty.textContent =
          'No packages added yet. Select one or more services above, or request a custom quote.';
        chipsEl.appendChild(empty);
      } else {
        selectedList.forEach((pkg) => {
          const chip = document.createElement('span');
          chip.className = 'mp-chosen-chip';

          const text = document.createElement('span');
          text.textContent = `${pkg.name} (${formatPackageRange(pkg)})`;

          const removeBtn = document.createElement('button');
          removeBtn.type = 'button';
          removeBtn.className = 'mp-chip-remove';
          removeBtn.setAttribute('aria-label', `Remove ${pkg.name}`);
          removeBtn.textContent = '×';
          removeBtn.addEventListener('click', () => {
            selectedByCategory.delete(pkg.categoryId);
            renderSelectionState();
            showFeedback(`Removed ${pkg.name}.`);
          });

          chip.append(text, removeBtn);
          chipsEl.appendChild(chip);
        });
      }
    }

    if (copyBtn) copyBtn.disabled = !totals.hasSelection;
    if (resetBtn) resetBtn.disabled = !totals.hasSelection;
    if (requestBtn) {
      const span = requestBtn.querySelector('span:first-child');
      if (span) {
        span.textContent = totals.hasSelection
          ? 'Request my quote'
          : 'Request a custom quote';
      }
    }
  };

  const dispatchQuoteToContact = (packages: PricingPackage[], source: string) => {
    const payload = buildQuotePayload(packages);
    trackEvent('estimate_requested', {
      service_category: payload.enquiryService,
      button_location: source,
    });

    window.dispatchEvent(
      new CustomEvent<PricingQuotePayload>('mithos:quote-selected', {
        detail: payload,
      })
    );

    const contact = document.getElementById('contact');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    contact?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  };

  // Category tabs with arrow/Home/End keyboard navigation
  tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => {
      const id = tab.dataset.mpTab as PricingCategoryId;
      setActiveCategory(id, true);
    });
    tab.addEventListener('keydown', (e) => {
      let targetIdx = -1;
      if (e.key === 'ArrowRight') targetIdx = (idx + 1) % tabs.length;
      if (e.key === 'ArrowLeft') targetIdx = (idx - 1 + tabs.length) % tabs.length;
      if (e.key === 'Home') targetIdx = 0;
      if (e.key === 'End') targetIdx = tabs.length - 1;
      if (targetIdx >= 0) {
        e.preventDefault();
        tabs[targetIdx].focus();
        setActiveCategory(tabs[targetIdx].dataset.mpTab as PricingCategoryId, true);
      }
    });
  });

  // Add / Remove package toggles (1 tier per category)
  pickBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const pid = btn.dataset.mpPick || '';
      const pkg = getPackageById(pid);
      if (!pkg) return;

      const prev = selectedByCategory.get(pkg.categoryId);
      if (prev?.id === pid) {
        selectedByCategory.delete(pkg.categoryId);
        showFeedback(`Removed ${pkg.name}.`);
      } else {
        selectedByCategory.set(pkg.categoryId, pkg);
        trackEvent('package_selected', {
          service_id: pkg.id,
          service_category: pkg.categoryId,
        });
        showFeedback(
          prev
            ? `Replaced ${prev.name} with ${pkg.name}.`
            : `Added ${pkg.name} to your estimate.`
        );
      }

      renderSelectionState();
      btn.focus({ preventScroll: true });
    });
  });

  // Direct "Request this package" link — sends ONLY that package without wiping draft selections
  directLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      const pid = link.dataset.mpDirect || '';
      const pkg = getPackageById(pid);
      if (!pkg) return;
      e.preventDefault();
      dispatchQuoteToContact([pkg], 'direct_package');
    });
  });

  // Help me choose shortcuts — highlights suggestion & explains reason without auto-adding
  helperBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const catId = (btn.dataset.mpHelperCat || 'websites') as PricingCategoryId;
      const pkgId = btn.dataset.mpHelperPkg || '';
      const reason = btn.dataset.mpHelperReason || '';

      suggestedPackageId = pkgId;
      setActiveCategory(catId, true);
      renderSelectionState();

      if (helperReason) {
        helperReason.textContent = `Suggested: ${getPackageById(pkgId)?.name ?? pkgId} — ${reason}`;
        helperReason.hidden = false;
      }

      const targetCard = root.querySelector<HTMLElement>(`[data-mp-card="${pkgId}"]`);
      targetCard?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  });

  // Request quote button
  requestBtn?.addEventListener('click', () => {
    const selectedList = Array.from(selectedByCategory.values());
    if (!selectedList.length) {
      const contact = document.getElementById('contact');
      contact?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    dispatchQuoteToContact(selectedList, 'estimate_summary');
  });

  // Copy estimate with fallback
  copyBtn?.addEventListener('click', async () => {
    const selectedList = Array.from(selectedByCategory.values());
    if (!selectedList.length) return;
    const text = buildQuotePayload(selectedList).plainSummary;
    try {
      await navigator.clipboard.writeText(text);
      showFeedback('Estimate copied to clipboard.');
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        showFeedback('Estimate copied to clipboard.');
      } catch {
        showFeedback('Copy unavailable in this browser.');
      }
      ta.remove();
    }
  });

  // Reset
  resetBtn?.addEventListener('click', () => {
    selectedByCategory.clear();
    suggestedPackageId = null;
    if (helperReason) helperReason.hidden = true;
    renderSelectionState();
    showFeedback('Estimate cleared.');
  });

  // Listen for contact form reset after confirmed enquiry success
  window.addEventListener('mithos:quote-reset', () => {
    selectedByCategory.clear();
    suggestedPackageId = null;
    if (helperReason) helperReason.hidden = true;
    renderSelectionState();
  });

  // Progressive enhancement: switch to tab mode (on JS-off all panels remain readable!)
  const params = new URLSearchParams(window.location.search);
  const requestedCat = (params.get('category') || params.get('calc') || '').trim();
  const catAlias: Record<string, PricingCategoryId> = {
    websites: 'websites',
    'static-website': 'websites',
    'dynamic-website': 'websites',
    'ecommerce-website': 'websites',
    'website-redesign': 'websites',
    branding: 'branding',
    'logo-design': 'branding',
    'banner-design': 'branding',
    ai: 'ai',
    'ai-agent': 'ai',
    'business-automation': 'ai',
    care: 'care',
  };
  if (catAlias[requestedCat]) {
    activeCategoryId = catAlias[requestedCat];
  }

  setActiveCategory(activeCategoryId, false);
  renderSelectionState();
}
