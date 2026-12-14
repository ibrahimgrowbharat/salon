const looks=[
  {title:"The Maharaja Taper",image:"https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1100&q=85",services:["Signature haircut","Toner consultation","Beard shaping","Scalp massage","Styling & finish"]},
  {title:"The Modern Classic",image:"https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=1100&q=85",services:["Precision haircut","Beard shaping","Scalp massage","Styling & finish"]},
  {title:"The Layered Muse",image:"https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?auto=format&fit=crop&w=1100&q=85",services:["Long-layer haircut","Toner consultation","Scalp massage","Styling & finish"]},
  {title:"The Heritage Fade",image:"https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=1100&q=85",services:["Fade haircut","Beard shaping","Head massage","Styling & finish"]},
  {title:"The Golden Hour",image:"https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=1100&q=85",services:["Occasion styling","Colour consultation","Scalp massage","Finishing touch"]},
  {title:"The Velvet Wave",image:"https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=1100&q=85",services:["Layered haircut","Colour consultation","Gloss & toner","Styling & finish"]},
  {title:"The Gentleman's Edit",image:"https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=1100&q=85",services:["Signature haircut","Beard sculpt","Heritage champi","Styling & finish"]},
  {title:"The Bridal Vow",image:"https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=1100&q=85",services:["Bridal updo","Braid & flowers","Hair preparation","Finishing touch"]}
];
const services=[
  {name:"Royal Cut",category:"Haircuts",image:"https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=600&q=80"},
  {name:"Modern Fade",category:"Haircuts",image:"https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=600&q=80"},
  {name:"Layered Luxe",category:"Haircuts",image:"https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?auto=format&fit=crop&w=600&q=80"},
  {name:"Velvet Colour",category:"Colour",image:"https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=600&q=80"},
  {name:"Beard & Grooming",category:"Beard & Grooming",image:"https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=600&q=80"},
  {name:"The Bridal Updo",category:"Bridal",image:"https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=600&q=80"},
  {name:"Heritage Champi",category:"Spa & Head Massage",image:"https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=600&q=80"},
  {name:"Nourishing Ritual",category:"Hair Care",image:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=600&q=80"},
  {name:"The Finishing Touch",category:"Hair Care",image:"https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80"}
];
const reels=[
  {title:"A quieter kind of confidence",type:"THE SIGNATURE CUT",station:"THE SALON FLOOR",image:services[0].image},
  {title:"The art of the fade",type:"HAIRCUT",station:"CHAIR NO. 02",image:services[1].image},
  {title:"A moment to exhale",type:"HERITAGE CHAMPI",station:"THE WASH ROOM",image:services[6].image},
  {title:"Made for the moment",type:"BRIDAL STYLING",station:"THE BRIDAL SUITE",image:services[5].image},
  {title:"Colour, considered",type:"VELVET COLOUR",station:"THE COLOUR STUDIO",image:services[3].image}
];
const bridal=[
  {title:"The Garden Vow",image:"https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=1000&q=85",service:"Updo · braid · flowers · finishing"},
  {title:"The Heirloom Braid",image:"https://images.unsplash.com/photo-1524250502761-1ac6f2e30d43?auto=format&fit=crop&w=1000&q=85",service:"Braided detail · flowers · finishing"},
  {title:"The Vow in Waves",image:"https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=1000&q=85",service:"Soft waves · adornment · finishing"}
];
const $=(selector,root=document)=>root.querySelector(selector);
const $$=(selector,root=document)=>Array.from(root.querySelectorAll(selector));
let lookIndex=0,detailIndex=0,reelIndex=0,bridalIndex=0,toastTimer;
const saved=new Set();

function showToast(message){const toast=$("#toast");toast.textContent=message;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2400)}
function renderLook(){
  const look=looks[lookIndex];$("#look-current").textContent=String(lookIndex+1).padStart(2,"0");$("#look-title").textContent=look.title;$("#look-heading").textContent=look.title;
  const image=$("#look-image");image.style.opacity="0.35";setTimeout(()=>{image.src=look.image;image.alt=look.title+" hairstyle";image.style.opacity="1"},130);
  $("#look-image-prev").src=looks[(lookIndex+looks.length-1)%looks.length].image;$("#look-image-next").src=looks[(lookIndex+1)%looks.length].image;
  $("#look-services").innerHTML=look.services.map((name,i)=>`<div class="look-service"><img src="${services[i%services.length].image}" alt=""><span class="look-service-name">${name}</span><span class="look-service-price">PRICE ON REQUEST</span><button class="mini-action heart" data-heart aria-label="Save ${name}">♡</button><button class="mini-action" data-add="${name}" aria-label="Add ${name}">+</button></div>`).join("");
}
function setLook(offset){lookIndex=(lookIndex+offset+looks.length)%looks.length;renderLook()}
["look-prev","stage-prev"].forEach(id=>$("#"+id).addEventListener("click",()=>setLook(-1)));
["look-next","stage-next"].forEach(id=>$("#"+id).addEventListener("click",()=>setLook(1)));
let dragStart=null;$("#look-stage").addEventListener("pointerdown",e=>{dragStart=e.clientX});
$("#look-stage").addEventListener("pointerup",e=>{if(dragStart!==null&&Math.abs(e.clientX-dragStart)>45)setLook(e.clientX<dragStart?1:-1);dragStart=null});
renderLook();

