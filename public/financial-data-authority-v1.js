/* Budgetingwise financial data authority V1 — one calculation source for all customer summaries and charts. */
(()=>{'use strict';
const $=id=>document.getElementById(id);
const currency = new Intl.NumberFormat('en-PH', {style:'currency', currency:'PHP', maximumFractionDigits:2});
const money = n => currency.format(Number(n)||0);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const budgetGroup=category=>{if(window.bwBudgetGroup)return window.bwBudgetGroup(category);const c=String(category||'');if(['Needs','Food & Dining','Transportation','Bills','Health','Education','Rent','Groceries','Utilities','Mobile Plan'].includes(c))return'Needs';if(['Wants','Shopping','Entertainment','Dining & Leisure','Travel','Others'].includes(c))return'Wants';if(c==='Savings'||/Fund$/.test(c)||c==='Investment')return'Savings';return'Other'};
const validDate=t=>{const d=new Date(String(t?.date||'')+'T12:00:00');return Number.isFinite(d.getTime())?d:null};
function normalize(rows){return (Array.isArray(rows)?rows:[]).map(t=>({...t,amount:Math.max(0,Number(t.amount)||0)})).filter(t=>['income','expense','savings'].includes(t.type));}
function summarize(rows){const out={income:0,expense:0,savings:0,balance:0,count:rows.length,needs:0,wants:0,otherExpense:0};for(const t of rows){if(t.type==='income')out.income+=t.amount;else if(t.type==='savings')out.savings+=t.amount;else{out.expense+=t.amount;const g=budgetGroup(t.category);if(g==='Needs')out.needs+=t.amount;else if(g==='Wants')out.wants+=t.amount;else out.otherExpense+=t.amount}}out.balance=out.income-out.expense-out.savings;out.savingsRate=out.income?out.savings/out.income*100:0;return out}
function setText(id,value){const n=$(id);if(n)n.textContent=value}
const metricFrames = new WeakMap();
window.bwAnimateMetric = (node, target, format = money) => {
  if (!node) return;
  const visible = Boolean(node.getClientRects().length);
  const previous = metricFrames.get(node);
  if (previous?.target === target && previous.format === format && previous.visible === visible) return;
  if (previous) cancelAnimationFrame(previous.frame);
  const state = {target, format, visible};
  metricFrames.set(node, state);
  if (!target || matchMedia('(prefers-reduced-motion: reduce)').matches || !visible) {
    node.textContent = format(target);
    return;
  }
  node.textContent = format(0);
  let start;
  const tick = now => {
    start ??= now;
    const progress = Math.min((now - start) / 950, 1);
    node.textContent = format(target * (1 - (1 - progress) ** 3));
    if (progress < 1) state.frame = requestAnimationFrame(tick);
  };
  state.frame = requestAnimationFrame(tick);
};
const chartMarkup = new WeakMap();
window.bwSetChartMarkup = (node, markup) => {
  if (chartMarkup.get(node) === markup) return false;
  chartMarkup.set(node, markup);
  node.innerHTML = markup;
  return true;
};

const ringStates = new WeakMap();
window.bwAnimateRing = (node, segments, track, property) => {
  if (!node) return;
  const key = JSON.stringify([segments, track, property]);
  const previous = ringStates.get(node);
  if (previous?.key === key) return;
  if (previous) cancelAnimationFrame(previous.frame);
  const state = {key, coverage:previous?.coverage ?? 0};
  ringStates.set(node, state);
  const paint = coverage => {
    state.coverage = coverage;
    if (property) {
      node.style.setProperty(property, String(coverage));
      return;
    }
    let offset = 0;
    const stops = segments.map(([color, size]) => {
      const end = Math.min(100, offset + size * coverage / 100);
      const stop = `${color} ${offset}% ${end}%`;
      offset = end;
      return stop;
    });
    stops.push(`${track} ${offset}% 100%`);
    node.style.background = `conic-gradient(${stops.join(',')})`;
  };
  const target = property ? segments : segments.length ? 100 : 0;
  const from = property ? state.coverage : 0;
  if (!target || !node.getClientRects().length || reducedMotion.matches) {
    paint(target);
    return;
  }
  paint(from);
  let start;
  const tick = now => {
    start ??= now;
    const progress = Math.min(1,(now-start)/950);
    paint(from+(target-from)*(1-(1-progress)**3));
    if(progress<1) state.frame=requestAnimationFrame(tick);
  };
  state.frame=requestAnimationFrame(tick);
};

window.bwAnimateBars = (root, selector, vertical = true) => {
  if (!root?.getClientRects().length || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  for (const bar of root.querySelectorAll(selector)) {
    bar.animate(
      [{transform:vertical ? 'scaleY(0)' : 'scaleX(0)', transformOrigin:'left bottom'},
       {transform:vertical ? 'scaleY(1)' : 'scaleX(1)', transformOrigin:'left bottom'}],
      {duration:950, easing:'cubic-bezier(.22, 1, .36, 1)'}
    );
  }
};
function monthSeries(rows,year){const now=new Date(),limit=year===now.getFullYear()?now.getMonth():11,labels=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];return Array.from({length:limit+1},(_,m)=>{const part=rows.filter(t=>{const d=validDate(t);return d&&d.getFullYear()===year&&d.getMonth()===m});return{label:labels[m],...summarize(part)}})}
const dashboardTotals = {
  incomeTotal: 'income',
  expenseTotal: 'expense',
  savingsTotal: 'savings',
  remainingTotal: 'balance'
};
const dashboard = $('page-dashboard');
const dashboardView = $('dashboardView');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let latestTotals;
let animatedTotals;
let animationFrame;
let wasVisible = false;

function syncDashboardTotals() {
  const visible = dashboard && dashboardView &&
    !dashboard.classList.contains('hidden') && !dashboardView.classList.contains('hidden');
  if (!visible) {
    cancelAnimationFrame(animationFrame);
    wasVisible = false;
    animatedTotals = undefined;
    return;
  }
  if (!latestTotals) return;
  if (wasVisible && dashboardTotalsMatch(animatedTotals, latestTotals)) return;

  wasVisible = true;
  const targets = latestTotals;
  animatedTotals = targets;
  cancelAnimationFrame(animationFrame);

  const fields = Object.entries(dashboardTotals).map(([id, key]) => [$(id), targets[key]])
    .filter(([node]) => node);
  const paint = progress => {
    for (const [node, value] of fields) {
      const amount = Math.round(value * progress * 100) / 100;
      node.textContent = money(amount || 0);
    }
  };
  if (reducedMotion.matches || fields.every(([, value]) => value === 0)) {
    paint(1);
    return;
  }

  paint(0);
  let start;
  function tick(now) {
    start ??= now;
    const progress = Math.min((now - start) / 950, 1);
    paint(1 - (1 - progress) ** 3);
    if (progress < 1) animationFrame = requestAnimationFrame(tick);
  }
  animationFrame = requestAnimationFrame(tick);
}

function dashboardTotalsMatch(previous, next) {
  return previous && Object.values(dashboardTotals).every(key => previous[key] === next[key]);
}

if (dashboard && dashboardView) {
  const visibility = new MutationObserver(syncDashboardTotals);
  for (const node of [dashboard, dashboardView]) {
    visibility.observe(node, {attributes:true, attributeFilter:['class']});
  }
}
const formatCount = value => String(Math.round(value));
function renderTransactionMetrics(summary) {
  window.bwAnimateMetric($('txIncome'),summary.income);
  window.bwAnimateMetric($('txExpense'),summary.expense);
  window.bwAnimateMetric($('txNet'),summary.balance);
  window.bwAnimateMetric($('txCount'),summary.count,formatCount);
}
dashboardView?.addEventListener('budgetingwise:page-change', () => {
  if (latestTotals) renderTransactionMetrics(latestTotals);
});
function renderDashboardComparisons(rows){const now=new Date(),start=new Date(now.getFullYear(),now.getMonth(),1),prev=new Date(now.getFullYear(),now.getMonth()-1,1),end=new Date(now.getFullYear(),now.getMonth()+1,1);const dated=rows.map(t=>({t,d:validDate(t)})).filter(x=>x.d);const prior=dated.filter(x=>x.d>=prev&&x.d<start).map(x=>x.t),current=dated.filter(x=>x.d>=start&&x.d<end&&x.d<=now).map(x=>x.t);const a=summarize(prior),b=summarize(current);a.balance=summarize(dated.filter(x=>x.d<start).map(x=>x.t)).balance;b.balance=summarize(dated.filter(x=>x.d<=now).map(x=>x.t)).balance;for(const [id,key] of Object.entries(dashboardTotals)){const card=$(id)?.closest('.bw-summary');if(!card)continue;let badge=card.querySelector('.bw-kpi-comparison');if(!badge){badge=document.createElement('span');badge.className='bw-kpi-comparison';card.appendChild(badge)}const base=a[key],value=b[key],available=prior.length>0&&base!==0&&current.length>0;const change=available?(value-base)/Math.abs(base)*100:0;badge.dataset.tone=!available||change===0?'neutral':(key==='expense'?change<0:change>0)?'positive':'negative';badge.textContent=available?(change>0?'↑ ':change<0?'↓ ':'→ ')+Math.abs(change).toFixed(1)+'%':'—';badge.title=available?'Current month to date vs previous full month: '+money(value)+' vs '+money(base):'No comparable nonzero previous-month baseline or current-month activity';const note=card.querySelector('em');if(note)note.textContent=available?'vs. previous month': 'No comparable month data';}}
function renderSummary(rows){renderDashboardComparisons(rows);const s=summarize(rows);latestTotals=s;syncDashboardTotals();renderTransactionMetrics(s);setText('analyticsIncome',money(s.income));setText('analyticsExpense',money(s.expense));setText('analyticsSavingsRate',`${Math.round(s.savingsRate)}%`);const max=Math.max(s.needs,s.wants,s.savings,1);if($('needsBar'))$('needsBar').style.width=`${s.needs/max*100}%`;if($('wantsBar'))$('wantsBar').style.width=`${s.wants/max*100}%`;if($('savingsBar'))$('savingsBar').style.width=`${s.savings/max*100}%`;return s}
function renderCategories(rows){const target=$('analyticsCategories');if(!target)return;const map=new Map();for(const t of rows){if(t.type!=='expense')continue;const key=String(t.category||'Others').trim()||'Others';map.set(key,(map.get(key)||0)+t.amount)}const entries=[...map].sort((a,b)=>b[1]-a[1]);const total=entries.reduce((n,x)=>n+x[1],0);target.innerHTML=entries.length?`<div class="bw-authority-categories">${entries.map(([name,value])=>`<div class="bw-authority-cat"><div><strong>${esc(name)}</strong><small>${total?Math.round(value/total*100):0}% of expenses</small></div><span>${money(value)}</span><i><b style="width:${total?value/total*100:0}%"></b></i></div>`).join('')}</div>`:'<p class="muted">No expense data yet.</p>'}
function renderAnalyticsChart(rows){const target=$('analyticsChart');if(!target)return;const now=new Date(),year=now.getFullYear(),months=monthSeries(rows,year),max=Math.max(1,...months.flatMap(m=>[m.income,m.expense]));target.innerHTML=`<div class="bw-authority-month-chart" role="img" aria-label="Monthly income and expenses for ${year}">${months.map(m=>`<div class="bw-authority-month" title="${m.label} ${year}: Income ${money(m.income)}, Expenses ${money(m.expense)}"><div class="bw-authority-bars"><i class="income" style="height:${m.income?Math.max(6,m.income/max*100):1}%"></i><i class="expense" style="height:${m.expense?Math.max(6,m.expense/max*100):1}%"></i></div><small>${m.label}</small></div>`).join('')}</div>`}
function renderInsights(summary){const scoreBase=summary.income?55+Math.min(25,summary.savingsRate*.7)+(summary.balance>=0?12:-12)-(summary.expense>summary.income?10:0):null;const score=scoreBase===null?null:Math.max(0,Math.min(100,Math.round(scoreBase)));if($('bwHealthScore'))setText('bwHealthScore',score===null?'—':String(score));if($('bwHealthLabel'))setText('bwHealthLabel',score===null?'Add income to calculate':score>=80?'Strong financial position':score>=65?'Healthy with room to grow':'Needs attention');if($('bwHealthDetail'))setText('bwHealthDetail','Calculated from the same income, expense, savings and balance data shown across this workspace.');if($('bwForecastValue'))setText('bwForecastValue',money(summary.balance));if($('bwForecastDetail'))setText('bwForecastDetail','Current available balance after recorded expenses and savings.');if($('bwInsightSavings'))setText('bwInsightSavings',summary.income?`Savings rate is ${Math.round(summary.savingsRate)}% (${money(summary.savings)} saved from ${money(summary.income)} income).`:'Add income and savings to calculate your savings rate.');if($('bwInsightText'))setText('bwInsightText',`Recorded cash flow: ${money(summary.income)} income − ${money(summary.expense)} expenses − ${money(summary.savings)} savings = ${money(summary.balance)} available balance.`)}
function render(rows,goals){const clean=normalize(rows),summary=renderSummary(clean);renderCategories(clean);renderAnalyticsChart(clean);renderInsights(summary);window.dispatchEvent(new CustomEvent('budgetingwise:financial-data-rendered',{detail:{summary,transactions:clean,goals:Array.isArray(goals)?goals:[]}}));return summary}
window.renderFinancialDataAuthority=render;
const previous=window.renderReferenceDashboard;
window.renderReferenceDashboard=function(rows,goals){if(typeof previous==='function')previous(rows,goals);return render(rows,goals)};
const style=document.createElement('style');style.textContent=`
#dashboardView #page-dashboard .bw-summary .bw-kpi-comparison{position:absolute;top:12px;right:12px;display:inline-flex;align-items:center;padding:4px 8px;border-radius:999px;font-size:11px;font-weight:750;line-height:1.2;white-space:nowrap;background:#ffffff20;color:#e2e8f0;z-index:2}#dashboardView #page-dashboard .bw-kpi-comparison[data-tone=positive]{background:#08764f;color:#e1fff0}#dashboardView #page-dashboard .bw-kpi-comparison[data-tone=negative]{background:#a71f53;color:#fff0f5}

#dashboardView .bw-authority-month-chart{display:grid;grid-template-columns:repeat(var(--months,12),minmax(34px,1fr));gap:10px;min-height:220px;align-items:end;padding:16px 8px 4px;border-bottom:1px solid var(--bw-ui-border);background:linear-gradient(to bottom,color-mix(in srgb,var(--bw-ui-border) 22%,transparent) 1px,transparent 1px);background-size:100% 25%}
#dashboardView .bw-authority-month{height:190px;display:grid;grid-template-rows:1fr 18px;gap:6px}.bw-authority-bars{display:flex;justify-content:center;align-items:end;gap:5px;height:100%}.bw-authority-bars i{width:min(14px,42%);border-radius:7px 7px 2px 2px;min-height:2px}.bw-authority-bars .income{background:#25a878}.bw-authority-bars .expense{background:#e6657f}.bw-authority-month small{text-align:center;font-size:8px;color:var(--bw-ui-muted)!important}
#dashboardView .bw-authority-categories{display:grid;gap:9px}.bw-authority-cat{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:3px 12px;align-items:center}.bw-authority-cat>div{min-width:0}.bw-authority-cat strong{display:block;font-size:9px!important}.bw-authority-cat small{font-size:7px;color:var(--bw-ui-muted)!important}.bw-authority-cat>span{font-size:9px;font-weight:800;color:var(--bw-ui-text)}.bw-authority-cat>i{grid-column:1/-1;height:5px;border-radius:999px;background:var(--bw-ui-soft);overflow:hidden}.bw-authority-cat>i b{display:block;height:100%;border-radius:inherit;background:var(--bw-ui-accent)}
@media(max-width:900px){#dashboardView #analyticsChart{overflow-x:auto}.bw-authority-month-chart{min-width:580px}.bw-authority-categories{min-width:0}}
`;document.head.appendChild(style);
})();
