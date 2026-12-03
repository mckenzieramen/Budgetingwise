/* Budgetingwise Financial Plan reset — keep the navigation destination, leave page content blank. */
import './customer-reference-ui-v2.js?v=preserve-page-mounts-v21';
(()=>{'use strict';
const root=document.getElementById('dashboardView');
const content=root?.querySelector('.premium-content');
const nav=root?.querySelector('.sidebar-nav');
if(!root||!content||!nav)return;
let page=document.getElementById('page-plan');
if(!page){page=document.createElement('div');page.id='page-plan';page.className='page hidden';content.appendChild(page);}
let button=nav.querySelector('[data-page="plan"]');
if(!button){
  button=document.createElement('button');
  button.className='nav-btn';
  button.type='button';
  button.dataset.page='plan';
  button.innerHTML='<span>◫</span> Financial Plan';
  const goals=nav.querySelector('[data-page="savings"]');
  goals?nav.insertBefore(button,goals):nav.appendChild(button);
}

const style=document.createElement('style');style.textContent=`
#page-plan .bp{color:#f5f3ff;background:#100e21;padding:18px;border-radius:14px;font:14px Inter,system-ui,sans-serif}
#page-plan .bp *{box-sizing:border-box} #page-plan .bp h2,#page-plan .bp h3{color:#f5f3ff;margin:0 0 8px} #page-plan .bp p{color:#b8b3cc;margin:4px 0 12px}
#page-plan .bp-grid{display:grid;grid-template-columns:minmax(0,7fr) minmax(240px,3fr);gap:14px}
#page-plan .bp-card{background:#19162f!important;border:1px solid #3d345a;border-radius:14px;padding:14px;margin-bottom:12px;color:#f5f3ff}
#page-plan .bp input,#page-plan .bp select,#page-plan .bp button{background:#25203d!important;color:#f5f3ff!important;border:1px solid #51436e;border-radius:7px;padding:8px;min-width:0;font:inherit}
#page-plan .bp button{cursor:pointer}#page-plan .bp button.active,#page-plan .bp button.primary{background:#9747ff!important}
#page-plan .bp-row{display:flex;align-items:center;gap:10px;flex-wrap:wrap}#page-plan .bp-row>*{flex:1;min-width:0}
#page-plan .bp-steps{display:flex;justify-content:space-around;gap:8px;color:#d8c6ff;padding:10px;border:1px solid #3d345a;border-radius:24px;margin:12px 0}
#page-plan .bp-bar{display:flex;height:12px;border-radius:12px;overflow:hidden;margin-top:12px;background:#302746}
#page-plan .bp table{width:100%;border-collapse:collapse;color:#f5f3ff;font-size:12px}#page-plan .bp td,#page-plan .bp th{padding:7px 4px;border-bottom:1px solid #302746;text-align:left;color:inherit;background:transparent!important}#page-plan .bp td input{width:95px}#page-plan .bp td select{width:100%;max-width:160px}#page-plan .bp-scroll{overflow-x:auto}#page-plan .bp-group{border:1px solid #3d345a;border-radius:10px;margin-top:10px;overflow:hidden}#page-plan .bp-group summary{padding:10px;background:#302746;cursor:pointer;font-weight:600}#page-plan .bp small{color:#b8b3cc}#page-plan .bp strong{color:inherit} @media(max-width:950px){#page-plan .bp-grid{grid-template-columns:1fr}} @media(max-width:600px){#page-plan .bp{padding:10px}#page-plan .bp-steps{flex-wrap:wrap}#page-plan .bp-row>*{flex-basis:40%}}
 
#page-plan .bp{padding:16px 20px;background:radial-gradient(ellipse at 30% 0%,#1c1535,#100e21 65%);border-radius:0;font-size:13px}
#page-plan .bp h2{font-size:30px;letter-spacing:-.7px;margin-bottom:2px}
#page-plan .bp h3{font-size:16px;font-weight:650;letter-spacing:-.25px}
#page-plan .bp-grid{grid-template-columns:minmax(0,72fr) minmax(240px,28fr);gap:12px}
#page-plan .bp-card{background:linear-gradient(145deg,#211a39,#19162f)!important;padding:12px 16px;margin-bottom:10px;box-shadow:inset 0 1px 0 #ffffff08}
#page-plan .bp-grid>div>.bp-row{display:grid;grid-template-columns:38fr 62fr;gap:12px;align-items:stretch}
#page-plan .bp-grid>div>.bp-row>.bp-card{min-width:0}
#page-plan .bp-steps{background:linear-gradient(90deg,#241b3c,#19162f);font-weight:550;max-width:960px;margin:10px auto 14px}
#page-plan .bp button.primary,#page-plan .bp button.active{background:linear-gradient(110deg,#b56aff,#8734ed)!important;box-shadow:0 2px 8px #8b38ec33}
#page-plan .bp-group summary{background:linear-gradient(90deg,#3c285e,#28213f);padding:9px 12px}
#page-plan .bp td,#page-plan .bp th{padding:4px 7px;font-size:12px}
#page-plan .bp td input,#page-plan .bp td select,#page-plan .bp td button{padding:4px 6px;font-size:12px}
#page-plan .bp aside>.bp-card:first-child{border-color:#3dd6a0;background:linear-gradient(110deg,#15352f,#19162f)!important}
#page-plan .bp aside>.bp-card:last-child{background:linear-gradient(120deg,#39235f,#241a3d)!important;border-color:#8155b4}
#page-plan .bp aside p{line-height:1.45}
#page-plan .bp-bar{height:16px}
@media(max-width:1050px){#page-plan .bp-grid{grid-template-columns:1fr}}
@media(max-width:650px){#page-plan .bp-grid>div>.bp-row{grid-template-columns:1fr}#page-plan .bp{padding:10px}}

#dashboardView #page-plan{width:100%!important;max-width:none!important;margin:0!important;padding:0!important}
#dashboardView #page-plan:has(>.bp)>:not(.bp){display:none!important}
#dashboardView #page-plan>.bp{width:100%!important;max-width:none!important;margin:0!important;padding:16px!important;min-height:calc(100vh - 85px)}
#dashboardView #page-plan .bp h2,#dashboardView #page-plan .bp h3{color:#f5f3ff!important}
#dashboardView #page-plan .bp small,#dashboardView #page-plan .bp p,#dashboardView #page-plan .bp label{color:#c7bfdc!important}
#dashboardView #page-plan .bp input,#dashboardView #page-plan .bp select{background:#25203d!important;color:#f5f3ff!important;border:1px solid #51436e!important;box-shadow:none!important;color-scheme:dark}
#dashboardView #page-plan .bp-grid{grid-template-columns:minmax(0,72fr) minmax(220px,28fr)}
#dashboardView #page-plan .bp> .bp-row>div:last-child{flex:0 1 220px}
#dashboardView #page-plan .bp> .bp-row input{width:100%}
@media(max-width:1000px){#dashboardView #page-plan .bp-grid{grid-template-columns:1fr}}
#dashboardView #page-plan .bp-grid>div>.bp-row>.bp-card:first-child input[data-field="salary"]{background:transparent!important;border:0!important;padding:2px!important;font-size:28px!important;font-weight:750}#dashboardView #page-plan .bp-grid>div>.bp-row>.bp-card:first-child select{width:auto!important;padding:4px 8px!important}#dashboardView #page-plan .bp-grid>div>.bp-row>.bp-card{padding:12px!important}#dashboardView #page-plan .bp-card h3{font-size:16px!important}#dashboardView #page-plan .bp-card .bp-row h3{color:inherit!important;font-size:20px!important}#dashboardView #page-plan .bp-group table{min-width:610px}#dashboardView #page-plan .bp-group summary{font-size:15px!important}#dashboardView #page-plan .bp-card button[data-add]{flex:0 0 auto!important}#dashboardView #page-plan .bp aside .bp-card{padding:15px!important}#dashboardView #page-plan .bp input,#dashboardView #page-plan .bp select{min-height:28px!important}#dashboardView #page-plan .bp-grid>div>.bp-row{grid-template-columns:minmax(0,38fr) minmax(0,62fr)}@media(max-width:650px){#dashboardView #page-plan .bp-grid>div>.bp-row{grid-template-columns:1fr}}#dashboardView #page-plan .bp h3{color:#f5f3ff!important}#dashboardView #page-plan .bp input,#dashboardView #page-plan .bp select{background:#25203d!important;color:#f5f3ff!important;-webkit-text-fill-color:#f5f3ff!important}#dashboardView #page-plan .bp small{color:#c9c1df!important}#dashboardView #page-plan .bp-card{padding:12px!important}#dashboardView #page-plan .bp-group td,#dashboardView #page-plan .bp-group th{display:table-cell!important;color:#eae5fa!important}#dashboardView #page-plan .bp-group table{display:table!important}#dashboardView #page-plan .bp-group tbody{display:table-row-group!important}#dashboardView #page-plan .bp-group tr{display:table-row!important}#dashboardView #page-plan .bp-symbol{display:inline-grid;place-items:center;width:38px;height:38px;border-radius:50%;background:#39265b;color:#c68aff;vertical-align:middle;margin-right:8px}#dashboardView #page-plan .bp-symbol svg{width:24px;height:24px;stroke:currentColor;fill:none;stroke-width:1.7}#dashboardView #page-plan .bp-group summary .bp-symbol{width:28px;height:28px}#dashboardView #page-plan .bp-group summary .bp-symbol svg{width:18px;height:18px}
#dashboardView #page-plan .bp{padding:12px!important;font-size:13px!important}
#dashboardView #page-plan .bp .bp-card{padding:10px 12px!important;margin-bottom:8px!important;min-height:0!important}
#dashboardView #page-plan .bp .bp-card h3{color:#f5f3ff!important;-webkit-text-fill-color:#f5f3ff!important;font-size:16px!important}
#dashboardView #page-plan .bp .bp-card small{color:#c9c1df!important;-webkit-text-fill-color:#c9c1df!important}
#dashboardView #page-plan .bp .bp-card input,#dashboardView #page-plan .bp .bp-card select,#dashboardView #page-plan .bp input[data-field="month"]{background:#25203d!important;background-color:#25203d!important;background-image:none!important;color:#f5f3ff!important;-webkit-text-fill-color:#f5f3ff!important;border:1px solid #51436e!important;box-shadow:none!important;height:26px!important;min-height:26px!important;padding:3px 7px!important;font-size:12px!important;color-scheme:dark!important}
#dashboardView #page-plan .bp .bp-card input[data-field="salary"]{font-size:25px!important;height:34px!important;background:transparent!important;border:0!important}
#dashboardView #page-plan .bp .bp-card .bp-row{gap:6px!important}
#dashboardView #page-plan .bp .bp-group{margin-top:6px!important}
#dashboardView #page-plan .bp .bp-group summary{padding:4px 8px!important;font-size:14px!important}
#dashboardView #page-plan .bp .bp-group td,#dashboardView #page-plan .bp .bp-group th{padding:2px 5px!important;line-height:1.2!important;font-size:12px!important}
#dashboardView #page-plan .bp .bp-group td input,#dashboardView #page-plan .bp .bp-group td select{height:23px!important;min-height:23px!important}
#dashboardView #page-plan .bp .bp-steps{padding:6px!important;margin:6px auto 9px!important}
#dashboardView #page-plan .bp .bp-card p{margin:4px 0!important}
#dashboardView #page-plan .bp .bp-bar{height:12px!important;margin-top:6px!important}
#dashboardView #page-plan .bp .bp-symbol{width:30px!important;height:30px!important}
`;document.head.append(style);
const mount=document.createElement('section');mount.className='bp';page.replaceChildren(mount);
const groups=['Needs','Wants','Savings'],colors=['#ba78f5','#49b9ee','#3dd6a0'];const money=n=>new Intl.NumberFormat('en-PH',{style:'currency',currency:'PHP'}).format(n||0);const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let scope=null,state;const fresh=()=>({salary:0,frequency:'Monthly',pct:[50,30,20],rows:['Rent','Groceries','Utilities','Transportation','Internet / Mobile','Dining Out','Shopping','Entertainment','Subscriptions','Emergency Fund','Travel Fund','Personal Savings'].map((name,i)=>({name,group:i<5?0:i<9?1:2,amount:0,account:''})),month:new Date().toISOString().slice(0,7)});const key=()=> 'bw-budget-v1:'+scope;function load(){try{state=scope?JSON.parse(localStorage.getItem(key()))||fresh():fresh();if(!state.rows.length&&!state.templatesInitialized){state.rows=fresh().rows;state.templatesInitialized=true;save()}}catch{state=fresh()}}function save(){if(scope)localStorage.setItem(key(),JSON.stringify(state))}load();
function accounts(){return window.bwBudgetAccounts?.()||[]}
const symbol=(d)=>'<span class="bp-symbol"><svg viewBox="0 0 24 24"><path d="'+d+'"/></svg></span>';const paths=['M3 11l9-8 9 8v10h-6v-7H9v7H3z','M5 8h14l2 13H3z M8 8V6a4 4 0 0 1 8 0v2','M4 10c0-4 5-7 10-5l3-2v5l4 2v6h-3l-2 5h-3v-3H9v3H6l-2-6H2v-4z'];function render(){const a=accounts(),total=state.rows.reduce((s,r)=>s+r.amount,0);mount.innerHTML='<div class="bp-row"><div><h2>Budgets</h2><p>Plan your income, allocate your budget, and stay on track.</p></div><div style="text-align:right"><input aria-label="Budget month" type="month" data-field="month" value="'+esc(state.month)+'"></div></div><div class="bp-steps">① Set Income　 →　 ② Allocate Budget　 →　 ③ Assign Accounts　 →　 ④ Track Spending</div><div class="bp-grid"><div><div class="bp-row"><div class="bp-card">'+symbol('M3 5h16v14H3z M19 10h3v5h-7v-5z')+'<small>Monthly Salary (Take-Home)</small><div><input aria-label="Monthly salary" type="number" min="0" data-field="salary" value="'+state.salary+'" style="width:100%;font-size:23px;font-weight:bold"></div><small>Pay frequency</small> <select data-field="frequency">'+['Monthly','Semi-monthly','Biweekly','Weekly'].map(x=>'<option '+(x===state.frequency?'selected':'')+'>'+x+'</option>').join('')+'</select></div><div class="bp-card"><h3>Allocation Method</h3><div class="bp-row">'+[[50,30,20],[40,30,30],[30,40,30]].map(p=>'<button data-preset="'+p.join(',')+'" class="'+(p.join()==state.pct.join()?'active':'')+'">'+p.join('/')+'</button>').join('')+'</div><div class="bp-row" style="margin-top:8px">'+groups.map((g,i)=>'<label><small>'+g+' %</small><input style="width:100%" type="number" min="0" max="100" data-pct="'+i+'" value="'+state.pct[i]+'"></label>').join('')+'</div></div></div><div class="bp-card"><div class="bp-row">'+groups.map((g,i)=>'<div style="color:'+colors[i]+'"><small>'+g+' · '+state.pct[i]+'%</small><h3 style="color:inherit">'+money(state.salary*state.pct[i]/100)+'</h3></div>').join('')+'<div><small>Total planned</small><h3>'+money(total)+'</h3></div></div><div class="bp-bar">'+state.pct.map((p,i)=>'<span style="width:'+p+'%;background:'+colors[i]+'"></span>').join('')+'</div><p>Unallocated salary: '+money(state.salary-total)+' · Percentages: '+state.pct.reduce((x,y)=>x+y,0)+'%</p></div><div class="bp-card"><div class="bp-row"><div style="flex:3"><h3>Budget Breakdown & Account Assignment</h3><small>Assign each category to an existing bank or wallet.</small></div><button class="primary" data-add>+ Add Category</button></div>'+groups.map((g,i)=>'<details open class="bp-group"><summary style="color:'+colors[i]+'">'+symbol(paths[i])+g+' · '+money(state.salary*state.pct[i]/100)+' ('+state.pct[i]+'%)</summary><div class="bp-scroll"><table><thead><tr><th>Category</th><th>Budgeted</th><th>Spent / Saved</th><th>Remaining</th><th>Assigned Account</th><th></th></tr></thead><tbody>'+state.rows.map((r,j)=>r.group===i?'<tr><td>'+esc(r.name)+'</td><td><input aria-label="Budget amount" type="number" min="0" data-amount="'+j+'" value="'+r.amount+'"></td><td>—</td><td>—</td><td><select data-account="'+j+'"><option value="">Unassigned</option>'+a.map(x=>'<option value="'+esc(x.id)+'" '+(String(x.id)===r.account?'selected':'')+'>'+esc(x.name)+'</option>').join('')+'</select></td><td><button data-delete="'+j+'" aria-label="Delete category">×</button></td></tr>':'').join('')+'</tbody></table></div></details>').join('')+'</div></div><aside><div class="bp-card"><h3>Account Assignment</h3><p>Link budget categories to your recorded accounts. No live bank connection.</p></div><div class="bp-card"><h3>Linked Accounts</h3>'+ (a.length?a.map(x=>'<p>'+esc(x.name)+' · '+money(x.balance)+'</p>').join(''):'<p>No accounts available.</p>')+'<a href="#/accounts" style="color:#ba78f5">Manage accounts</a></div><div class="bp-card"><h3>Budget Activity</h3><p>Actual spending synchronization is not enabled yet.</p></div><div class="bp-card"><h3>Smart Insight</h3><p>'+ (total>state.salary?'Your planned categories exceed your salary.':'You have '+money(state.salary-total)+' left to allocate.')+'</p></div></aside></div>'}
mount.addEventListener('change',e=>{const t=e.target,d=t.dataset;if(d.field)state[d.field]=d.field==='salary'?Math.max(0,Number(t.value)||0):t.value;else if(d.pct!==undefined)state.pct[+d.pct]=Math.min(100,Math.max(0,Number(t.value)||0));else if(d.amount!==undefined)state.rows[+d.amount].amount=Math.max(0,Number(t.value)||0);else if(d.account!==undefined)state.rows[+d.account].account=t.value;else return;save();render()});
mount.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.preset)state.pct=d.preset.split(',').map(Number);else if(d.delete!==undefined)state.rows.splice(+d.delete,1);else if(d.add!==undefined){const name=prompt('Category name');if(!name)return;const group=Number(prompt('1 = Needs, 2 = Wants, 3 = Savings','1'))-1;if(![0,1,2].includes(group))return;state.rows.push({name,group,amount:0,account:''})}else return;save();render()});
window.bwBudgetScope=id=>{scope=id?String(id):null;load();render()};window.addEventListener('bw-budget-accounts',render);render();
})();
