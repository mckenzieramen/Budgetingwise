/* Five-item mobile navigation. Existing desktop sidebar and page handlers remain the source of truth. */
(()=>{
 const root=document.getElementById('dashboardView');
 if(!root||root.dataset.bwMobileUxReady==='1')return;
 root.dataset.bwMobileUxReady='1';
 const icon=(name)=>({
 home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
 transactions:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 budget:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',
 bills:'<rect x="4" y="4" width="16" height="17" rx="2"/><path d="M8 2v4m8-4v4M4 9h16M8 13h3m-3 4h7"/>',
 menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
 profile:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'
 })[name]||'';
 const svg=(name)=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icon(name)+'</svg>';
 const button=(id,label,name,cls='')=>'<button type="button" id="'+id+'" class="'+cls+'" aria-label="'+label+'">'+svg(name)+(name==='plus'?'<span class="bw-add-icon">'+svg('plus')+'</span>':'')+(name==='plus'?'': '<span>'+label+'</span>')+'</button>';
 function mount(){
  if(!root.isConnected||root.querySelector('#bwMobileDock'))return;
  const main=root.querySelector('.premium-main');
  if(!main)return;
  const header=document.createElement('header');header.id='bwMobileHeader';
  header.innerHTML='<button type="button" id="bwMobileMore" aria-label="Open menu">'+svg('menu')+'</button><span class="bw-mobile-brand">BUDGETINGWISE</span><button type="button" id="bwMobileProfile" aria-label="Open profile and settings">'+svg('profile')+'</button>';
  main.insertBefore(header,main.firstChild);
  const dock=document.createElement('nav');dock.id='bwMobileDock';dock.setAttribute('aria-label','Mobile navigation');
  dock.innerHTML=button('bwDockHome','Home','home')+button('bwDockTransactions','Transactions','transactions')+button('bwDockAdd','Add transaction','plus','bw-dock-add')+button('bwDockBudget','Budget','budget')+button('bwDockBills','Bills','bills');
  root.appendChild(dock);
  header.querySelector('#bwMobileMore').addEventListener('click',()=>root.querySelector('.mobile-nav-toggle')?.click());
  header.querySelector('#bwMobileProfile').addEventListener('click',()=>{const profile=root.querySelector('.topbar-profile,.sidebar-profile');if(profile)profile.click();else root.querySelector('.sidebar-nav [data-page="settings"]')?.click()});
  dock.querySelector('#bwDockHome').addEventListener('click',()=>root.querySelector('.sidebar-nav [data-page="dashboard"]')?.click());
  dock.querySelector('#bwDockTransactions').addEventListener('click',()=>root.querySelector('.sidebar-nav [data-page="transactions"]')?.click());
  dock.querySelector('#bwDockAdd').addEventListener('click',()=>{const add=root.querySelector('#addExpenseBtn2,#addExpenseBtn');if(add)add.click();else root.querySelector('.sidebar-nav [data-page="transactions"]')?.click()});
  dock.querySelector('#bwDockBudget').addEventListener('click',()=>root.querySelector('.sidebar-nav [data-page="plan"]')?.click());
  dock.querySelector('#bwDockBills').addEventListener('click',()=>{root.querySelector('.sidebar-nav [data-page="dashboard"]')?.click();requestAnimationFrame(()=>{const bills=root.querySelector('#bwDashUpcomingBills,.bw-bills,[data-widget="bills"]');if(bills)bills.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'center'})})});
  const update=()=>{const page=root.dataset.activeRoute||'dashboard';dock.querySelectorAll('button').forEach(b=>b.removeAttribute('aria-current'));const active=page==='dashboard'?'bwDockHome':page==='transactions'?'bwDockTransactions':page==='plan'?'bwDockBudget':null;if(active)dock.querySelector('#'+active)?.setAttribute('aria-current','page')};
  root.addEventListener('budgetingwise:page-change',update);update();
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
 new MutationObserver(()=>{if(!root.querySelector('#bwMobileDock'))mount()}).observe(root,{childList:true,subtree:true});
})();
