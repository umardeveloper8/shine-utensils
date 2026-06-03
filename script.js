
/* ══════════════ DATA ══════════════ */
const PRODUCTS = [
  { id:1,  name:"Tri-Ply Sauté Pan",      category:"cookware", quality:"Premium", price:4800,  material:"304 SS + Aluminium Core", thickness:"3mm",  capacity:"26cm / 3L",   finish:"Mirror Polish", heat:"Up to 260°C", warranty:"5 Years",  img:"cookware" },
  { id:2,  name:"Non-Stick Kadhai",        category:"cookware", quality:"Standard",price:2200,  material:"Aluminium + PFOA-Free Coat",thickness:"2mm",  capacity:"30cm / 4L",   finish:"Matte Black",   heat:"Up to 220°C", warranty:"2 Years",  img:"cookware" },
  { id:3,  name:"Iron Tawa",               category:"cookware", quality:"Economy", price:850,   material:"Cast Iron",                thickness:"4mm",  capacity:"28cm",          finish:"Seasoned",      heat:"Up to 300°C", warranty:"1 Year",   img:"cookware" },
  { id:4,  name:"Damascus Chef Knife",     category:"cutlery",  quality:"Premium", price:7500,  material:"67-layer Damascus Steel",  thickness:"2.5mm",capacity:"20cm blade",    finish:"Hand-hammered", heat:"N/A",         warranty:"Lifetime", img:"cutlery" },
  { id:5,  name:"Stainless Steel Knife Set",category:"cutlery", quality:"Standard",price:3200,  material:"420 Stainless Steel",      thickness:"2mm",  capacity:"6-piece set",   finish:"Satin",         heat:"N/A",         warranty:"2 Years",  img:"cutlery" },
  { id:6,  name:"Economy Knife Set",       category:"cutlery",  quality:"Economy", price:1200,  material:"Stainless Steel",          thickness:"1.5mm",capacity:"5-piece set",   finish:"Polished",      heat:"N/A",         warranty:"6 Months", img:"cutlery" },
  { id:7,  name:"Borosilicate Storage Set",category:"storage",  quality:"Premium", price:3600,  material:"Borosilicate Glass",       thickness:"4mm",  capacity:"3-piece (0.5L/1L/1.5L)",finish:"Clear",heat:"Up to 200°C", warranty:"3 Years",  img:"storage" },
  { id:8,  name:"SS Canister Set",         category:"storage",  quality:"Standard",price:1800,  material:"304 Stainless Steel",      thickness:"0.5mm",capacity:"3-piece set",   finish:"Brushed",       heat:"N/A",         warranty:"2 Years",  img:"storage" },
  { id:9,  name:"Silicone Baking Mat",     category:"baking",   quality:"Premium", price:2100,  material:"Food-grade Silicone",      thickness:"1mm",  capacity:"40×30cm",       finish:"Non-stick",     heat:"Up to 230°C", warranty:"3 Years",  img:"baking" },
  { id:10, name:"Aluminium Baking Tray",   category:"baking",   quality:"Standard",price:980,   material:"Aluminium Alloy",          thickness:"1.5mm",capacity:"35×25cm",       finish:"Anodised",      heat:"Up to 220°C", warranty:"1 Year",   img:"baking" },
  { id:11, name:"Ceramic Serving Bowl",    category:"serving",  quality:"Premium", price:2800,  material:"Fine Ceramic",             thickness:"6mm",  capacity:"2.5L",          finish:"Glazed",        heat:"Up to 180°C", warranty:"2 Years",  img:"serving" },
  { id:12, name:"Melamine Dinner Set",     category:"serving",  quality:"Economy", price:1400,  material:"Melamine",                 thickness:"5mm",  capacity:"18-piece set",  finish:"Printed",       heat:"Up to 80°C",  warranty:"6 Months", img:"serving" },
];

const DISCOUNTS = [
  { day:"Monday",    pct:"10%", label:"Cookware Day",       items:"All pots, pans & kadhai" },
  { day:"Tuesday",   pct:"12%", label:"Cutlery Special",    items:"Knives, scissors & peelers" },
  { day:"Wednesday", pct:"8%",  label:"Storage Sale",       items:"Canisters, jars & containers" },
  { day:"Thursday",  pct:"15%", label:"Baking Thursday",    items:"Trays, mats & rolling pins" },
  { day:"Friday",    pct:"20%", label:"Weekend Kickoff",    items:"Selected premium items" },
  { day:"Saturday",  pct:"10%", label:"Family Day",         items:"Serving sets & dinnerware" },
  { day:"Sunday",    pct:"5%",  label:"Clearance Deals",    items:"Economy range storewide" },
];

