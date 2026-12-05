(()=>{'use strict';
const sets={expense:[['Food & Dining','fork'],['Transportation','car'],['Shopping','bag'],['Bills','receipt'],['Entertainment','game'],['Health','heart'],['Education','book'],['Others','dots']],income:[['Salary','wallet'],['Freelance','briefcase'],['Business','briefcase'],['Allowance','cash'],['Investment Income','chart'],['Bonus','gift'],['Refund','return'],['Other Income','dots']],savings:[['Emergency Fund','shield'],['Travel Fund','plane'],['Retirement','shield'],['Education Fund','book'],['Investment','chart'],['Home Fund','house'],['Gadget Fund','device'],['Other Savings','dots']]};
const needs=new Set(['Food & Dining','Transportation','Bills','Health','Education','Rent','Groceries','Utilities','Mobile Plan']);const wants=new Set(['Shopping','Entertainment','Dining & Leisure','Travel','Others']);window.bwBudgetGroup=category=>category==='Needs'||needs.has(category)?'Needs':category==='Wants'||wants.has(category)?'Wants':category==='Savings'||/Fund$/.test(category)||category==='Investment'?'Savings':'Other';
const icons={fork:'<path d="M7 3v7M4 3v5a3 3 0 0 0 6 0V3M7 11v10M15 3v18M15 3c3 1 5 4 5 8h-5"/>',car:'<path d="M5 17h14l-1.3-7.2A2.2 2.2 0 0 0 15.5 8h-7a2.2 2.2 0 0 0-2.2 1.8L5 17Z"/><path d="M7 8l1-3h8l1 3M4 14h16M7 17v2M17 17v2"/><circle cx="8" cy="14" r="1"/><circle cx="16" cy="14" r="1"/>',bag:'<path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 10V7a3 3 0 0 1 6 0v3"/>',receipt:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Z"/><path d="M9 8h6M9 12h6M9 16h4"/>',game:'<path d="M8 8h8a5 5 0 0 1 4.7 6.7l-1 2.8a2.2 2.2 0 0 1-3.8.6L14.5 16h-5l-1.4 2.1a2.2 2.2 0 0 1-3.8-.6l-1-2.8A5 5 0 0 1 8 8Z"/><path d="M8 11v4M6 13h4M16 12h.01M18 14h.01"/>',heart:'<path d="M12 20S4 15.5 4 9.5A4.5 4.5 0 0 1 12 6a4.5 4.5 0 0 1 8 3.5C20 15.5 12 20 12 20Z"/><path d="M12 8v6M9 11h6"/>',book:'<path d="m3 9 9-5 9 5-9 5-9-5Z"/><path d="M7 12v4c3 2 7 2 10 0v-4M21 9v6"/>',dots:'<circle cx="5" cy="12" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="19" cy="12" r="1.7"/>',wallet:'<path d="M4 6h14a2 2 0 0 1 2 2v10H4V6Zm0 0 10-3v3m3 5h3v4h-3a2 2 0 0 1 0-4Z"/>',spark:'<path d="m12 3 1.4 4.1L17.5 8.5l-4.1 1.4L12 14l-1.4-4.1-4.1-1.4 4.1-1.4L12 3Zm6 10 .8 2.2L21 16l-2.2.8L18 19l-.8-2.2L15 16l2.2-.8L18 13Z"/>',briefcase:'<path d="M4 8h16v11H4V8Zm5 0V5h6v3m-11 5h16"/>',cash:'<path d="M3 7h18v10H3V7Zm4 2a2 2 0 0 1-2 2v2a2 2 0 0 1 2 2m10-6a2 2 0 0 0 2 2v2a2 2 0 0 0-2 2M12 10v4"/>',chart:'<path d="M4 19V5m0 14h16M7 15l4-4 3 2 5-6"/>',gift:'<path d="M4 10h16v10H4V10Zm-1-4h18v4H3V6Zm9 0v14m0-14c-2 0-4-1-4-3 0-1.2 1-2 2-2 2 0 2 5 2 5Zm0 0c2 0 4-1 4-3 0-1.2-1-2-2-2-2 0-2 5-2 5Z"/>',return:'<path d="M9 7H5v-4M5 7c2-3 5-4 8-3a8 8 0 1 1-6 14"/>',shield:'<path d="M12 3 5 6v5c0 5 3 8 7 10 4-2 7-5 7-10V6l-7-3Zm-3 9 2 2 4-5"/>',plane:'<path d="M12 2c1 0 2 1 2 3v5l7 5v2l-7-2v4l2 2v1l-4-1-4 1v-1l2-2v-4l-7 2v-2l7-5V5c0-2 1-3 2-3z"/>',home:'<path d="m4 11 8-7 8 7v9h-6v-5h-4v5H4v-9Z"/>',house:'<path d="m3 11 9-8 9 8M5 10v10h14V10M9 20v-6h6v6"/>',device:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 6h6M11 18h2"/>'};
Object.assign(icons,{"cart":"<path d=\"M3 3h2l3 12h11l2-9H6 M9 20h.1 M18 20h.1\"/>","bolt":"<path d=\"M13 2 5 14h7l-1 8 8-12h-7z\"/>","wifi":"<path d=\"M3 9q9-8 18 0 M6 13q6-5 12 0 M9 17q3-3 6 0 M12 21h.1\"/>","water":"<path d=\"M12 3C8 9 5 12 5 15a7 7 0 0 0 14 0c0-3-3-6-7-12z\"/>","coffee":"<path d=\"M3 7h14v7a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5z M17 8h2a3 3 0 0 1 0 6h-2 M6 3v2 M10 3v2\"/>","music":"<path d=\"M9 18V5l12-2v13 M9 18a3 3 0 1 1-3-3h3 M21 16a3 3 0 1 1-3-3h3\"/>","film":"<path d=\"M3 4h18v16H3z M7 4v16 M17 4v16 M3 9h4 M17 9h4 M3 15h4 M17 15h4\"/>","pill":"<path d=\"M5 19a5 5 0 0 1 0-7l7-7a5 5 0 0 1 7 7l-7 7a5 5 0 0 1-7 0z M8 9l7 7\"/>","hospital":"<path d=\"M4 21V5h16v16 M9 21v-5h6v5 M12 7v6 M9 10h6\"/>","bike":"<path d=\"M5 19a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M19 19a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M5 15l6-9 4 9H5 M14 5h4l1 10\"/>","bus":"<path d=\"M4 17V6q8-5 16 0v11z M4 12h16 M7 17v3 M17 17v3 M7 15h.1 M17 15h.1\"/>","fuel":"<path d=\"M4 21V4h11v17 M4 10h11 M15 13h2v5a2 2 0 0 0 4 0V9l-3-3 M2 21h15\"/>","shirt":"<path d=\"M8 3 3 6l2 6 3-2v11h8V10l3 2 2-6-5-3q-4 5-8 0z\"/>","phone":"<path d=\"M7 2h10v20H7z M10 18h4\"/>","laptop":"<path d=\"M5 4h14v12H5z M2 20h20l-3-4H5z\"/>","camera":"<path d=\"M3 7h5l2-3h4l2 3h5v13H3z M12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8\"/>","pet":"<path d=\"M12 10c-3 0-7 5-7 8s4 3 7 1c3 2 7 2 7-1s-4-8-7-8z M4 8h.1 M9 5h.1 M15 5h.1 M20 8h.1\"/>","key":"<path d=\"M8 14a5 5 0 1 1 5-5l8 8-3 3-2-2-2 2-3-3\"/>","lock":"<path d=\"M5 10h14v11H5z M8 10V6a4 4 0 0 1 8 0v4 M12 14v3\"/>","umbrella":"<path d=\"M3 12a9 9 0 0 1 18 0z M12 12v7a2 2 0 0 0 4 0\"/>","sun":"<path d=\"M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8 M12 2v3 M12 19v3 M2 12h3 M19 12h3 M5 5l2 2 M17 17l2 2 M5 19l2-2 M17 7l2-2\"/>","moon":"<path d=\"M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11z\"/>","train":"<path d=\"M5 4q7-4 14 0v13H5z M5 10h14 M8 17l-3 4 M16 17l3 4 M8 14h.1 M16 14h.1\"/>","hotel":"<path d=\"M3 20V4 M3 16h18v4 M6 10h5v6H6z M11 12h10v4\"/>","tools":"<path d=\"M4 20l10-10 M14 10a5 5 0 0 1 6-6l-3 3 2 2 3-3a5 5 0 0 1-6 6 M3 4l4 1 2 4-2 2-4-2z\"/>","scissors":"<path d=\"M6 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6 M6 22a3 3 0 1 0 0-6 3 3 0 0 0 0 6 M8 7l13 14 M8 17 21 3\"/>","flower":"<path d=\"M12 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6 M12 12v10 M12 17q-8 0-8-5 8 0 8 5 M12 17q8 0 8-5-8 0-8 5\"/>","coin":"<path d=\"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18 M15 8h-4a2 2 0 0 0 0 4h2a2 2 0 0 1 0 4H9 M12 6v12\"/>","bank":"<path d=\"M3 8 12 3l9 5z M5 10v8 M10 10v8 M14 10v8 M19 10v8 M3 21h18\"/>","calendar":"<path d=\"M3 5h18v16H3z M7 2v6 M17 2v6 M3 10h18 M8 14h2 M14 14h2\"/>","clock":"<path d=\"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18 M12 7v5l4 2\"/>","mail":"<path d=\"M3 5h18v14H3z M3 5l9 8 9-8\"/>","globe":"<path d=\"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18 M3 12h18 M12 3q-8 9 0 18 8-9 0-18\"/>","star":"<path d=\"m12 3 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z\"/>","target":"<path d=\"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18 M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10 M12 12h.1\"/>","dumbbell":"<path d=\"M3 8v8 M6 5v14 M18 5v14 M21 8v8 M6 12h12\"/>","baby":"<path d=\"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18 M8 11h.1 M16 11h.1 M8 15q4 4 8 0 M12 3q-4 5 0 5\"/>","people":"<path d=\"M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8 M2 21v-3q7-9 14 0v3 M17 4a4 4 0 0 1 0 8 M18 15q4 1 4 6\"/>","leaf":"<path d=\"M3 21 18 6 M5 17Q0 4 21 3q0 21-16 14\"/>","pizza":"<path d=\"M3 4q9-4 18 0L12 22z M7 8h.1 M16 8h.1 M12 14h.1\"/>","cake":"<path d=\"M3 12h18v9H3z M3 16q3 4 6 0 3 4 6 0 3 4 6 0 M7 12V7 M12 12V5 M17 12V7\"/>","bookopen":"<path d=\"M3 4q5-2 9 2 4-4 9-2v16q-5-2-9 2-4-4-9-2z M12 6v16\"/>","pen":"<path d=\"M3 21l2-7L17 2l5 5L10 19z M14 5l5 5\"/>","box":"<path d=\"M3 7 12 3l9 4v10l-9 4-9-4z M3 7l9 4 9-4 M12 11v10\"/>","truck":"<path d=\"M2 5h12v12H2z M14 9h5l3 4v4h-8 M6 20a3 3 0 1 0 0-6 3 3 0 0 0 0 6 M18 20a3 3 0 1 0 0-6 3 3 0 0 0 0 6\"/>","monitor":"<path d=\"M3 4h18v13H3z M12 17v4 M7 21h10\"/>","headphones":"<path d=\"M3 13V11a9 9 0 0 1 18 0v2 M3 12h5v8H3z M16 12h5v8h-5z\"/>","ticket":"<path d=\"M3 6h18v4a2 2 0 0 0 0 4v4H3v-4a2 2 0 0 0 0-4z M14 6v12\"/>","map":"<path d=\"M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2z M9 3v16 M15 5v16\"/>","anchor":"<path d=\"M12 7v14 M8 11h8 M3 14q0 7 9 7t9-7 M12 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4\"/>","diamond":"<path d=\"M3 8l4-5h10l4 5-9 13z M3 8h18 M7 3l5 18 5-18\"/>"});Object.assign(icons,{"apple":"<path d=\"M12 7c-5-5-11 0-8 8 2 7 6 7 8 5 2 2 6 2 8-5 3-8-3-13-8-8 M12 7q0-5 5-5\"/>","fish":"<path d=\"M3 12q8-12 15 0l4-5v10l-4-5q-7 12-15 0 M8 11h.1\"/>","bed":"<path d=\"M3 5v15 M3 16h18v4 M6 16V9h6v7 M12 11h9v5\"/>","lamp":"<path d=\"M7 3h10l4 12H3z M12 15v6 M8 21h8\"/>","watch":"<path d=\"M8 7l1-5h6l1 5 M8 17l1 5h6l1-5 M12 6a6 6 0 1 0 0 12 6 6 0 0 0 0-12 M12 9v3l2 1\"/>","cloud":"<path d=\"M6 18a5 5 0 0 1-1-10 7 7 0 0 1 13 2 4 4 0 0 1 0 8z\"/>","mountain":"<path d=\"M2 20 10 5l5 8 3-4 4 11z\"/>","tent":"<path d=\"M2 21 12 3l10 18z M8 21l4-8 4 8\"/>","printer":"<path d=\"M6 8V3h12v5 M6 17H3V8h18v9h-3 M6 14h12v7H6z\"/>","school":"<path d=\"M3 21V10l9-7 9 7v11z M9 21v-6h6v6 M12 7v3\"/>","dog":"<path d=\"M5 9 2 4l7 2h6l7-2-3 5v9l-7 4-7-4z M8 12h.1 M16 12h.1 M10 16h4\"/>","cat":"<path d=\"M4 10V3l6 5h4l6-5v7a8 8 0 1 1-16 0 M8 13h.1 M16 13h.1 M10 17h4\"/>","tree":"<path d=\"M12 2 5 10h4l-6 8h18l-6-8h4z M12 18v4\"/>","flame":"<path d=\"M12 2c1 7 8 8 8 14a8 8 0 0 1-16 0c0-4 3-7 5-9 0 4 3 4 3-5z\"/>","flag":"<path d=\"M4 22V3h15l-4 5 4 5H4\"/>","calculator":"<path d=\"M5 2h14v20H5z M8 6h8 M8 11h1 M15 11h1 M8 16h1 M15 16h1\"/>","card":"<path d=\"M2 5h20v14H2z M2 9h20 M5 15h5\"/>","suitcase":"<path d=\"M3 7h18v14H3z M8 7V3h8v4 M7 7v14 M17 7v14\"/>","headset":"<path d=\"M3 14v-3a9 9 0 0 1 18 0v3 M3 13h5v6H3z M16 13h5v6h-5z M21 19l-4 3\"/>","sunrise":"<path d=\"M2 18h20 M5 14a7 7 0 0 1 14 0 M12 2v4 M3 7l3 3 M21 7l-3 3\"/>"});const svg=n=>icons[n]||icons.dots;const icon=n=>`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${svg(n)}</svg>`;const all=[...sets.expense,...sets.income,...sets.savings];const iconFor=name=>all.find(x=>x[0].toLowerCase()===String(name||'').trim().toLowerCase())?.[1]||(/rent|housing|mortgage/i.test(name)?'house':/utility|utilities|mobile|internet|electric/i.test(name)?'receipt':/grocery|groceries|dining|food/i.test(name)?'fork':/travel|flight|japan|vacation/i.test(name)?'plane':/emergency|insurance/i.test(name)?'shield':/salary|payroll/i.test(name)?'wallet':/freelance|work/i.test(name)?'briefcase':/health|medical|medicine/i.test(name)?'heart':/fuel|transport|parking/i.test(name)?'car':/shopping|clothing/i.test(name)?'bag':/investment|stocks/i.test(name)?'chart':/gadget|phone|tech/i.test(name)?'device':'dots');
const customIcons = [
  ['heart','Health'], ['car','Transport'], ['bag','Shopping'], ['fork','Food'],
  ['house','Housing'], ['receipt','Bills'], ['gift','Gifts'], ['book','Education'],
  ['plane','Travel'], ['briefcase','Work'], ['device','Tech'], ['game','Gaming'],
  ['shield','Emergency'], ['chart','Investment'], ['wallet','Money'], ['spark','Personal']
];
customIcons.push(...Object.keys(icons).filter(k=>!customIcons.some(x=>x[0]===k)).map(k=>[k,k[0].toUpperCase()+k.slice(1)]));window.bwCategoryIconLibrary=customIcons;const customKey = 'bw:custom-category';
const baseIcon=key=>String(key||'').split('~')[0];const iconColor=key=>/^#[0-9a-f]{6}$/i.test(String(key||'').split('~')[1])?String(key).split('~')[1]:'';const validIcon = key => Object.prototype.hasOwnProperty.call(icons,baseIcon(key));
window.bwCategoryIcon = (name, chosen) => icon(validIcon(chosen) ? baseIcon(chosen) : iconFor(name));
window.bwReferenceCategoryIcon = (name, chosen) => {
 const key=validIcon(chosen)?baseIcon(chosen):iconFor(name);const tone=iconColor(chosen);
 return '<span class="bw-unified-category" data-category-glyph="'+key+'"'+(tone?' style="background:'+tone+'22!important;color:'+tone+'!important"':'')+'>'+icon(key)+'</span>';
};
window.bwTransactionCategory = () => {
  const select = document.getElementById('txCategory');
  const name = document.getElementById('bwCustomCategoryName');
  const picker = document.getElementById('bwCustomCategory');
  if (select?.value !== customKey) return {category:select?.value || '', categoryIcon:''};
  const category = name.value.trim();
  if (!category) {
    name.setCustomValidity('Enter a custom category name.');
    name.reportValidity();
    return null;
  }
  return {category, categoryIcon:picker.dataset.icon};
};
function css(){if(document.getElementById('bwCategoryPremiumCss'))return;const s=document.createElement('style');s.id='bwCategoryPremiumCss';s.textContent=`.bw-premium-transaction-modal label:has(#txCategory){display:block}.bw-premium-transaction-modal #txCategory{position:absolute!important;opacity:0!important;pointer-events:none!important;width:1px!important;height:1px!important}.bw-category-picker{margin-top:8px}.bw-category-heading{display:flex;align-items:flex-end;justify-content:space-between;gap:14px;margin-bottom:10px}.bw-category-heading strong{font-size:11px!important;font-weight:850!important;color:var(--bw-ui-text,#171a26)!important}.bw-category-heading small{font-size:8px!important;color:var(--bw-ui-muted,#73798b)!important}.bw-category-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:9px}.bw-category-card{position:relative;min-height:86px!important;padding:11px 8px!important;border:1px solid var(--bw-ui-border,#e5e7ee)!important;border-radius:13px!important;background:var(--bw-ui-surface,#fff)!important;color:var(--bw-ui-text,#171a26)!important;display:flex!important;flex-direction:column;align-items:center;justify-content:center;gap:8px;cursor:pointer}.bw-category-card.active{border-color:var(--bw-ui-accent,#6544e9)!important;background:var(--bw-ui-soft,#f5f2ff)!important}.bw-category-icon{width:34px;height:34px;border-radius:10px;display:grid;place-items:center;background:#f3f0ff;color:#6544e9}.bw-category-icon svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.bw-category-card span:last-child{font-size:8.5px!important;font-weight:800!important}.bw-category-card.active:after{content:'✓';position:absolute;right:7px;top:7px;width:17px;height:17px;border-radius:999px;display:grid;place-items:center;background:#6544e9;color:#fff;font-size:9px;font-weight:900}@media(max-width:620px){.bw-category-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}`;document.head.appendChild(s)}
function render(preferred, chosenIcon) {
  const select = document.getElementById('txCategory');
  const type = document.getElementById('txType');
  if (!select || !type) return;

  let picker = document.getElementById('bwTransactionCategoryPicker');
  if (!picker) {
    picker = document.createElement('div');
    picker.className = 'bw-category-picker';
    picker.id = 'bwTransactionCategoryPicker';
    picker.innerHTML = '<div class="bw-category-grid" role="group" aria-label="Transaction category"></div>';
    const custom = document.createElement('fieldset');
    custom.id = 'bwCustomCategory';
    custom.innerHTML = `<legend>Custom category</legend><label for="bwCustomCategoryName">Category name</label><input id="bwCustomCategoryName" type="text" maxlength="60" placeholder="e.g. Pet care"><div class="bw-category-icon-options" role="group" aria-label="Choose an icon">${customIcons.map(([value,label])=>`<button type="button" data-icon="${value}" aria-pressed="false">${icon(value)}<span>${label}</span></button>`).join('')}</div>`;
    custom.querySelector('input').addEventListener('input', event => event.target.setCustomValidity(''));
    custom.addEventListener('click', event => {
      const button = event.target.closest('[data-icon]');
      if (button) setCustomIcon(button.dataset.icon);
    });
    const nativeField = select.closest('label');
    nativeField.hidden = true;
    nativeField.after(picker, custom);
    select.hidden = true;
    picker.addEventListener('click', event => {
      const button = event.target.closest('[data-bw-category]');
      if (!button) return;
      select.value = button.dataset.bwCategory;
      select.dispatchEvent(new Event('change', { bubbles: true }));
    });
  }

  const items = [...(sets[type.value] || sets.expense)];
  const current = preferred ?? select.value;
  const hasCustomIcon = validIcon(chosenIcon);
  if (preferred && !hasCustomIcon && !items.some(([name]) => name === preferred)) {
    items.push([preferred, iconFor(preferred)]);
  }

  const otherIndex = items.findIndex(([name]) => ['Others', 'Other Income', 'Other Savings'].includes(name));
  const otherName = items[otherIndex][0];
  items[otherIndex] = [otherName, 'dots', customKey];
  select.replaceChildren(...items.map(([name,,value=name]) => new Option(name, value)));
  const isCustom = hasCustomIcon || current === otherName;
  select.value = isCustom ? customKey : items.some(([name]) => name === current) ? current : items[0][0];
  const customName = document.getElementById('bwCustomCategoryName');
  customName.value = preferred && isCustom ? preferred : '';
  customName.setCustomValidity('');
  setCustomIcon(hasCustomIcon ? chosenIcon : 'spark');
  picker.firstElementChild.replaceChildren(...items.map(([name, glyph, value=name], index) => {
    const button = document.createElement('button');
    const badge = document.createElement('span');
    const label = document.createElement('span');
    button.type = 'button';
    button.className = 'bw-category-card';
    button.dataset.bwCategory = value;
    badge.className = 'bw-category-icon';
    badge.dataset.tone = String(index % 8); badge.dataset.categoryGlyph = glyph;
    badge.innerHTML = icon(glyph);
    label.textContent = name;
    button.append(badge, label);
    return button;
  }));
  sync();
}

function setCustomIcon(value) {
  const panel = document.getElementById('bwCustomCategory');
  panel.dataset.icon = value;
  panel.querySelectorAll('[data-icon]').forEach(button => button.setAttribute('aria-pressed',String(button.dataset.icon===value)));
}
function sync() {
  const select = document.getElementById('txCategory');
  const panel = document.getElementById('bwCustomCategory');
  const input = document.getElementById('bwCustomCategoryName');
  panel.hidden = select.value !== customKey;
  input.disabled = panel.hidden;
  input.required = !panel.hidden;
  document.querySelectorAll('[data-bw-category]').forEach(button => {
    const active = button.dataset.bwCategory === select.value;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
}

function smartTransaction(){const form=document.getElementById('transactionForm'),desc=document.getElementById('txDescription'),select=document.getElementById('txCategory'),type=document.getElementById('txType');if(!form||!desc||!select)return;const field=desc.closest('label');form.prepend(field);const hint=document.createElement('div');hint.className='bw-tx-smart';hint.hidden=true;field.after(hint);let manual=false;form.addEventListener('reset',()=>{manual=false;hint.hidden=true});type.addEventListener('change',()=>{manual=!!document.getElementById('modalTitle')?.textContent.toLowerCase().includes('edit');hint.hidden=true});form.addEventListener('click',e=>{if(e.target.closest('[data-bw-category],[data-icon]'))manual=true});const rules=[[/samgy|food|dining|restaurant|meal|kain|coffee|kape|grocer|jollibee|lunch|dinner/i,'Food & Dining','fork'],[/transport|commut|jeep|grab|taxi|fare|pamasahe|bus|train|fuel/i,'Transportation','car'],[/netflix|spotify|youtube|disney|chatgpt|canva|subscription/i,'Entertainment','game'],[/wifi|internet|pldt|converge|rent|boarding|electric|meralco|water|tubig|kuryente|loan|utang/i,'Bills','receipt'],[/shopping|clothes|damit|shopee|lazada/i,'Shopping','bag'],[/health|medicine|doctor/i,'Health','heart'],[/school|tuition|education/i,'Education','book']];desc.addEventListener('input',()=>{const n=desc.value.trim();const rows=window.bwBillBudget?.()?.rows||[];const exact=type.value==='expense'&&rows.find(b=>Number(b.group)!==2&&b.name&&n.toLowerCase().includes(b.name.toLowerCase()));const rule=type.value==='expense'?rules.find(([re])=>re.test(n)):type.value==='income'&&/salary|payroll/i.test(n)?[null,'Salary','wallet']:type.value==='savings'&&/emergency/i.test(n)?[null,'Emergency Fund','shield']:null;const category=exact?exact.name:rule?.[1];hint.hidden=!category;if(!category)return;hint.replaceChildren();const button=document.createElement('button');button.type='button';button.className='bw-tx-suggest-button';button.innerHTML=icon(exact?iconFor(exact.name):rule[2]);const label=document.createElement('span');label.textContent='Suggested: '+category;button.append(label);const apply=()=>{render(category);};button.onclick=()=>{manual=true;apply()};hint.append(button);if(!manual)apply()});const style=document.createElement('style');style.textContent='#modal .bw-premium-transaction-modal{background:#211833!important;color:#f5efff!important;border:1px solid #624780!important;border-radius:18px!important;width:min(660px,calc(100vw - 32px))!important;max-height:calc(100dvh - 32px);overflow:auto;padding:22px!important}#modal .bw-premium-transaction-modal h3,#modal .bw-premium-transaction-modal label{color:#f5efff!important}#modal .bw-premium-transaction-modal input,#modal .bw-premium-transaction-modal select{background:#302447!important;color:#fff!important;border:1px solid #60477f!important;border-radius:9px!important}#modal .bw-category-card{background:#2c2144!important;color:#f5efff!important;border-color:#594374!important;min-height:64px!important}#modal .bw-category-card.active{background:#49306d!important;border-color:#c18aff!important}#modal .bw-category-grid{gap:8px}#modal .bw-modal-actions{position:sticky;bottom:-22px;background:#211833;padding:12px 0;z-index:2}#modal .bw-tx-smart{grid-column:1/-1}#modal .bw-tx-smart[hidden]{display:none!important}#modal .bw-tx-suggest-button{display:flex;align-items:center;gap:8px;color:#e8d5ff;background:#39265a;border:1px solid #8557b9;border-radius:9px;padding:8px 12px;width:100%;text-align:left}#modal .bw-tx-suggest-button svg{width:20px;height:20px;color:#d0a1ff}';document.head.append(style)}function boot() {
  css();
  render('');
  smartTransaction();
  const category = document.getElementById('txCategory');
  category?.addEventListener('change', sync);
  document.getElementById('txType')?.addEventListener('change', event => {
    render(event.detail?.category ?? '', event.detail?.categoryIcon);
  });
  category?.form?.addEventListener('reset', () => queueMicrotask(() => {
    document.getElementById('txType').dispatchEvent(new Event('change', { bubbles: true }));
  }));
  document.getElementById('bwCancelTransaction')?.addEventListener('click', () => {
    document.getElementById('closeModal')?.click();
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}
})();
