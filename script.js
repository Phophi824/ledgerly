const KEY="ledgerly-draft-v2";
const day=(n)=>{const d=new Date();d.setDate(d.getDate()+n);return d.toISOString().slice(0,10)};
const fresh=()=>({from:"Phophi Ravele Designs",fromAddr:"12 Jacaranda Street\nPretoria, 0002\nphophi@example.com",to:"Acme Hardware",toAddr:"45 Main Road\nJohannesburg, 2000",num:"INV-001",date:day(0),due:day(14),cur:"ZAR",tax:15,disc:0,notes:"Payment due within 14 days.\nBank: Example Bank, Acc 000 000 0000",paid:false,items:[{d:"Website design",q:1,p:8500},{d:"Logo refresh",q:2,p:1200}]});
let S=fresh();
try{const r=localStorage.getItem(KEY);if(r)S=Object.assign(fresh(),JSON.parse(r))}catch(e){}
const $=(id)=>document.getElementById(id);
const esc=(t)=>String(t??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const money=(v)=>{try{return new Intl.NumberFormat("en-ZA",{style:"currency",currency:S.cur}).format(v)}catch(e){return v.toFixed(2)}};
const fmtDate=(s)=>s?new Date(s+"T00:00").toLocaleDateString("en-ZA",{day:"numeric",month:"short",year:"numeric"}):"";
function totals(){const sub=S.items.reduce((a,i)=>a+(+i.q||0)*(+i.p||0),0);const disc=sub*(+S.disc||0)/100;const tax=(sub-disc)*(+S.tax||0)/100;return{sub,disc,tax,total:sub-disc+tax}}
function preview(){
const t=totals();
$("sheet").innerHTML=`${S.paid?'<div class="stamp">PAID</div>':""}
<div class="top"><div><h3>Invoice</h3><div>${esc(S.from)}</div></div>
<div class="meta">Invoice ${esc(S.num)}<br>Issued ${fmtDate(S.date)}<br>Due ${fmtDate(S.due)}</div></div>
<div class="parties"><div><b>From</b>${esc(S.from)}\n${esc(S.fromAddr)}</div><div><b>Billed to</b>${esc(S.to)}\n${esc(S.toAddr)}</div></div>
<table><thead><tr><th>Description</th><th class="n">Qty</th><th class="n">Price</th><th class="n">Amount</th></tr></thead><tbody>
${S.items.map(i=>`<tr><td>${esc(i.d)}</td><td class="n">${+i.q||0}</td><td class="n">${money(+i.p||0)}</td><td class="n">${money((+i.q||0)*(+i.p||0))}</td></tr>`).join("")}</tbody></table>
<div class="tot"><div><span>Subtotal</span><span>${money(t.sub)}</span></div>
${t.disc?`<div><span>Discount (${+S.disc}%)</span><span>-${money(t.disc)}</span></div>`:""}
<div><span>Tax (${+S.tax||0}%)</span><span>${money(t.tax)}</span></div>
<div class="due"><span>${S.paid?"Total paid":"Total due"}</span><span>${money(t.total)}</span></div></div>
<div class="notes">${esc(S.notes)}</div>`;
try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}
}
function items(){
$("items").innerHTML=S.items.map((i,n)=>`<div class="item"><input aria-label="Description" data-i="${n}" data-f="d" value="${esc(i.d)}"><input aria-label="Quantity" type="number" min="0" data-i="${n}" data-f="q" value="${i.q}"><input aria-label="Unit price" type="number" min="0" step="0.01" data-i="${n}" data-f="p" value="${i.p}"><button type="button" aria-label="Remove item" data-rm="${n}">×</button></div>`).join("");
}
function fill(){document.querySelectorAll("[data-k]").forEach(e=>e.value=S[e.dataset.k]);$("paid").checked=S.paid}
document.addEventListener("input",e=>{const t=e.target;
if(t.dataset.k)S[t.dataset.k]=t.value;
else if(t.dataset.f)S.items[t.dataset.i][t.dataset.f]=t.value;
else if(t.id==="paid")S.paid=t.checked;else return;preview()});
$("items").addEventListener("click",e=>{const n=e.target.dataset.rm;if(n!==undefined){S.items.splice(+n,1);items();preview()}});
$("add").onclick=()=>{S.items.push({d:"",q:1,p:0});items();preview()};
$("print").onclick=()=>window.print();
$("reset").onclick=()=>{S=Object.assign(fresh(),{from:"",fromAddr:"",to:"",toAddr:"",notes:"",items:[{d:"",q:1,p:0}]});fill();items();preview()};
fill();items();preview();