const LOCATIONS = [
  { name:"Karachi – Clifton",     address:"Plot 34-A, Block 5, Clifton, Karachi",     phone:"+92 21 3587 4422", hours:"9 AM – 9 PM", icon:"fa-building" },
  { name:"Karachi – Gulshan",     address:"Shop 12, Gulshan-e-Iqbal, Block 13D, Karachi",phone:"+92 21 3498 1230",hours:"10 AM – 9 PM",icon:"fa-store" },
  { name:"Lahore – Gulberg",      address:"MM Alam Road, Gulberg III, Lahore",         phone:"+92 42 3571 9900", hours:"9 AM – 10 PM",icon:"fa-building" },
  { name:"Lahore – DHA",          address:"Sector Y, DHA Phase 3, Lahore",             phone:"+92 42 3661 4412", hours:"10 AM – 9 PM",icon:"fa-store" },
  { name:"Islamabad – F-10",      address:"F-10 Markaz, Near Super Market, Islamabad", phone:"+92 51 2809 341",  hours:"9 AM – 9 PM", icon:"fa-building" },
  { name:"Rawalpindi – Saddar",   address:"The Mall Road, Saddar, Rawalpindi",          phone:"+92 51 5560 920",  hours:"9 AM – 8 PM", icon:"fa-store" },
];

const SAMPLE_REVIEWS = [
  { name:"Fatima K.",    store:"Karachi – Clifton",  rating:5, text:"Excellent quality and very helpful staff. The premium cookware is absolutely worth every rupee!" },
  { name:"Ahmed Raza",  store:"Lahore – Gulberg",   rating:4, text:"Great variety at all price points. The knife set I bought has been superb for over a year now." },
  { name:"Sara M.",     store:"Islamabad – F-10",   rating:5, text:"Love the store ambience and product quality. Will definitely recommend to friends and family." },
];

/* ══════════════ ICONS ══════════════ */
const catIcon = { cookware:"fa-fire-burner", cutlery:"fa-utensils", storage:"fa-box-archive", baking:"fa-cake-candles", serving:"fa-bowl-food" };

/* ══════════════ RENDER PRODUCTS ══════════════ */
let compareList = [];

function qBadge(q){
  if(q==="Premium")  return "badge-premium";
  if(q==="Standard") return "badge-standard";
  return "badge-economy";
}

function renderProducts(list){
  const grid = $('#productGrid');
  grid.empty();
  list.forEach(p => {
    const inCmp = compareList.find(c=>c.id===p.id);
    const card = `
      <div class="col-sm-6 col-lg-4 col-xl-3 reveal">
        <div class="product-card h-100">
          <span class="badge-quality ${qBadge(p.quality)}">${p.quality}</span>
          <div style="height:180px;background:linear-gradient(135deg,var(--warm),#3a2e1a);display:flex;align-items:center;justify-content:center;">
            <i class="fa-solid ${catIcon[p.category]||'fa-utensils'}" style="font-size:4rem;color:rgba(201,168,76,.35);"></i>
          </div>
          <div class="product-body">
            <div class="product-name">${p.name}</div>
            <div class="product-spec">${p.material} · ${p.capacity}</div>
            <div class="product-price">Rs ${p.price.toLocaleString()} <small>/ unit</small></div>
            <div class="d-flex gap-2 mt-3">
              <button class="btn-compare ${inCmp?'selected':''}" onclick="toggleCompare(${p.id})" id="cmpBtn${p.id}">
                <i class="fa-solid fa-scale-balanced me-1"></i>${inCmp?'Added':'Compare'}
              </button>
            </div>
          </div>
        </div>
      </div>`;
    grid.append(card);
  });
  observeReveal();
}

