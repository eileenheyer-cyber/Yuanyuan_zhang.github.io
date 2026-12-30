const $=i=>document.getElementById(i),E=(v,d=0)=>(v<0?'−':'')+'€'+Math.abs(v).toLocaleString('en-GB',{minimumFractionDigits:d,maximumFractionDigits:d});
/* All figures are made up. Same formula in the demo and in the calculator. */
const left=(p,c,s,d)=>{const paid=p*(1-d/100);return paid/1.19-c-s-(paid*.02+.3)};
const tabs=[...document.querySelectorAll('.tabs [role=tab]')];
function show(t){tabs.forEach(b=>{const on=b===t;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;$(b.getAttribute('aria-controls')).hidden=!on})}
tabs.forEach((b,i)=>{b.onclick=()=>show(b);b.onkeydown=e=>{const k={ArrowRight:1,ArrowLeft:-1}[e.key];if(k){const n=tabs[(i+k+tabs.length)%tabs.length];show(n);n.focus()}}});
document.querySelectorAll('[data-tab]').forEach(a=>a.addEventListener('click',()=>show($(a.dataset.tab))));
/* Profit */
const M='Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' '),SA=[2300,2600,2400,3200,3000,3600,3400,4300,4100,5100,6400,7800],PR=[250,300,240,380,320,420,350,480,430,560,250,-120];
const X=i=>26+i*51,Y=v=>172-v/8000*150,curve=a=>a.map((v,i)=>i?`C${X(i)-25},${Y(a[i-1])} ${X(i)-25},${Y(v)} ${X(i)},${Y(v)}`:`M${X(0)},${Y(v)}`).join(' ');
function month(k){$('chart').innerHTML=`<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3D5BE0" stop-opacity=".25"/><stop offset="1" stop-color="#3D5BE0" stop-opacity="0"/></linearGradient></defs><path d="${curve(SA)} L${X(11)},172 L${X(0)},172Z" fill="url(#g)"/><line x1="${X(k)}" x2="${X(k)}" y1="12" y2="178" stroke="#A9B8F5"/><path d="${curve(SA)}" fill="none" stroke="#3D5BE0" stroke-width="3"/><path d="${curve(PR)}" fill="none" stroke="#EE8A45" stroke-width="3"/><circle cx="${X(k)}" cy="${Y(SA[k])}" r="5" fill="#3D5BE0"/><circle cx="${X(k)}" cy="${Y(PR[k])}" r="5" fill="#EE8A45"/>`+M.map((m,i)=>`<text x="${X(i)}" y="198" text-anchor="middle" font-size="12.5" font-weight="${i==k?600:400}" fill="${i==k?'#17181F':'#5C5E69'}">${m}</text><rect class="hit" data-m="${i}" x="${X(i)-25}" y="0" width="51" height="204" fill="transparent"/>`).join('');
$('ms').textContent=E(SA[k]);$('mp').textContent=E(PR[k]);$('mp').className='v'+(PR[k]<0?' red':'');$('mn').textContent=M[k];$('mt').textContent=PR[k]<0?'Best month for sales, but the ads cost too much.':k==10?'Sales went up, but less was left than in October.':`${Math.round(PR[k]/SA[k]*100)}% of sales was left.`}
$('chart').addEventListener('pointerover',e=>e.target.dataset.m&&month(+e.target.dataset.m));$('chart').addEventListener('click',e=>e.target.dataset.m&&month(+e.target.dataset.m));month(11);
/* Prices */
const P=[['Sculpture candle',29,16,5.5],['Linen napkins',24,13.5,5],['Table lamp',89,52,7.5],['Teapot set',68,31,6.5]].map(([n,p,c,s])=>{let g=p;while(left(g,c,s,10)<g*.9*.1)g++;return{n,p,c,s,g,now:p,done:g==p?'ok':''}});
function prices(){$('pr').innerHTML=P.map((x,i)=>{const l=left(x.now,x.c,x.s,10);return`<tr><td>${x.n}</td><td class="n">${E(x.now)}</td><td class="n ${l<0?'red':''}">${E(l,2)}</td><td class="n">${x.g==x.p?'–':E(x.g)}</td><td class="n">${x.done=='ok'?'<span class="chip k">Good price</span>':x.done?`<button class="mini q" data-u="${i}">${x.done}, undo</button>`:`<button class="mini" data-a="${i}">Accept</button> <button class="mini q" data-k="${i}">Keep</button>`}</td></tr>`}).join('');
const bad=P.filter(x=>left(x.now,x.c,x.s,10)<0).length,open=P.filter(x=>!x.done).length;$('ph').textContent=bad?`${bad} of 4 products lose${bad==1?'s':''} money when you give 10% off`:'No product loses money when you give 10% off';$('pa').textContent=E(P.reduce((a,x)=>a+left(x.now,x.c,x.s,10),0)/4,2);$('po').textContent=open?`${open} price${open>1?'s':''} waiting for your decision`:'All decided. Nothing changes without your yes.'}
$('pr').addEventListener('click',e=>{const d=e.target.dataset;if(d.a){P[d.a].now=P[d.a].g;P[d.a].done='Accepted'}else if(d.k)P[d.k].done='Kept';else if(d.u){P[d.u].now=P[d.u].p;P[d.u].done=''}else return;prices()});prices();
/* Stock: name, units, sold in 90 days, purchase price */
const ST=[['Teapot set',6,14,31],['Sculpture candle',40,30,16],['Linen napkins',25,12,13.5],['Table lamp',18,1,52]],tot=ST.reduce((a,x)=>a+x[1]*x[3],0);
$('st').innerHTML=ST.map(([n,u,s,c])=>{const d=Math.round(u/s*90);return`<tr><td>${n}</td><td class="n">${u}</td><td class="n">${s}</td><td class="n">${E(u*c)}</td><td class="n"><span class="chip ${d<60?'':d>365?'o':'k'}">${d<60?'Reorder soon':d>365?'Do not reorder':'Enough'}</span></td></tr>`}).join('');
$('sl').textContent=E(18*52);$('sp').textContent=Math.round(18*52/tot*100)+'%';
/* Marketing: channel, left before ads, ad costs */
const CH=[['Newsletter',196,0],['Google Ads',260,318],['Pinterest',62,0]];
$('ch').innerHTML=CH.map(([n,l,a])=>`<div class="hb"><span>${n}</span><div><i style="width:${Math.abs(l-a)/196*100}%;${l<a?'background:var(--red)':''}"></i></div><b class="${l<a?'red':''}">${E(l-a)}</b></div>`).join('');
$('plan').addEventListener('click',e=>{const b=e.target.closest('button');if(b){const y=b.classList.toggle('q');b.textContent=y?'In the plan':'Add'}});
/* Calculator */
function calc(){const [p,c,s,d]=['price','cost','ship','disc'].map(i=>+$(i).value);$('p1').textContent=E(p,2);$('c1').textContent=E(c,2);$('s1').textContent=E(s,2);$('d1').textContent=d+'%';const paid=p*(1-d/100),l=left(p,c,s,d);$('res').textContent=E(l,2);$('res').className='v'+(l<0?' red':'');$('txt').textContent=l<0?'You lose money with every sale.':l<paid*.1?'That is tight: less than 10% of the price.':'This product makes money.';$('bar').innerHTML=[[paid-paid/1.19,'#CDD0DC'],[c,'#7D8194'],[s,'#A9B8F5'],[paid*.02+.3,'#EE8A45'],[Math.max(l,0),'#3D5BE0']].map(([v,k])=>`<i style="flex:${v} 0 0;background:${k}"></i>`).join('')}
['price','cost','ship','disc'].forEach(i=>$(i).addEventListener('input',calc));calc();
