(()=>{'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=value=>String(value).replace(/[&<>]/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[char]));
function icon(path){return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`}
function formatDisplayDate(value){
 const raw=String(value||'').trim();
 const match=raw.match(/^(\d{4})-(\d{2})-(\d{2})$/);
 if(match){
  const [,year,month,day]=match;
  const names=['Jan.','Feb.','Mar.','Apr.','May','Jun.','Jul.','Aug.','Sep.','Oct.','Nov.','Dec.'];
  return names[Number(month)-1]+' '+day+', '+year;
 }
 const parsed=new Date(raw);
 if(Number.isNaN(parsed.getTime()))return raw;
 return new Intl.DateTimeFormat('en-US',{month:'short',day:'2-digit',year:'numeric'}).format(parsed);
}
const I={grid:'M4 4h6v6H4V4Zm10 0h6v6h-6V4ZM4 14h6v6H4v-6Zm10 0h6v6h-6v-6Z',income:'M12 21V5m0 0-5 5m5-5 5 5',expense:'M12 3v16m0 0-5-5m5 5 5-5',net:'M5 7h14M7 4 4 7l3 3m10 4H5m12-3 3 3-3 3',calendar:'M5 4v3m14-3v3M4 9h16M5 6h14a1 1 0 0 1 1 1v13H4V7a1 1 0 0 1 1-1Z',search:'m21 21-4.3-4.3M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z',download:'M12 3v12m0 0-4-4m4 4 4-4M5 19h14',plus:'M12 5v14M5 12h14'};
function upgrade(){const p=$('#page-transactions');if(!p||p.dataset.refV2)return;p.dataset.refV2='1';
 bind();sync();try{enhanceModal()}catch(error){console.warn('Transaction modal enhancement skipped',error)}}
let pageIndex=0;function bind(){
 for(const id of ['txFrom','txTo','txSort'])$('#'+id)?.addEventListener('change',()=>{pageIndex=0;filterRows()});
 $('#txPrev')?.addEventListener('click',()=>{pageIndex--;filterRows()});
 $('#txNext')?.addEventListener('click',()=>{pageIndex++;filterRows()});
 $('#txPaginationPages')?.addEventListener('click',e=>{const b=e.target.closest('[data-page-index]');if(!b)return;pageIndex=Number(b.dataset.pageIndex)||0;filterRows()});
 const p=$('#page-transactions');
 p?.addEventListener('click',e=>{const t=e.target.closest('[data-tx-tab]');if(t){$$('#page-transactions .tx-tab').forEach(x=>x.classList.toggle('active',x===t));pageIndex=0;filterRows()}});
 $('#txSearch')?.addEventListener('input',()=>{pageIndex=0;filterRows()});
 $('#txCategoryFilter')?.addEventListener('change',()=>{pageIndex=0;filterRows()});
 $('#txExport')?.addEventListener('click',exportCsv);
}
function sync(){decorateTable();const list=$('#transactionList');if(!list)return;const observer=new MutationObserver(()=>{if([...list.querySelectorAll('tbody tr,thead tr')].some(r=>r.children.length===6))window.bwRefreshTransactionTable();});observer.observe(list,{childList:true,subtree:true});}
window.bwRefreshTransactionTable=()=>{upgrade();decorateTable();document.getElementById('page-transactions')?.classList.add('bw-data-loaded');};
function decorateTable(){
 const list=$('#transactionList'),table=list?.querySelector('table');
 if(!table){syncCategoryFilter([]);filterRows();return}
 list.dataset.busy='1';
 table.classList.add('tx-reference-table');
 table.setAttribute('aria-label','Recent transactions');
 const head=table.querySelector('thead tr');
 if(head&&head.children.length!==7){
   head.innerHTML='<th scope="col" class="tx-date-head">Date <span aria-hidden="true">↕</span></th><th scope="col">Type</th><th scope="col">Category</th><th scope="col">Description</th><th scope="col" class="tx-amount-head">Amount</th><th scope="col">Account</th><th scope="col" class="tx-actions-head">Actions</th>';
   head.dataset.done='1';
 }
 [...table.querySelectorAll('tbody tr')].forEach(row=>{
   if(row.dataset.done&&row.children.length===7)return;
   const c=[...row.children];
   if(c.length<6)return;
   const dateRaw=c[0].textContent.trim();
   const date=formatDisplayDate(dateRaw);
   const typeRaw=c[1].textContent.trim().toLowerCase();
   const type=typeRaw==='savings'?'transfer':typeRaw;
   const cat=c[2].textContent.trim();
   const desc=c[3].textContent.trim();
   const amount=c[4].textContent.trim();
   const actionCell=c[5];
   const hasRecordActions=!!actionCell.querySelector('button[data-record-id]');
   const isTrialRow=/trial\\s*data/i.test(actionCell.textContent);
   const accountLabel=row.dataset.account||(isTrialRow?'Trial Account':'Main Account');
   const actions=hasRecordActions?actionCell.innerHTML:'<span class="tx-no-actions" aria-label="No row actions">—</span>';
   let categoryIcon=c[2].querySelector('.bw-tx-category-glyph')?.innerHTML||'';try{categoryIcon=window.bwReferenceCategoryIcon?.(cat,row.dataset.categoryIcon)||categoryIcon}catch{}
   row.dataset.type=type==='transfer'?'savings':type;
   row.dataset.date=dateRaw;
   row.dataset.amount=amount;
   row.dataset.cat=cat;
   row.innerHTML=`<td class="tx-date">${esc(date)}</td>
    <td class="tx-type-cell"><span class="tx-type ${type}">${type==='transfer'?'Transfer':type==='income'?'Income':'Expense'}</span></td>
    <td class="tx-category-cell"><span class="tx-cat"><i class="bw-tx-category-icon">${categoryIcon}</i><span>${esc(cat)}</span></span></td>
    <td class="tx-description-cell"><div class="tx-desc"><strong>${esc(desc)}</strong><small>${type==='transfer'?'Transfer to savings':'Transaction activity'}</small></div></td>
    <td class="tx-amount ${type}">${type==='income'?'+':'−'}${esc(amount.replace(/^[-+−]/,''))}</td>
    <td class="tx-account">${accountLabel}</td>
    <td class="tx-actions">${actions}</td>`;
   row.querySelectorAll('.bw-record-edit,.bw-record-delete').forEach(button=>{const del=button.classList.contains('bw-record-delete');button.innerHTML=icon(del?'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7':'m14 5 5 5M4 20l4-1 12-12-4-4L4 15z');button.setAttribute('title',del?'Delete transaction':'Edit transaction');});
   row.dataset.done='1';
 });
 syncCategoryFilter([...table.querySelectorAll('tbody tr')]);
 list.dataset.busy='';
 filterRows();
}
function syncCategoryFilter(rows){const select=$('#txCategoryFilter');if(!select)return;const selected=select.value;const categories=[...new Set(rows.map(row=>row.dataset.cat).filter(Boolean))].sort((a,b)=>a.localeCompare(b));if(JSON.stringify([...select.options].map(o=>o.value))!==JSON.stringify(['all',...categories]))select.replaceChildren(new Option('All Categories','all'),...categories.map(name=>new Option(name,name)));select.value=categories.includes(selected)?selected:'all'}
const PAGE_SIZE=6;
function money(value){return new Intl.NumberFormat('en-PH',{style:'currency',currency:'PHP',minimumFractionDigits:2,maximumFractionDigits:2}).format(Number(value)||0)}
function amountValue(value){return Number(String(value||'').replace(/[^0-9.-]/g,''))||0}
function updateSummary(rows){
 const from=$('#txFrom')?.value||'',to=$('#txTo')?.value||'';
 const inRange=rows.filter(r=>(!from||r.dataset.date>=from)&&(!to||r.dataset.date<=to));
 let income=0,expense=0,transfer=0;
 inRange.forEach(r=>{const amount=Math.abs(amountValue(r.dataset.amount));if(r.dataset.type==='income')income+=amount;else if(r.dataset.type==='savings')transfer+=amount;else expense+=amount});
 const net=income-expense-transfer;
 if($('#txIncome'))$('#txIncome').textContent=money(income);
 if($('#txExpense'))$('#txExpense').textContent=money(expense);
 if($('#txCount'))$('#txCount').textContent=String(inRange.length);
 if($('#txNet'))$('#txNet').textContent=money(net);
 const stat=(kind)=>$('#page-transactions .tx-stat.'+kind);
 const setBadge=(kind,current,previous)=>{
  const card=stat(kind);if(!card)return;
  let badge=card.querySelector('.tx-period-change');
  if(!badge){badge=document.createElement('small');badge.className='tx-period-change';card.querySelector('div')?.append(badge)}
  if(previous===null){badge.textContent='— vs. last period';badge.className='tx-period-change neutral';return}
  if(previous===0&&current!==0){badge.textContent='No prior baseline';badge.className='tx-period-change neutral';return} const delta=previous===0?0:((current-previous)/Math.abs(previous))*100;
  const positive=kind==='expense'?delta<=0:delta>=0;
  badge.className='tx-period-change '+(positive?'positive':'negative');
  badge.textContent=(delta>=0?'▲ ':'▼ ')+Math.abs(delta).toFixed(1)+'% vs. last period';
 };
 let previous=null;
 if(from&&to){
  const a=new Date(from+'T00:00:00'),b=new Date(to+'T00:00:00');
  const duration=Math.max(1,Math.round((b-a)/86400000)+1);
  const prevStart=new Date(a);prevStart.setDate(prevStart.getDate()-duration);
  const prevEnd=new Date(a);prevEnd.setDate(prevEnd.getDate()-1);
  const iso=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
  const prevRows=rows.filter(r=>r.dataset.date>=iso(prevStart)&&r.dataset.date<=iso(prevEnd));
  previous={income:0,expense:0,transfer:0};
  prevRows.forEach(r=>{const amount=Math.abs(amountValue(r.dataset.amount));if(r.dataset.type==='income')previous.income+=amount;else if(r.dataset.type==='savings')previous.transfer+=amount;else previous.expense+=amount});
 }
 setBadge('income',income,previous?previous.income:null);
 setBadge('expense',expense,previous?previous.expense:null);
 setBadge('net',net,previous?previous.income-previous.expense-previous.transfer:null);
}
function renderPageButtons(pageCount){
 const nav=$('#txPaginationPages');if(!nav)return;
 if(pageCount<=1){nav.innerHTML='';return}
 let indexes=[];
 if(pageCount<=6)indexes=Array.from({length:pageCount},(_,i)=>i);
 else if(pageIndex<=2)indexes=[0,1,2,3,4,'ellipsis',pageCount-1];
 else if(pageIndex>=pageCount-3)indexes=[0,'ellipsis',pageCount-5,pageCount-4,pageCount-3,pageCount-2,pageCount-1];
 else indexes=[0,'ellipsis',pageIndex-1,pageIndex,pageIndex+1,'ellipsis',pageCount-1];
 nav.innerHTML=indexes.map(i=>i==='ellipsis'?'<span class="tx-page-ellipsis" aria-hidden="true">…</span>':`<button type="button" class="tx-page-number ${i===pageIndex?'active':''}" data-page-index="${i}" aria-current="${i===pageIndex?'page':'false'}">${i+1}</button>`).join('');
}
function updateDateRangeLabel(){
 const label=$('#txDateRangeLabel');if(!label)return;
 const fmt=value=>{if(!value)return'Any date';const d=new Date(value+'T00:00:00');return new Intl.DateTimeFormat('en-US',{month:'short',day:'numeric',year:'numeric'}).format(d)};
 label.textContent=fmt($('#txFrom')?.value)+' – '+fmt($('#txTo')?.value);
}
function filterRows(){
 updateDateRangeLabel();
 const active=$('#page-transactions .tx-tab.active')?.dataset.txTab||'all',q=($('#txSearch')?.value||'').trim().toLowerCase(),cat=$('#txCategoryFilter')?.value||'all',from=$('#txFrom')?.value||'',to=$('#txTo')?.value||'';
 const rows=Array.from(document.querySelectorAll('#transactionList tbody tr[data-done="1"]'));
 const matches=rows.filter(r=>(active==='all'||r.dataset.type===active)&&(!q||r.textContent.toLowerCase().includes(q))&&(cat==='all'||r.dataset.cat===cat)&&(!from||r.dataset.date>=from)&&(!to||r.dataset.date<=to));
 matches.sort((a,b)=>($('#txSort')?.value==='old'?1:-1)*String(a.dataset.date).localeCompare(String(b.dataset.date)));
 const pageCount=Math.ceil(matches.length/PAGE_SIZE);
 pageIndex=Math.max(0,Math.min(pageIndex,Math.max(0,pageCount-1)));
 const visible=new Set(matches.slice(pageIndex*PAGE_SIZE,(pageIndex+1)*PAGE_SIZE));
 const matched=new Set(matches);
 rows.forEach(r=>{r.hidden=!visible.has(r);r.dataset.match=matched.has(r)?'1':'0'});
 const body=rows[0]?.parentElement;
 if(body&&matches.some((r,i)=>body.children[i]!==r)){
  const list=$('#transactionList');list.dataset.busy='1';
  for(let i=0;i<matches.length;i++){if(body.children[i]!==matches[i])body.insertBefore(matches[i],body.children[i]||null)}
  queueMicrotask(()=>{list.dataset.busy=''});
 }
 if(body){body.querySelectorAll('.tx-empty-slot').forEach(r=>r.remove());for(let i=visible.size;i<PAGE_SIZE;i++){const r=document.createElement('tr');r.className='tx-empty-slot';r.setAttribute('aria-hidden','true');r.innerHTML='<td colspan="7">&nbsp;</td>';body.append(r);}}
 updateSummary(rows);
 if($('#txVisibleCount'))$('#txVisibleCount').textContent='('+matches.length+')';
 if($('#txPageLabel'))$('#txPageLabel').textContent=matches.length?'Showing '+(pageIndex*PAGE_SIZE+1)+'–'+Math.min(matches.length,pageIndex*PAGE_SIZE+PAGE_SIZE)+' of '+matches.length+' transactions':'Showing 0 transactions';
 if($('#txPrev'))$('#txPrev').disabled=pageIndex===0;
 if($('#txNext'))$('#txNext').disabled=pageCount===0||pageIndex>=pageCount-1;
 renderPageButtons(pageCount);
 $('#page-transactions')?.classList.add('bw-tx-ready');
}
function exportCsv(){const rows=$$('#transactionList tbody tr[data-match="1"]').map(r=>[...r.children].slice(0,6).map(c=>'"'+c.innerText.replace(/"/g,'""').replace(/\n/g,' ')+'"').join(','));const csv='Date,Type,Category,Description,Amount,Account\n'+rows.join('\n'),a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='budgetingwise-transactions.csv';a.click();URL.revokeObjectURL(a.href)}
function enhanceModal(){const m=$('#modal .bw-premium-transaction-modal'),f=$('#transactionForm');if(!m||!f||m.dataset.refV2)return;m.dataset.refV2='1';const title=$('#modalTitle');if(title)title.textContent='Add Transaction';const type=$('#txType');if(type){const lab=type.closest('label');lab?.classList.add('tx-type-field');lab?.insertAdjacentHTML('afterend',`<div class="tx-type-switch"><button type="button" data-v="income">↑ Income</button><button type="button" data-v="expense">↓ Expense</button><button type="button" data-v="savings">⇄ Transfer</button></div>`);lab.style.display='none';const syncType=()=>$$('.tx-type-switch button').forEach(button=>{const active=button.dataset.v===type.value;button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active))});type.addEventListener('change',syncType);syncType();m.addEventListener('click',e=>{const b=e.target.closest('.tx-type-switch button');if(!b)return;type.value=b.dataset.v;type.dispatchEvent(new Event('change',{bubbles:true}));})}}
window.bwConfirmDeleteTransaction=()=>new Promise(resolve=>{
 const d=document.createElement('dialog');d.className='bw-delete-confirm';d.innerHTML='<div class="bw-delete-symbol"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7"/></svg></div><h2>Delete transaction?</h2><p>This transaction will be permanently removed. This action cannot be undone.</p><form method="dialog"><button value="cancel" autofocus>Cancel</button><button value="delete" class="bw-delete-danger">Delete transaction</button></form>';document.body.append(d);d.addEventListener('close',()=>{const ok=d.returnValue==='delete';d.remove();resolve(ok)},{once:true});d.showModal();
});
function boot(){
 const from=$('#txFrom'),to=$('#txTo');
 const localISO=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
 const today=new Date(),firstOfPreviousMonth=new Date(today.getFullYear(),today.getMonth()-1,1);
 if(from&&!from.value)from.value=localISO(firstOfPreviousMonth);
 if(to&&!to.value)to.value=localISO(today);
 upgrade();
 if($('#transactionList table'))window.bwRefreshTransactionTable();

}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();})();