function toggleCompare(id){
  const p = PRODUCTS.find(x=>x.id===id);
  const idx = compareList.findIndex(x=>x.id===id);
  if(idx>-1){ compareList.splice(idx,1); showToast('Removed from comparison.'); }
  else {
    if(compareList.length>=3){ showToast('Max 3 products can be compared.'); return; }
    compareList.push(p);
    showToast(`"${p.name}" added to comparison.`);
  }
  updateComparePanel();
  // update button
  const btn = $(`#cmpBtn${id}`);
  if(compareList.find(x=>x.id===id)){
    btn.addClass('selected').html('<i class="fa-solid fa-scale-balanced me-1"></i>Added');
  } else {
    btn.removeClass('selected').html('<i class="fa-solid fa-scale-balanced me-1"></i>Compare');
  }
}

function updateComparePanel(){
  const panel = $('#comparePanel');
  const slots = $('#compareSlots');
  slots.empty();
  if(compareList.length===0){ panel.removeClass('visible'); return; }
  panel.addClass('visible');
  compareList.forEach(p=>{
    slots.append(`<div class="cmp-slot">${p.name} <span style="color:var(--gold);font-size:.7rem;">(${p.quality})</span></div>`);
  });
}

function clearCompare(){
  compareList = [];
  updateComparePanel();
  PRODUCTS.forEach(p=>{
    $(`#cmpBtn${p.id}`).removeClass('selected').html('<i class="fa-solid fa-scale-balanced me-1"></i>Compare');
  });
  $('#comparisonTable').html(`<div style="text-align:center;padding:4rem;border:1px dashed var(--border);color:var(--muted);"><i class="fa-solid fa-scale-balanced" style="font-size:2rem;margin-bottom:1rem;display:block;color:var(--gold);opacity:.4;"></i>Select products using the <strong>Compare</strong> button above to see comparison here.</div>`);
}

function buildCompareTable(){
  if(compareList.length<2){ showToast('Select at least 2 products to compare.'); return; }
  const attrs = [
    {lbl:'Quality Tier',  fn:p=>p.quality},
    {lbl:'Category',      fn:p=>p.category.charAt(0).toUpperCase()+p.category.slice(1)},
    {lbl:'Price',         fn:p=>`Rs ${p.price.toLocaleString()}`},
    {lbl:'Material',      fn:p=>p.material},
    {lbl:'Thickness',     fn:p=>p.thickness},
    {lbl:'Capacity/Size', fn:p=>p.capacity},
    {lbl:'Finish',        fn:p=>p.finish},
    {lbl:'Heat Resistance',fn:p=>p.heat},
    {lbl:'Warranty',      fn:p=>p.warranty},
  ];
  let hd = `<tr><th class="attr-col">Attribute</th>${compareList.map(p=>`<th>${p.name}</th>`).join('')}</tr>`;
  let rows = attrs.map(a=>`<tr><td>${a.lbl}</td>${compareList.map(p=>`<td>${a.fn(p)}</td>`).join('')}</tr>`).join('');
  $('#comparisonTable').html(`<div class="table-responsive"><table class="cmp-tbl"><thead>${hd}</thead><tbody>${rows}</tbody></table></div>`);
  $('html,body').animate({scrollTop:$('#comparison').offset().top - 80},600);
  showToast('Comparison ready!');
}

/* ══════════════ FILTER TABS ══════════════ */
$('#filterTabs').on('click','.filter-tab',function(){
  $('.filter-tab').removeClass('active');
  $(this).addClass('active');
  const f = $(this).data('filter');
  const list = f==='all' ? PRODUCTS : PRODUCTS.filter(p=>p.category===f);
  renderProducts(list);
});

/* ══════════════ SPEC TABLE ══════════════ */
function renderSpecTable(){
  const tbody = $('#specTableBody');
  tbody.empty();
  PRODUCTS.forEach(p=>{
    const cls = p.quality==='Premium'?'dot-premium':p.quality==='Standard'?'dot-standard':'dot-economy';
    tbody.append(`<tr>
      <td>${p.name}</td>
      <td>${p.material}</td>
      <td>${p.thickness}</td>
      <td>${p.capacity}</td>
      <td>${p.finish}</td>
      <td>${p.heat}</td>
      <td>${p.warranty}</td>
      <td class="${cls}"><i class="fa-solid fa-circle" style="font-size:.55rem;margin-right:.4rem;"></i>${p.quality}</td>
    </tr>`);
  });
}

/* ══════════════ DISCOUNTS ══════════════ */
function renderDiscounts(){
  const grid = $('#discountGrid');
  DISCOUNTS.forEach(d=>{
    grid.append(`<div class="disc-card">
      <div class="disc-day">${d.day}</div>
      <div class="disc-pct">${d.pct}</div>
      <div class="disc-label">${d.label}</div>
      <div class="disc-items">${d.items}</div>
    </div>`);
  });
}

