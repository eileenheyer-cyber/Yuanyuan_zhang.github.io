/* All rows are made up; tables, columns and checks are the real ones. */
const q=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)];
/* Mark the chosen button before the content changes. The marker is a new element each time, so the browser has to redraw it. */
function press(n,k){qa(`[data-${n}]`).forEach((b,i)=>{b.setAttribute('aria-pressed',i==k);b.classList.toggle('on',i==k);const m=b.querySelector('.mk');if(m)m.remove();if(i==k&&b.closest('.seg'))b.insertAdjacentHTML('beforeend','<i class="mk" aria-hidden="true"></i>')});redraw(q(`[data-${n}]`).closest('.seg,ol'))}
/* Some browsers keep showing the old button: draw the whole row again, just after the click and once more a moment later */
function redraw(e){const go=()=>requestAnimationFrame(()=>{e.style.opacity='.99';requestAnimationFrame(()=>requestAnimationFrame(()=>{e.style.opacity=''}))});go();clearTimeout(e.rd);e.rd=setTimeout(go,150)}
/* German page: tech-de.js is loaded first and holds the translations */
const tx=x=>typeof x=='string'?(window.DE||{})[x]||x:Array.isArray(x)?x.map(tx):x&&typeof x=='object'?Object.fromEntries(Object.entries(x).map(([k,v])=>[k,tx(v)])):x;
const V=tx([
{t:'raw.woocommerce_orders',h:'Exactly what the shop sent',p:'Amounts are still text and the email is written the way the customer typed it. If a figure looks wrong later, this is where you check it.',r:[['order_id','1042',''],['status',"'completed'",''],['customer_id','0','0 means guest'],['discount_total',"'2.44'",'text'],['shipping_total',"'0.00'",'text'],['total_tax',"'4.17'",'text'],['total',"'26.10'",'text, with VAT'],['billing_email',"' Anna@Example.com'",'space, capitals']]},
{t:'staging.woocommerce_orders',h:'Same order, clean types',p:'Text becomes numbers, empty values become NULL and emails get one spelling, so the same customer is not counted twice. Test orders are left out here.',r:[['order_id','1042',''],['status',"'completed'",''],['customer_id','NULL','*guest'],['discount_total','2.44','*number'],['shipping_total','0.00','*number'],['total_tax','4.17','*number'],['total','26.10','*number'],['billing_email',"'anna@example.com'",'*one spelling']]},
{t:'mart.fact_order_items',h:'Ready to answer questions',p:'The order line now has its cost and margin. The customer is only a number: no name, no email, no address.',r:[['order_id','1042',''],['order_date_key','20261204','→ dim_date'],['customer_key','118','→ dim_customer'],['product_key','501','→ dim_product'],['quantity','1',''],['net_revenue','21.93','*without VAT'],['cogs_net','16.00','*purchase price'],['gross_margin','5.93','*21.93 − 16.00']]},
{t:'Example calculation',h:'A decision, not a table',p:'€5.93 margin looks fine until the parcel and the payment fee are taken off. So this sale lost money, and the price needs to change.',r:[['Gross margin','€5.93','from the mart'],['Parcel','−€5.50',''],['Payment fee','−€0.82',''],['Left','−€0.39','!loss'],['Suggested price','€34','*instead of €29']]}]);
function step(k){press('s',k);const v=V[k];q('#et').innerHTML=`<p class="mono" style="margin:0 0 8px;color:var(--mut)">${v.t}</p><table>${v.r.map(([a,b,c])=>`<tr><td class="${k<3?'mono':''}">${a}</td><td class="${k<3?'mono':''} ${c[0]=='!'?'red':''}">${b}</td><td class="${c[0]=='*'?'ch':'m'}">${c.replace(/^[*!]/,'')}</td></tr>`).join('')}</table>`;q('#eh').textContent=v.h;q('#ep').textContent=v.p}
qa('[data-s]').forEach(b=>b.onclick=()=>step(+b.dataset.s));step(0);
const A=['run_woocommerce','run_ga4','run_gsc','run_dhl','run_costs','run_email','check_raw','load_mart','check_mart'];
const C=[['raw','empty_table','raw.woocommerce_orders',1284,1],['raw','row_count_drop','raw.woocommerce_orders',0,10],['raw','source_freshness','staging.ga4_daily_traffic',2,3],['mart','order_total','mart.fact_orders',0,.01],['mart','orphan_keys','mart.fact_order_items.product_key',0,0]];
function run(bad){press('r',+bad);q('#pp').innerHTML=A.map((n,i)=>`<span class="mono ${bad&&i==6?'e':bad&&i>6?'x':''}">${bad&&i==6?'✕ ':bad&&i>6?'':'✓ '}${n}</span>`).join('<i>→</i>');
q('#cr').innerHTML=(bad?C.slice(0,3):C).map(([s,n,o,v,t],i)=>{const e=bad&&i==1;if(bad&&i==0)v=745;if(e)v=41.98;return`<tr><td class="mono">${s}</td><td class="mono">${n}</td><td class="mono">${o}</td><td class="n mono">${v}</td><td class="n mono">${t}</td><td class="n"><span class="chip ${e?'':'k'}" ${e?'style="background:#FBE4DF;color:var(--red)"':''}>${e?tx('error'):'ok'}</span></td></tr>`}).join('');
q('#ce').textContent=tx(bad?'42% of the orders are missing, and the limit is 10%. The run stops before the finished tables are touched, so the dashboards keep the last good state.':'All shown checks passed. The finished tables were replaced in one transaction, then checked again.')}
qa('[data-r]').forEach(b=>b.onclick=()=>run(b.dataset.r=='1'));run(true);
/* Pictures of the real app with a made-up shop */
const SH=tx([['overview','Overview: sales grew until December, but December lost money.'],['products','Products: which ones carry the shop, with margin and refunds.'],['marketing','Marketing: from visit to order, and what the ads cost per order.'],['customers','Customers: numbers instead of names, and who came back.']]);
function shot(k){press('p',k);q('#si').src=`img/app-${SH[k][0]}.jpg`;q('#si').alt=SH[k][1];q('#sc').textContent=SH[k][1];q('#sf').href=`img/app-${SH[k][0]}.jpg`}
qa('[data-p]').forEach(b=>b.onclick=()=>shot(+b.dataset.p));shot(0);
/* Simulated: tool names and result format are the real ones, the shop and the answer are made up */
const TR=window.DE_TR||[
`<small>Question from the owner, with what is on the screen</small><pre>[Screen: Overview, 2026]

Why was so little left in December?</pre>`,
`<small>Simulated tool call. The model cannot write its own SQL.</small><pre>tool:  monthly_trend
input: {}</pre><br><small>Fixed Python code returns, shortened</small><pre>{"month": "2026-11", "net_sales": 5168.77,
 "gross_margin": 2291.27, "ads": 697.90,
 "contribution": 641.28}
{"month": "2026-12", "net_sales": 6464.34,
 "gross_margin": 2847.64, "ads": 1788.82,
 "contribution": -102.53}</pre>`,
`<small>The ads stand out, so it asks for both months</small><pre>tool:  marketing_summary
input: {"start_date": "2026-11-01",
        "end_date":   "2026-11-30"}
input: {"start_date": "2026-12-01",
        "end_date":   "2026-12-30"}</pre><br><small>Fixed Python code returns Google Ads for November and December</small><pre>{"cost": 697.90,  "orders": 26, "roas": 2.73}
{"cost": 1788.82, "orders": 27, "roas": 0.99}</pre>`,
`<small>Simulated answer, not written by a live model</small><div class="say"><p><b>December lost €103, mainly because of Google Ads.</b></p><p>Ad costs rose from €698 to €1,789, but orders from ads only from 26 to 27. Sales and gross margin were higher than in November.</p><p>Next step: check which campaign got the extra budget and lower it before January.</p></div>`];
function tr(k){press('t',k);q('#to').innerHTML=TR[k]}
qa('[data-t]').forEach(b=>b.onclick=()=>tr(+b.dataset.t));tr(3);
/* Animated picture of pl_daily_load: step names, order and table counts are the real ones, the speed is not */
(()=>{
const box=q('#pl');if(!box)return;
const I={parcel:'<path d="M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8"/>',cost:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6"/>',mail:'<path d="M3 6h18v12H3zM3 7l9 7 9-7"/>',check:'<path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM8.5 12l2.5 2.5 4.5-5"/>',table:'<path d="M3 5h18v14H3zM3 10h18M3 14.5h18M9 10v9"/>'};
const N=tx([
['Copy','woo','Shop orders','Orders, products, stock and refunds','run_woocommerce',2000],
['Copy','ga','Website visits','Who came, from where, and what the ads cost','run_ga4',1500],
['Copy','ga','Google searches','What people typed before they found the shop','run_gsc',1100],
['Copy','parcel','Parcels','What each delivery really cost','run_dhl',1000],
['Copy','cost','Running costs','Software, fees and other bills','run_costs',1000],
['Copy','mail','Newsletters','Opens, clicks and orders per campaign','run_email',1000],
['Check','check','Is the data complete?','If not, the run stops here','check_raw',1300],
['Build','table','Finished tables','Sales, costs and profit in one place','load_mart',1500],
['Check','check','Do the totals add up?','A last test on the finished tables','check_mart',1300]]);
const L=tx([['1','Collect sales and visits'],['2','Collect costs and newsletters'],['3','Check and build']]);
const tick='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12.5l4 4 8-9"/></svg>';
q('#pf').innerHTML=L.map((l,r)=>`${r?'<div class="pturn"><i></i><i></i></div>':''}<div class="prow"><p class="plab"><b>${l[0]}</b>${l[1]}</p><div class="pcs">${N.slice(r*3,r*3+3).map((n,k)=>`${k?'<span class="parr"></span>':''}<div class="pc"><div class="ph"><span>${n[0]}</span><i class="pt">${tick}</i></div><div class="pb">${I[n[1]]?`<svg class="pi" viewBox="0 0 24 24" aria-hidden="true">${I[n[1]]}</svg>`:`<img src="img/ic/${n[1]}.svg" alt="">`}<div><h3>${n[2]}</h3><p>${n[3]}</p><code>${n[4]}</code></div></div><u></u></div>`).join('')}</div></div>`).join('');
const cs=qa('.pc'),ln=[];cs.forEach((c,i)=>{if(i)ln.push(i%3?c.previousElementSibling:c.closest('.prow').previousElementSibling)});
let k=9,tm=0;const btn=q('#pgo'),st=q('#pst');
function draw(){cs.forEach((c,i)=>{c.classList.toggle('ok',i<k);c.classList.toggle('go',i==k);c.style.setProperty('--d',N[i][5]+'ms')});ln.forEach((l,i)=>l.classList.toggle('on',i+1<=k));
q('#pend').classList.toggle('on',k>8);st.textContent=k>8?tx('All 9 steps finished'):`${tx('Step')} ${k+1} ${tx('of 9:')} ${N[k][2]}`;btn.textContent=tx(k>8?'Play again':'Skip')}
function next(){if(k>8)return;tm=setTimeout(()=>{k++;draw();next()},N[k][5])}
btn.onclick=()=>{clearTimeout(tm);if(k>8){k=0;draw();next()}else{k=9;draw()}};
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){k=0;draw();new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();if(k==0)next()}},{rootMargin:'0px 0px -35% 0px'}).observe(box)}else draw();
})();
/* Table of contents: mark the section on screen */
(()=>{
const bar=q('.toc'),box=q('.toc>div'),as=qa('.toc a'),ss=as.map(a=>q(a.getAttribute('href')));let now=-1;
function mark(){let k=-1;ss.forEach((s,i)=>{if(s.getBoundingClientRect().top<bar.offsetHeight+120)k=i});
if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)k=as.length-1;if(k==now)return;now=k;
as.forEach((a,i)=>i==k?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));
if(k>=0)box.scrollLeft=as[k].offsetLeft-box.clientWidth/2+as[k].offsetWidth/2}
addEventListener('scroll',mark,{passive:true});addEventListener('resize',mark);mark();
})();
