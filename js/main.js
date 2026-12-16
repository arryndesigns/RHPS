// Browser-local shared booking state. No server, card details or personal data.
window.booking=(()=>{
 const KEY="rocky-horror-demo-booking-v1";
 const money=value=>new Intl.NumberFormat("en-GB",{style:"currency",currency:"GBP"}).format(value);
 const defaults=()=>({performance:"fri",package:"standard",seats:[]});
 let memory=defaults();
 function validate(value){
   let p=getPerformance(value?.performance)?value.performance:"fri";
   let pkg=getPackage(value?.package)?value.package:"standard";
   let seats=Array.isArray(value?.seats)?[...new Set(value.seats)].filter(s=>getSeat(s)&&!isReserved(p,s)).slice(0,EVENT.maxTickets):[];
   return {performance:p,package:pkg,seats};
 }
 function load(){try{const raw=localStorage.getItem(KEY);return raw?validate(JSON.parse(raw)):defaults();}catch{return validate(memory);}}
 function save(v){const data=validate(v);memory=data;try{localStorage.setItem(KEY,JSON.stringify(data));}catch{}return data;}
 function clear(){memory=defaults();try{localStorage.removeItem(KEY);}catch{}}
 function total(v){v=validate(v);const seats=v.seats.map(getSeat),base=seats.reduce((sum,s)=>sum+s.price,0),extras=seats.length*getPackage(v.package).price;return {base,extras,total:base+extras,count:seats.length};}
 function summary(v){const p=getPerformance(v.performance),pkg=getPackage(v.package),t=total(v);return `<h2>Your booking</h2><p><strong>${p.full}</strong><br>${p.time} · The Velvet Theatre</p><div class="summary-line"><span>Package</span><strong>${pkg.name}</strong></div><div class="summary-line"><span>Selected seats</span><strong>${t.count}</strong></div>${v.seats.length?`<div class="seat-pills">${v.seats.map(id=>`<span class="seat-pill">${id} · ${money(getSeat(id).price)}</span>`).join("")}</div>`:'<div class="summary-empty">Select seats to see your total.</div>'}<div class="summary-line"><span>Tickets</span><span>${money(t.base)}</span></div><div class="summary-line"><span>Package upgrades</span><span>${money(t.extras)}</span></div><div class="summary-line"><span>Booking fees</span><span>£0.00</span></div><div class="summary-line summary-total"><span>Total</span><span>${money(t.total)}</span></div>`;}
 return {money,defaults,validate,load,save,clear,total,summary};
})();
window.renderCast=(node,limit=CAST.length,withBio=false)=>{
 node.innerHTML=CAST.slice(0,limit).map(c=>`<article class="cast-card"><img src="${c.image}" alt="AI-generated concept portrait for ${c.role}" loading="lazy" width="440" height="440"><p class="role">${c.role}</p><h3>${c.name}</h3>${withBio?`<details><summary>Meet ${c.name.split(" ")[0]}</summary><p>${c.bio}</p></details>`:""}</article>`).join("");
};
document.addEventListener("DOMContentLoaded",()=>{
 renderShell();
 const cast=document.getElementById("featured-cast");if(cast)renderCast(cast,4);
 const full=document.getElementById("cast-list");if(full)renderCast(full,CAST.length,true);
 const performances=document.querySelectorAll("[data-performances]");
 performances.forEach(el=>el.innerHTML=PERFORMANCES.map(p=>`<div class="show-row"><div><strong>${p.day} ${p.date}</strong><p>${p.note}</p></div><div><strong>${p.time}</strong><p>From £29.50</p></div><a class="btn btn-outline" href="tickets.html?performance=${p.id}">Select tickets</a></div>`).join(""));
 const packages=document.querySelectorAll("[data-packages]");
 packages.forEach(el=>el.innerHTML=PACKAGES.map(p=>`<article class="feature"><h3>${p.name}</h3><div class="price">${p.price?"+"+booking.money(p.price):"Included"} <small>${p.price?"per person":""}</small></div><p>${p.desc}</p><a class="btn btn-outline" href="tickets.html?package=${p.id}">Choose package</a></article>`).join(""));
});
