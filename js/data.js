// Demo production data. All dates, cast, packages, venue and inventories are invented.
window.EVENT={
  title:"The Rocky Horror Show", venue:"The Velvet Theatre", location:"London · Fictional venue",
  dates:"27–31 October 2027", author:"Richard O’Brien", maxTickets:8
};
window.PERFORMANCES=[
 {id:"wed",day:"Wed",date:"27 Oct",full:"Wednesday 27 October 2027",time:"19:30",note:"Evening performance"},
 {id:"thu",day:"Thu",date:"28 Oct",full:"Thursday 28 October 2027",time:"19:30",note:"Evening performance"},
 {id:"fri",day:"Fri",date:"29 Oct",full:"Friday 29 October 2027",time:"19:30",note:"Evening performance"},
 {id:"sat-mat",day:"Sat",date:"30 Oct",full:"Saturday 30 October 2027",time:"14:30",note:"Matinee"},
 {id:"sat-eve",day:"Sat",date:"30 Oct",full:"Saturday 30 October 2027",time:"19:30",note:"Evening performance"},
 {id:"sun",day:"Sun",date:"31 Oct",full:"Sunday 31 October 2027",time:"19:30",note:"Halloween night"}
];
window.PACKAGES=[
 {id:"standard",name:"Admission only",price:0,desc:"Your selected theatre seat."},
 {id:"party",name:"Party package",price:12,desc:"Show programme, approved participation kit and commemorative pin."},
 {id:"afterdark",name:"After Dark package",price:28,desc:"Party package, fictional pre-show lounge access and a mocktail voucher."}
];
window.BANDS=[
 {id:"premium",name:"Premium stalls",rows:["A","B","C"],price:59.50,color:"#f0c580"},
 {id:"stalls",name:"Standard stalls",rows:["D","E","F"],price:42.50,color:"#c68de9"},
 {id:"circle",name:"Dress circle",rows:["G","H","I"],price:29.50,color:"#6fcee0"}
];
window.CAST=[
 {name:"Alex Vesper",role:"Frank-N-Furter",image:"images/cast-alex.webp",bio:"Alex’s imagined performance channels the unpredictable energy of a late-night glam-rock frontperson. Charisma, theatricality and comic timing define this fictional casting."},
 {name:"Jamie Hart",role:"Brad Majors",image:"images/cast-jamie.webp",bio:"Jamie plays the buttoned-up half of the couple whose evening takes an unexpected turn, bringing a blend of comedy and earnestness to the role."},
 {name:"Ellie Vale",role:"Janet Weiss",image:"images/cast-ellie.webp",bio:"Ellie imagines Janet’s transformation through sharp comedy, expressive movement and an increasingly confident stage presence."},
 {name:"Nico Graves",role:"Riff Raff",image:"images/cast-nico.webp",bio:"Nico’s fictional interpretation is an eerie, agile figure whose deadpan charm contrasts with the frenetic world around him."},
 {name:"Mara Voss",role:"Magenta",image:"images/cast-mara.webp",bio:"Mara brings an imagined blend of dark glamour, offbeat comedy and musical flair to the castle’s mysterious resident."},
 {name:"Ruby Knox",role:"Columbia",image:"images/cast-ruby.webp",bio:"Ruby’s imagined approach combines glittering cabaret energy, dance and a vivid, fast-paced comic presence."},
 {name:"Theo Blake",role:"Rocky",image:"images/cast-theo.webp",bio:"Theo’s fictional performance emphasises physical storytelling, innocence and the surprising humour of the newly created character."},
 {name:"Marcus Bell",role:"Narrator",image:"images/cast-marcus.webp",bio:"Marcus provides a composed storytelling presence, guiding the audience through the evening’s extraordinary events with dry humour."}
];
// A fixed, illustrative 90-seat chart. Real inventory would require a backend.
window.SEATS=BANDS.flatMap(b=>b.rows.flatMap(row=>Array.from({length:10},(_,i)=>({id:row+(i+1),row,number:i+1,band:b.id,price:b.price,color:b.color}))));
window.getBand=id=>BANDS.find(b=>b.id===id);
window.getSeat=id=>SEATS.find(s=>s.id===id);
window.getPerformance=id=>PERFORMANCES.find(p=>p.id===id);
window.getPackage=id=>PACKAGES.find(p=>p.id===id);
window.isReserved=(performanceId,seatId)=>{
 const p=PERFORMANCES.findIndex(x=>x.id===performanceId);
 const s=SEATS.findIndex(x=>x.id===seatId);
 return p<0||s<0||((s*13+p*7+3)%23<4);
};