function renderRail(filter="All"){
  const row=$("#hanger-row"),filtered=filter==="All"?services:services.filter(s=>s.category===filter);
  row.innerHTML=filtered.map(s=>`<button class="hanger" data-service="${s.name}" aria-label="View ${s.name} details"><span class="hanger-hanger"></span><span class="hanger-img"><img src="${s.image}" alt="${s.name}"></span><span class="hanger-label">${s.name}</span><span class="hanger-price">PRICE ON REQUEST</span></button>`).join("");
  $("#rail-count").textContent=String(filtered.length).padStart(2,"0");
}
renderRail();
$("#rail-filters").addEventListener("click",e=>{const chip=e.target.closest(".filter-chip");if(!chip)return;$$(".filter-chip").forEach(c=>c.classList.remove("active"));chip.classList.add("active");renderRail(chip.dataset.filter)});

function renderReels(){
  const arc=$("#reel-arc");arc.innerHTML=reels.map((r,i)=>`<button class="reel-card ${i===reelIndex?"center":""}" data-reel="${i}" aria-label="Play reel ${i+1}: ${r.title}"><img src="${r.image}" alt=""><span class="reel-num">0${i+1} / 05</span><span class="reel-duration">0:2${i+3}</span><span class="reel-play">▶</span><span class="reel-card-info"><span class="reel-type">${r.type}</span><h3>${r.title}</h3><span class="reel-station">${r.station}</span><span class="reel-progress"><span></span></span></span></button>`).join("");
  const r=reels[reelIndex];$("#reel-number").textContent=`0${reelIndex+1} / 05`;$("#reel-type").textContent=r.type;$("#reel-title").textContent=r.title;$("#reel-station").textContent=r.station;
}
function setReel(offset){reelIndex=(reelIndex+offset+reels.length)%reels.length;renderReels()}
$("#reel-prev").addEventListener("click",()=>setReel(-1));$("#reel-next").addEventListener("click",()=>setReel(1));$("#reel-pause").addEventListener("click",e=>{const paused=e.currentTarget.dataset.paused!=="true";e.currentTarget.dataset.paused=paused;e.currentTarget.textContent=paused?"▶":"Ⅱ";showToast(paused?"Reel paused":"Reel resumed")});
$("#reel-arc").addEventListener("click",e=>{const card=e.target.closest(".reel-card");if(!card)return;const next=Number(card.dataset.reel);if(next!==reelIndex){reelIndex=next;renderReels()}else showToast("Salon film coming soon")});
renderReels();

function updateBridal(){const b=bridal[bridalIndex];$("#bridal-title").textContent=b.title;$("#bridal-service").textContent=b.service;$("#bridal-index").textContent=`0${bridalIndex+1} / 03`;const image=$("#bridal-image");image.style.opacity=".4";setTimeout(()=>{image.src=b.image;image.alt=b.title+" bridal hairstyle";image.style.opacity="1"},120)}
$("#bridal-prev").addEventListener("click",()=>{bridalIndex=(bridalIndex+bridal.length-1)%bridal.length;updateBridal()});
$("#bridal-next").addEventListener("click",()=>{bridalIndex=(bridalIndex+1)%bridal.length;updateBridal()});
updateBridal();

