document.addEventListener("DOMContentLoaded",()=>{
 const params=new URLSearchParams(location.search);
 let state=booking.load();
 if(getPerformance(params.get("performance"))&&params.get("performance")!==state.performance){state.performance=params.get("performance");state.seats=[];}
 if(getPackage(params.get("package")))state.package=params.get("package");
 state=booking.save(state);
 const perfs=document.getElementById("performance-options"),pkgs=document.getElementById("package-options"),map=document.getElementById("seat-map"),summary=document.getElementById("summary"),status=document.getElementById("seat-status");
 perfs.innerHTML=PERFORMANCES.map(p=>`<button type="button" class="performance-choice" data-performance="${p.id}" aria-pressed="false"><strong>${p.day}</strong><span class="perf-date">${p.date}</span><span>${p.time} · ${p.note}</span></button>`).join("");
 pkgs.innerHTML=PACKAGES.map(p=>`<button type="button" class="package-choice" data-package="${p.id}" aria-pressed="false"><span><strong>${p.name}</strong><span>${p.desc}</span></span><span class="pkg-price">${p.price?"+"+booking.money(p.price):"Included"}</span></button>`).join("");
 function renderSeatMap(){
  map.innerHTML='<div class="seat-inner"><div class="stage">STAGE</div>'+BANDS.map(b=>`<div class="section-name">${b.name}</div>`+b.rows.map(row=>`<div class="seat-row"><span class="row-label">${row}</span>${Array.from({length:10},(_,i)=>{const seat=getSeat(row+(i+1)),reserved=isReserved(state.performance,seat.id);return (i===5?'<span aria-hidden="true"></span>':'')+`<button class="seat" type="button" data-seat="${seat.id}" style="--seat:${b.color}" aria-pressed="${state.seats.includes(seat.id)}" aria-label="Seat ${seat.id}, ${b.name}, ${booking.money(b.price)}${reserved?', unavailable':''}" title="${seat.id} · ${booking.money(b.price)}" ${reserved?'disabled':''}>${i+1}</button>`;}).join("")}<span class="row-label">${row}</span></div>`).join("")).join("")+'</div>';
 }
 function update(){
   state=booking.save(state);
   perfs.querySelectorAll("[data-performance]").forEach(el=>el.setAttribute("aria-pressed",String(el.dataset.performance===state.performance)));
   pkgs.querySelectorAll("[data-package]").forEach(el=>el.setAttribute("aria-pressed",String(el.dataset.package===state.package)));
   map.querySelectorAll("[data-seat]").forEach(el=>el.setAttribute("aria-pressed",String(state.seats.includes(el.dataset.seat))));
   summary.innerHTML=booking.summary(state)+`<button class="btn btn-wide" id="continue" type="button" ${state.seats.length?"":"disabled"}>Continue to checkout</button><p class="small" style="margin-top:13px">Demo only · no real reservation or payment.</p>`;
   document.getElementById("continue").addEventListener("click",()=>{if(state.seats.length)location.href="checkout.html";});
   status.textContent=state.seats.length+` of ${EVENT.maxTickets} seats selected.`;
 }
 perfs.addEventListener("click",e=>{const el=e.target.closest("[data-performance]");if(!el||el.dataset.performance===state.performance)return;const hadSeats=state.seats.length>0;state.performance=el.dataset.performance;state.seats=[];renderSeatMap();update();if(hadSeats)status.textContent="Performance changed. Previous seat selection cleared.";});
 pkgs.addEventListener("click",e=>{const el=e.target.closest("[data-package]");if(el){state.package=el.dataset.package;update();}});
 map.addEventListener("click",e=>{const el=e.target.closest("[data-seat]");if(!el||el.disabled)return;const id=el.dataset.seat;if(state.seats.includes(id))state.seats=state.seats.filter(s=>s!==id);else if(state.seats.length<EVENT.maxTickets)state.seats.push(id);else{status.textContent="You can select up to "+EVENT.maxTickets+" seats in this demo.";return;}update();});
 document.getElementById("clear-seats").addEventListener("click",()=>{state.seats=[];update();});
 renderSeatMap();update();
});
