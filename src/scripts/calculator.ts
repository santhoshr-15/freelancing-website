import {
  calculatorAddons,
  calculatorServices,
  extraPagePricing,
  calculateEstimate,
  buildQuotationSummaryText,
  buildCalculatorWhatsAppMessage,
  formatInr,
  type CalculatorServiceId,
  type CalculatorState,
} from '../config/calculator';
import { trackEvent } from './analytics';

function isValidServiceId(value: string): value is CalculatorServiceId {
  return calculatorServices.some((s) => s.id === value);
}

export function initPriceCalculator(): void {
  const root = document.querySelector<HTMLElement>('[data-calculator]');
  if (!root || root.dataset.ready === '1') return;
  root.dataset.ready = '1';

  const waNumber = (root.dataset.waNumber || '').replace(/[^\d]/g, '');

  const state: CalculatorState = {
    serviceId: 'static-website',
    pages: 3,
    selectedAddonIds: [],
    complexity: 'standard',
    notes: '',
  };

  let started = false;
  let lastDisplayedTotal = 5000;
  let animFrame = 0;

  // Hydrate initial service from ?calc=<serviceId> if present
  const params = new URLSearchParams(window.location.search);
  const calcParam = (params.get('calc') || '').trim();
  if (calcParam && isValidServiceId(calcParam)) {
    state.serviceId = calcParam;
  }

  const serviceBtns = Array.from(
    root.querySelectorAll<HTMLButtonElement>('[data-calc-service]')
  );
  const pagesBlock = root.querySelector<HTMLElement>('[data-calc-pages-block]');
  const pagesSlider = root.querySelector<HTMLInputElement>('[data-calc-pages-slider]');
  const pagesValueEl = root.querySelector<HTMLElement>('[data-calc-pages-val]');
  const pagesDecBtn = root.querySelector<HTMLButtonElement>('[data-calc-pages-dec]');
  const pagesIncBtn = root.querySelector<HTMLButtonElement>('[data-calc-pages-inc]');
  const pagesNoteEl = root.querySelector<HTMLElement>('[data-calc-pages-note]');
  const includedList = root.querySelector<HTMLUListElement>('[data-calc-included-list]');
  const addonContainer = root.querySelector<HTMLElement>('[data-calc-addons]');
  const addonBlock = root.querySelector<HTMLElement>('[data-calc-addons-block]');
  const upgradeBanner = root.querySelector<HTMLElement>('[data-calc-upgrade-banner]');
  const upgradeText = root.querySelector<HTMLElement>('[data-calc-upgrade-text]');
  const upgradeBtn = root.querySelector<HTMLButtonElement>('[data-calc-upgrade-btn]');
  const complexityBtns = Array.from(
    root.querySelectorAll<HTMLButtonElement>('[data-calc-complexity]')
  );
  const notesInput = root.querySelector<HTMLTextAreaElement>('[data-calc-notes]');

  const sumServiceEl = root.querySelector<HTMLElement>('[data-calc-sum-service]');
  const sumLinesEl = root.querySelector<HTMLUListElement>('[data-calc-sum-lines]');
  const sumTotalLabelEl = root.querySelector<HTMLElement>('[data-calc-total-label]');
  const sumTotalEl = root.querySelector<HTMLElement>('[data-calc-total-val]');
  const sumTotalSubEl = root.querySelector<HTMLElement>('[data-calc-total-sub]');
  const recurringEl = root.querySelector<HTMLElement>('[data-calc-recurring]');
  const toastEl = root.querySelector<HTMLElement>('[data-calc-toast]');
  const printDateEl = root.querySelector<HTMLElement>('[data-calc-print-date]');
  const printIncludedEl = root.querySelector<HTMLUListElement>('[data-calc-print-included]');
  const printNotesWrap = root.querySelector<HTMLElement>('[data-calc-print-notes-wrap]');
  const printNotesEl = root.querySelector<HTMLElement>('[data-calc-print-notes]');

  const requestQuoteBtn = root.querySelector<HTMLButtonElement>('[data-calc-request]');
  const waBtn = root.querySelector<HTMLAnchorElement>('[data-calc-wa]');
  const copyBtn = root.querySelector<HTMLButtonElement>('[data-calc-copy]');
  const printBtn = root.querySelector<HTMLButtonElement>('[data-calc-print]');
  const resetBtn = root.querySelector<HTMLButtonElement>('[data-calc-reset]');
  const summaryToggle = root.querySelector<HTMLButtonElement>('[data-calc-summary-toggle]');
  const summaryBody = root.querySelector<HTMLElement>('[data-calc-summary-body]');
  const summaryToggleLabel = root.querySelector<HTMLElement>('[data-calc-summary-toggle-val]');

  const mobileBar = document.querySelector<HTMLElement>('[data-calc-mobile-bar]');
  const mobileBarVal = document.querySelector<HTMLElement>('[data-calc-mobile-val]');
  const mobileBarBtn = document.querySelector<HTMLButtonElement>('[data-calc-mobile-btn]');

  const markStarted = () => {
    if (started) return;
    started = true;
    trackEvent('calculator_start', { service_id: state.serviceId });
  };

  let toastTimer: number | null = null;
  const showToast = (msg: string) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    if (toastTimer !== null) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      if (toastEl) toastEl.textContent = '';
    }, 3200);
  };

  const reducedMotion = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const animateTotal = (target: number, suffix: string) => {
    if (!sumTotalEl) return;
    cancelAnimationFrame(animFrame);

    if (reducedMotion() || target === lastDisplayedTotal) {
      lastDisplayedTotal = target;
      sumTotalEl.textContent = `${formatInr(target)}${suffix}`;
      return;
    }

    const from = lastDisplayedTotal;
    const start = performance.now();
    const duration = 380;

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - (1 - t) ** 3;
      const current = Math.round(from + (target - from) * eased);
      sumTotalEl.textContent = `${formatInr(current)}${suffix}`;
      if (t < 1) {
        animFrame = requestAnimationFrame(step);
      } else {
        lastDisplayedTotal = target;
      }
    };
    animFrame = requestAnimationFrame(step);
  };

  const renderAddons = () => {
    if (!addonContainer || !addonBlock) return;
    const service =
      calculatorServices.find((s) => s.id === state.serviceId) ??
      calculatorServices[0];

    const compatible = calculatorAddons.filter(
      (a) =>
        a.compatibleServices.includes(service.id) &&
        !service.includedAddonIds.includes(a.id)
    );

    if (compatible.length === 0) {
      addonBlock.hidden = true;
      addonContainer.innerHTML = '';
      return;
    }

    addonBlock.hidden = false;
    addonContainer.innerHTML = '';

    for (const addon of compatible) {
      const isSelected = state.selectedAddonIds.includes(addon.id);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `calc-addon-card${isSelected ? ' is-selected' : ''}`;
      btn.setAttribute('aria-pressed', String(isSelected));
      if (addon.tooltip) btn.title = addon.tooltip;

      const box = document.createElement('span');
      box.className = 'calc-addon-box';
      box.setAttribute('aria-hidden', 'true');
      box.textContent = '✓';

      const body = document.createElement('span');
      body.className = 'calc-addon-body';

      const top = document.createElement('span');
      top.className = 'calc-addon-top';

      const name = document.createElement('span');
      name.className = 'calc-addon-name';
      name.textContent = addon.name;

      const price = document.createElement('span');
      price.className = `calc-addon-price${addon.approved ? '' : ' is-custom'}`;
      price.textContent = addon.approved
        ? formatInr(addon.price)
        : 'Custom quote';

      top.append(name, price);

      const desc = document.createElement('span');
      desc.className = 'calc-addon-desc';
      desc.textContent = addon.description;

      body.append(top, desc);

      if (addon.requiresBackend) {
        const tag = document.createElement('span');
        tag.className = 'calc-addon-tag';
        tag.textContent = 'Requires backend / external API';
        body.appendChild(tag);
      }

      btn.append(box, body);
      btn.addEventListener('click', () => {
        markStarted();
        const idx = state.selectedAddonIds.indexOf(addon.id);
        if (idx >= 0) {
          state.selectedAddonIds.splice(idx, 1);
        } else {
          state.selectedAddonIds.push(addon.id);
          trackEvent('calculator_feature_select', {
            service_id: state.serviceId,
            addon_id: addon.id,
          });
        }
        renderAddons();
        renderSummary();
      });

      addonContainer.appendChild(btn);
    }
  };

  const renderSummary = () => {
    const result = calculateEstimate(state, { includeProposed: false });

    // Service card selection state
    serviceBtns.forEach((btn) => {
      const active = btn.dataset.calcService === state.serviceId;
      btn.classList.toggle('is-selected', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    // Included features list (screen + print summary)
    if (includedList) {
      includedList.innerHTML = '';
      for (const feat of result.service.includedFeatures) {
        const li = document.createElement('li');
        li.textContent = feat;
        includedList.appendChild(li);
      }
    }
    if (printIncludedEl) {
      printIncludedEl.innerHTML = '';
      for (const feat of result.service.includedFeatures) {
        const li = document.createElement('li');
        li.textContent = feat;
        printIncludedEl.appendChild(li);
      }
    }
    if (printNotesWrap && printNotesEl) {
      const trimmedNotes = state.notes.trim();
      printNotesWrap.hidden = !trimmedNotes;
      printNotesEl.textContent = trimmedNotes;
    }

    // Pages block visibility
    if (pagesBlock) {
      pagesBlock.hidden = !result.service.supportsPages;
    }
    if (result.service.supportsPages) {
      if (pagesSlider) pagesSlider.value = String(result.pages);
      if (pagesValueEl)
        pagesValueEl.textContent = `${result.pages} ${result.pages === 1 ? 'page' : 'pages'}`;
      if (pagesDecBtn)
        pagesDecBtn.disabled = result.pages <= extraPagePricing.minPages;
      if (pagesIncBtn)
        pagesIncBtn.disabled = result.pages >= extraPagePricing.maxPages;
      if (pagesNoteEl) {
        if (result.extraPages === 0) {
          pagesNoteEl.textContent = `First ${result.service.includedPages} pages are included in the base scope.`;
        } else if (extraPagePricing.approved) {
          pagesNoteEl.textContent = `${result.extraPages} additional ${result.extraPages === 1 ? 'page' : 'pages'} × ${formatInr(extraPagePricing.pricePerPage)} = ${formatInr(result.extraPagesCost || 0)}.`;
        } else {
          pagesNoteEl.textContent = `${result.extraPages} additional ${result.extraPages === 1 ? 'page' : 'pages'} beyond ${result.service.includedPages} included — custom quotation required.`;
        }
      }
    }

    // Backend upgrade recommendation (never silently switches)
    if (upgradeBanner && upgradeText) {
      if (result.recommendsDynamicUpgrade) {
        upgradeBanner.hidden = false;
        upgradeText.textContent = `${result.backendAddonNames.join(', ')} typically requires a backend, database, or secure API endpoint. You can keep Static Website for review or switch to Dynamic Website.`;
      } else {
        upgradeBanner.hidden = true;
      }
    }

    // Complexity buttons
    complexityBtns.forEach((btn) => {
      const active = btn.dataset.calcComplexity === state.complexity;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    // Summary service title & line items
    if (sumServiceEl) sumServiceEl.textContent = result.service.name;
    if (sumLinesEl) {
      sumLinesEl.innerHTML = '';
      for (const item of result.lineItems) {
        const li = document.createElement('li');
        li.className = 'calc-line-item';

        const label = document.createElement('span');
        label.className = 'calc-line-label';
        label.textContent = item.label;

        const amount = document.createElement('span');
        amount.className = `calc-line-amount${item.isCustomQuote ? ' is-custom' : ''}`;
        amount.textContent = item.isCustomQuote || item.amount === null
          ? 'Custom quote'
          : `${formatInr(item.amount)}${item.note === 'Starting price' ? '+' : ''}`;

        li.append(label, amount);
        sumLinesEl.appendChild(li);
      }
    }

    // Total display (never shows ₹0 for unknown/unapproved services)
    const displayText =
      result.confirmedSubtotal > 0
        ? `${formatInr(result.confirmedSubtotal)}${result.service.priceSuffix}`
        : 'Custom Quote';

    if (sumTotalEl && sumTotalLabelEl && sumTotalSubEl) {
      if (result.confirmedSubtotal > 0) {
        sumTotalLabelEl.textContent = result.hasCustomQuoteItems
          ? 'Starting Base Estimate'
          : 'Estimated Project Total';
        sumTotalEl.classList.remove('is-custom');
        animateTotal(result.confirmedSubtotal, result.service.priceSuffix);
        sumTotalSubEl.textContent = result.hasCustomQuoteItems
          ? '+ custom quotation items confirmed after review'
          : 'Based on confirmed starting rates';
      } else {
        cancelAnimationFrame(animFrame);
        sumTotalLabelEl.textContent = 'Estimated Project Cost';
        sumTotalEl.classList.add('is-custom');
        sumTotalEl.textContent = 'Custom quotation required';
        sumTotalSubEl.textContent =
          'Pricing depends on scope and requirements.';
      }
    }

    if (summaryToggleLabel) {
      summaryToggleLabel.textContent = displayText;
    }
    if (mobileBarVal) {
      mobileBarVal.textContent =
        result.confirmedSubtotal > 0
          ? `${formatInr(result.confirmedSubtotal)}${result.service.priceSuffix}${result.hasCustomQuoteItems ? '+' : ''}`
          : 'Custom Quote';
    }

    // Recurring notes
    if (recurringEl) {
      if (result.recurringNotes.length > 0) {
        recurringEl.hidden = false;
        recurringEl.textContent = result.recurringNotes.join(' ');
      } else {
        recurringEl.hidden = true;
      }
    }

    // WhatsApp link
    if (waBtn) {
      if (waNumber) {
        const msg = buildCalculatorWhatsAppMessage(result, state, false);
        waBtn.href = `https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`;
        waBtn.hidden = false;
      } else {
        waBtn.hidden = true;
      }
    }

    if (printDateEl) {
      printDateEl.textContent = `Estimate prepared on ${new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      })}`;
    }
  };

  // Service selection
  serviceBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      markStarted();
      const id = btn.dataset.calcService || '';
      if (!isValidServiceId(id) || id === state.serviceId) return;
      state.serviceId = id;
      const svc = calculatorServices.find((s) => s.id === id);
      if (svc?.supportsPages && state.pages < 1) state.pages = 3;
      // Keep only compatible addons
      state.selectedAddonIds = state.selectedAddonIds.filter((aid) => {
        const addon = calculatorAddons.find((a) => a.id === aid);
        return (
          addon &&
          addon.compatibleServices.includes(id) &&
          !svc?.includedAddonIds.includes(aid)
        );
      });
      trackEvent('service_select', {
        service_id: id,
        button_location: 'calculator',
      });
      renderAddons();
      renderSummary();
    });
  });

  // Upgrade recommendation click
  upgradeBtn?.addEventListener('click', () => {
    state.serviceId = 'dynamic-website';
    trackEvent('service_select', {
      service_id: 'dynamic-website',
      button_location: 'calculator_upgrade_prompt',
    });
    renderAddons();
    renderSummary();
    showToast('Switched to Dynamic Website.');
  });

  // Page count controls
  const setPages = (val: number) => {
    markStarted();
    state.pages = Math.max(
      extraPagePricing.minPages,
      Math.min(extraPagePricing.maxPages, Math.round(val))
    );
    renderSummary();
  };

  pagesSlider?.addEventListener('input', () => setPages(Number(pagesSlider.value)));
  pagesDecBtn?.addEventListener('click', () => setPages(state.pages - 1));
  pagesIncBtn?.addEventListener('click', () => setPages(state.pages + 1));

  // Complexity selector
  complexityBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      markStarted();
      const c = btn.dataset.calcComplexity;
      if (c === 'standard' || c === 'enhanced' || c === 'custom') {
        state.complexity = c;
        renderSummary();
      }
    });
  });

  // Notes
  notesInput?.addEventListener('input', () => {
    markStarted();
    state.notes = notesInput.value;
    if (printNotesWrap && printNotesEl) {
      const trimmedNotes = state.notes.trim();
      printNotesWrap.hidden = !trimmedNotes;
      printNotesEl.textContent = trimmedNotes;
    }
  });

  // Reset
  resetBtn?.addEventListener('click', () => {
    state.serviceId = 'static-website';
    state.pages = 3;
    state.selectedAddonIds = [];
    state.complexity = 'standard';
    state.notes = '';
    if (notesInput) notesInput.value = '';
    renderAddons();
    renderSummary();
    showToast('Calculator reset.');
  });

  // Copy quotation summary
  copyBtn?.addEventListener('click', async () => {
    const result = calculateEstimate(state, { includeProposed: false });
    const text = buildQuotationSummaryText(result, state, false);
    trackEvent('quotation_copy', {
      service_id: state.serviceId,
      estimate_range: result.suggestedBudgetRange,
    });
    try {
      await navigator.clipboard.writeText(text);
      showToast('Estimate summary copied to clipboard.');
    } catch {
      showToast('Copy unavailable in this browser. Use Print / PDF.');
    }
  });

  // Print / Save as PDF
  printBtn?.addEventListener('click', () => {
    const result = calculateEstimate(state, { includeProposed: false });
    trackEvent('quotation_download', {
      service_id: state.serviceId,
      estimate_range: result.suggestedBudgetRange,
    });
    if (summaryBody) summaryBody.classList.remove('is-collapsed');
    document.body.classList.add('is-printing-quote');
    const cleanup = () => {
      document.body.classList.remove('is-printing-quote');
      window.removeEventListener('afterprint', cleanup);
    };
    window.addEventListener('afterprint', cleanup);
    window.print();
  });

  // Request Final Quote -> prefill ContactSection while preserving customer fields
  const sendToContact = () => {
    const result = calculateEstimate(state, { includeProposed: false });
    const summaryText = buildQuotationSummaryText(result, state, false);

    trackEvent('quotation_request', {
      service_id: state.serviceId,
      estimate_range: result.suggestedBudgetRange,
    });
    trackEvent('calculator_complete', {
      service_id: state.serviceId,
      estimate_range: result.suggestedBudgetRange,
    });

    const serviceSelect = document.querySelector<HTMLSelectElement>('#enquiry-service');
    const budgetSelect = document.querySelector<HTMLSelectElement>('#c-budget');
    const reqTextarea = document.querySelector<HTMLTextAreaElement>('#c-req');
    const quoteHidden = document.querySelector<HTMLInputElement>('#c-quote-summary');

    if (serviceSelect) {
      const opt = Array.from(serviceSelect.options).find(
        (o) => o.value.toLowerCase() === result.service.enquiryService.toLowerCase()
      );
      if (opt) {
        serviceSelect.value = opt.value;
        serviceSelect.dispatchEvent(new Event('change', { bubbles: true }));
      }
    }

    if (budgetSelect) {
      const opt = Array.from(budgetSelect.options).find(
        (o) => o.value === result.suggestedBudgetRange
      );
      if (opt) budgetSelect.value = opt.value;
    }

    if (quoteHidden) {
      quoteHidden.value = summaryText.slice(0, 1500);
    }

    if (reqTextarea) {
      const existing = reqTextarea.value.trim();
      const marker = '--- Project Estimate Summary ---';
      const cleaned = existing.includes(marker)
        ? existing.slice(0, existing.indexOf(marker)).trim()
        : existing;
      reqTextarea.value = cleaned
        ? `${cleaned}\n\n${marker}\n${summaryText}`
        : `${marker}\n${summaryText}`;
      reqTextarea.dispatchEvent(new Event('input', { bubbles: true }));
    }

    const contact = document.getElementById('contact');
    contact?.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth' });
    setTimeout(() => {
      const nameInput = document.getElementById('c-name') as HTMLInputElement | null;
      if (nameInput && !nameInput.value.trim()) nameInput.focus({ preventScroll: true });
    }, 520);
  };

  requestQuoteBtn?.addEventListener('click', sendToContact);
  mobileBarBtn?.addEventListener('click', sendToContact);

  // Mobile collapsible summary
  summaryToggle?.addEventListener('click', () => {
    if (!summaryBody) return;
    const collapsed = summaryBody.classList.toggle('is-collapsed');
    summaryToggle.setAttribute('aria-expanded', String(!collapsed));
  });

  // Show compact sticky estimate bar only while #calculator is in view on mobile
  if (mobileBar && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          mobileBar.classList.toggle('is-visible', entry.isIntersecting);
        });
      },
      { threshold: 0.08 }
    );
    io.observe(root);
  }

  renderAddons();
  renderSummary();
}