/* ══════════════ LOCATIONS ══════════════ */
function renderLocations(){
  const grid = $('#locationGrid');
  LOCATIONS.forEach(l=>{
    grid.append(`<div class="col-md-6 col-lg-4">
      <div class="loc-card">
        <div class="loc-icon"><i class="fa-solid ${l.icon}"></i></div>
        <div class="loc-name">${l.name}</div>
        <div class="loc-detail"><i class="fa-solid fa-location-dot me-2" style="color:var(--gold);font-size:.75rem;"></i>${l.address}</div>
        <div class="loc-detail mt-1"><i class="fa-solid fa-phone me-2" style="color:var(--gold);font-size:.75rem;"></i>${l.phone}</div>
        <div class="loc-detail mt-1"><i class="fa-solid fa-clock me-2" style="color:var(--gold);font-size:.75rem;"></i>${l.hours}</div>
      </div>
    </div>`);
  });
}

/* ══════════════ REVIEWS ══════════════ */
function renderReviews(){
  const list = $('#reviewsList');
  list.empty();
  SAMPLE_REVIEWS.forEach(r=>{
    const stars = Array.from({length:5},(_,i)=>`<i class="fa-solid fa-star${i<r.rating?'':'-half-stroke'}"></i>`).join('');
    list.append(`<div class="review-card">
      <div class="d-flex justify-content-between align-items-center">
        <div class="review-author">${r.name}</div>
        <div class="review-stars">${stars}</div>
      </div>
      <div style="font-size:.72rem;letter-spacing:.1em;color:var(--gold);margin:.2rem 0;">${r.store}</div>
      <div class="review-text">${r.text}</div>
    </div>`);
  });
}

/* ══════════════ STAR RATING ══════════════ */
let currentRating = 0;
$('#starRating').on('click','i',function(){
  currentRating = parseInt($(this).data('val'));
  $('#starRating i').each(function(){
    const v = parseInt($(this).data('val'));
    $(this).toggleClass('active', v<=currentRating)
           .toggleClass('fa-regular', v>currentRating)
           .toggleClass('fa-solid',   v<=currentRating);
  });
});

/* ══════════════ SUBMIT FEEDBACK ══════════════ */
function submitFeedback(){
  const name  = $('#fbName').val().trim();
  const email = $('#fbEmail').val().trim();
  const store = $('#fbStore').val();
  const text  = $('#fbText').val().trim();
  if(!name||!email||!store||!text||!currentRating){
    showToast('Please fill all fields and select a rating.');
    return;
  }
  SAMPLE_REVIEWS.unshift({name,store,rating:currentRating,text});
  renderReviews();
  $('#fbName,#fbEmail,#fbText').val('');
  $('#fbStore').val('');
  currentRating = 0;
  $('#starRating i').removeClass('active fa-solid').addClass('fa-regular');
  showToast('Thank you for your feedback!');
}

/* ══════════════ TOAST ══════════════ */
function showToast(msg){
  const t = $('#toastMsg');
  t.text(msg).addClass('show');
  setTimeout(()=>t.removeClass('show'),2800);
}

/* ══════════════ SCROLL REVEAL ══════════════ */
function observeReveal(){
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting) $(e.target).addClass('visible'); });
  },{threshold:.12});
  document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));
}

/* ══════════════ NAVBAR SCROLL ══════════════ */
$(window).on('scroll',function(){
  if($(this).scrollTop()>60) $('#mainNav').addClass('scrolled');
  else $('#mainNav').removeClass('scrolled');

  // active link
  const pos = $(this).scrollTop()+100;
  $('section[id]').each(function(){
    const top=$(this).offset().top, bot=top+$(this).outerHeight();
    if(pos>=top&&pos<bot) $('nav .nav-link').removeClass('active').filter(`[href="#${this.id}"]`).addClass('active');
  });
});

/* ══════════════ PRELOADER ══════════════ */
$(window).on('load',function(){
  setTimeout(()=>$('#preloader').addClass('fade-out'),2400);
});

/* ══════════════ INIT ══════════════ */
$(document).ready(function(){
  renderProducts(PRODUCTS);
  renderSpecTable();
  renderDiscounts();
  renderLocations();
  renderReviews();
  observeReveal();
});
