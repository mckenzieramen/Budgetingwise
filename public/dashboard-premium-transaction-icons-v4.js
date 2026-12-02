/* Premium semantic transaction icons for Dashboard Recent Transactions. */
(()=>{'use strict';
const paths={income:'<path d="M12 19V5M7 10l5-5 5 5"/><circle cx="12" cy="12" r="9"/>',food:'<path d="M7 3v7M4 3v4a3 3 0 0 0 6 0V3M7 10v11M15 3c3 2 4 5 4 8h-4V3Zm0 8v10"/>',bills:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2Z"/><path d="M9 8h6M9 12h6M9 16h4"/>',shopping:'<path d="M5 8h14l-1 13H6L5 8Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/>',transport:'<path d="M5 16h14l-1-7H6l-1 7Z"/><path d="m7 9 2-4h6l2 4M7 16v3M17 16v3"/><circle cx="8" cy="14" r="1"/><circle cx="16" cy="14" r="1"/>',savings:'<path d="M5 8h14v11H5z"/><path d="M8 8V6h8v2M9 13h6M12 10v6"/>',health:'<path d="M12 20S4 15 4 9a4 4 0 0 1 7-2.6L12 8l1-1.6A4 4 0 0 1 20 9c0 6-8 11-8 11Z"/><path d="M9 12h6M12 9v6"/>',other:'<circle cx="12" cy="12" r="8"/><path d="M8 12h.01M12 12h.01M16 12h.01"/>'};
const svg=n=>`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${paths[n]||paths.other}</svg>`;
function kind(row){const text=(row.textContent||'').toLowerCase();if(row.querySelector('.plus,.amount-income')||/salary|income|freelance|payment received/.test(text))return'income';if(/saving|emergency fund|transfer/.test(text))return'savings';if(/food|dining|grocery|restaurant|coffee/.test(text))return'food';if(/bill|electric|internet|utility|rent|phone/.test(text))return'bills';if(/shop|purchase|online/.test(text))return'shopping';if(/transport|travel|fuel|gas|grab|taxi/.test(text))return'transport';if(/health|medical|pharmacy/.test(text))return'health';return'other'}
function enhance() {
  const rows = document.querySelectorAll('#page-dashboard #recentList > :is(p:not(.muted), .list-item)');
  rows.forEach(row => {
    if (row.querySelector('.bw-tx-premium-icon')) return;
    const category = row.dataset.category ?? row.querySelector('small')?.textContent.split(' • ')[0];
    const glyph = document.createElement('i');
    glyph.className = 'bw-tx-premium-icon';
    glyph.dataset.kind = kind(row);
    glyph.setAttribute('aria-hidden', 'true');
    glyph.innerHTML = category && window.bwCategoryIcon ? window.bwCategoryIcon(category,row.dataset.categoryIcon) : svg(kind(row));
    row.prepend(glyph);
  });
}

const start = () => {
  const list = document.getElementById('recentList');
  if (!list) return;
  enhance();
  new MutationObserver(enhance).observe(list, { childList: true });
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', start, { once: true });
} else {
  start();
}
})();