function openDetail(name){
  detailIndex=Math.max(0,services.findIndex(s=>s.name===name));updateDetail();
  const overlay=$("#detail-overlay");overlay.classList.add("open");overlay.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";$("#detail-close-top").focus();
}
function updateDetail(){const service=services[detailIndex];$("#detail-title").textContent=service.name;$("#detail-category").textContent=service.category;const image=$("#detail-image");image.src=service.image;image.alt=service.name;$("#view-toggle").dataset.back="false"}
function closeDetail(){const overlay=$("#detail-overlay");overlay.classList.remove("open");overlay.setAttribute("aria-hidden","true");document.body.style.overflow=""}
$("#detail-close").addEventListener("click",closeDetail);$("#detail-close-top").addEventListener("click",closeDetail);
$("#detail-prev").addEventListener("click",()=>{detailIndex=(detailIndex+services.length-1)%services.length;updateDetail()});
$("#detail-next").addEventListener("click",()=>{detailIndex=(detailIndex+1)%services.length;updateDetail()});
$("#view-toggle").addEventListener("click",e=>{const button=e.currentTarget;const back=button.dataset.back!=="true";button.dataset.back=back;button.innerHTML=back?"BACK <span>↔</span> FRONT":"FRONT <span>↔</span> BACK";$("#detail-image").style.transform=back?"scaleX(-1)":"";showToast("Front and back views are illustrative")});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeDetail()});
document.addEventListener("click",e=>{
  const heart=e.target.closest("[data-heart]");
  if(heart){e.preventDefault();e.stopPropagation();const key=heart.getAttribute("aria-label")||heart.closest("[data-service]")?.dataset.service||"A look";const was=saved.has(key);if(was)saved.delete(key);else saved.add(key);heart.classList.toggle("is-saved",!was);heart.textContent=was?"♡":"♥";$(".saved-count").textContent=saved.size;showToast(was?"Removed from your saved looks":"Saved for later");return}
  const add=e.target.closest("[data-add]");if(add){showToast(`${add.dataset.add} added to your look`);return}
  const card=e.target.closest(".hanger,.service-card");if(card){const heartClick=e.target.closest(".service-heart");if(heartClick)return;openDetail(card.dataset.service)}
  const book=e.target.closest("[data-book]");if(book){e.preventDefault();closeDetail();$("#booking").scrollIntoView({behavior:"smooth"});showToast("Enquire to confirm availability and pricing")}
});
$("#detail-overlay").addEventListener("click",e=>{if(e.target.classList.contains("detail-backdrop"))closeDetail()});
$("#detail-overlay").addEventListener("click",e=>{const chip=e.target.closest(".choice-chip");if(chip){$$(".choice-chip").forEach(c=>c.classList.remove("active"));chip.classList.add("active")}});
$("#detail-overlay").addEventListener("click",e=>{const stylist=e.target.closest(".stylist-button");if(stylist)showToast("Stylist details coming soon")});
$$("[data-scroll-saved]").forEach(button=>button.addEventListener("click",()=>showToast(saved.size?`${saved.size} look${saved.size===1?"":"s"} saved`:"Save a look you love to find it here")));
const menuToggle=$(".menu-toggle");menuToggle.addEventListener("click",()=>{const nav=$(".main-nav"),open=!nav.classList.contains("open");nav.classList.toggle("open",open);menuToggle.setAttribute("aria-expanded",String(open));menuToggle.setAttribute("aria-label",open?"Close menu":"Open menu")});
$$(".main-nav a").forEach(link=>link.addEventListener("click",()=>{$(".main-nav").classList.remove("open");menuToggle.setAttribute("aria-expanded","false")}));
$(".sound-toggle").addEventListener("click",e=>{const button=e.currentTarget,on=button.getAttribute("aria-pressed")!=="true";button.setAttribute("aria-pressed",String(on));button.textContent=on?"◖ Sound on":"◖ Sound off";showToast("Salon film coming soon")});
$("#booking-enquiry").addEventListener("click",()=>showToast("Booking contact details will be added by the salon"));
$$(".service-card").forEach(card=>{card.addEventListener("pointermove",e=>{if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;const rect=card.getBoundingClientRect(),x=(e.clientX-rect.left)/rect.width-.5;card.style.setProperty("--tilt",`${x*11+(card.classList.contains("service-rose")?-8:card.classList.contains("service-gold")?-3:card.classList.contains("service-green")?3:8)}deg`)});card.addEventListener("pointerleave",()=>{const i=Array.from($$(".service-card")).indexOf(card);card.style.setProperty("--tilt",["-8deg","-3deg","3deg","8deg"][i])})});
