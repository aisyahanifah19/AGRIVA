const page = document.body.dataset.page;
document.querySelectorAll(".main-nav a").forEach(a => { if(a.dataset.link===page) a.classList.add("active"); });
const menuToggle=document.getElementById("menu-toggle");
if(menuToggle) menuToggle.addEventListener("click",()=>document.getElementById("main-nav").classList.toggle("open"));
const headerCart=document.getElementById("header-cart");
if(headerCart) headerCart.addEventListener("click",()=>location.href="catalog.html");
const categories = [
  {name:"Seeds & Seedlings", cat:"Benih & Bibit", img:"images/seed-seeding.jpg"},
  {name:"Fertilizers", cat:"Pupuk", img:"images/fertilizer.jpg"},
  {name:"Tools & Equipment", cat:"Peralatan", img:"images/tools-equipment.jpg"},
  {name:"Plant Protection", cat:"Perlindungan", img:"images/plant-protect.jpg"},
  {name:"Gardening Supplies", cat:"Perlengkapan", img:"images/gardening-suplies.jpg"},
  {name:"Pots & Polybags", cat:"Perlengkapan", img:"images/pot.jpg"},
  {name:"Growing Media", cat:"Pupuk", img:"images/media-tanam.jpg"},
  {name:"Watering & Irrigation", cat:"Perlengkapan", img:"images/selang air.jpg"},
  {name:"Harvesting Tools", cat:"Peralatan", img:"images/cangkul-mini.jpg"}
];
const imgUrl = id => {
  if (id.startsWith("photo-")) {
    return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;
  }
  return id;
};
const homeCats=document.getElementById("home-categories");
if(homeCats) homeCats.innerHTML=categories.map(c=>`<a class="category-card" href="catalog.html"><img src="${imgUrl(c.img)}" alt="${c.name}"><span>${c.name}</span></a>`).join("");;
const bestSellers = document.getElementById("best-seller-products");

if (bestSellers && typeof products !== "undefined") {
  bestSellers.innerHTML = products
    .filter(p => p.bestSeller === true)
    .slice(0, 3)
    .map(p => `
      <a class="mini-product best-seller-card" href="catalog.html">
        <div class="best-seller-image">
          <img src="${productImage(p.img)}" alt="${p.name}">
          <span class="best-seller-badge">
  <span class="badge-medal">★</span>
  <span>BEST<br>SELLER</span>
</span>
        </div>
        <div class="best-seller-info">
          <h3>${p.name}</h3>
          <strong>${formatRupiah(p.price)}</strong>
        </div>
      </a>
    `).join("");
}

const articles=[
{title:"Mengenal Pertanian Modern di Era Digital",date:"10 Nov 2026",category:"Pertanian Modern",desc:"Teknologi dan inovasi membuka banyak peluang untuk kegiatan pertanian yang lebih efektif.",img:"photo-1500382017468-9049fed747ef"},
{title:"Tips Memilih Pupuk yang Tepat",date:"02 Nov 2026",category:"Tips Pertanian",desc:"Kenali kebutuhan tanaman dan kondisi tanah sebelum menentukan jenis pupuk.",img:"photo-1589923188900-85dae523342b"},
{title:"Cara Merawat Tanaman di Rumah",date:"25 Okt 2026",category:"Berkebun",desc:"Mulai dari penyiraman hingga pencahayaan, rawat tanaman dengan langkah sederhana.",img:"photo-1485955900006-10f4d324d411"},
{title:"Inovasi Teknologi untuk Pertanian",date:"16 Okt 2026",category:"Inovasi",desc:"Berbagai alat dan pendekatan baru membantu petani mengelola lahan.",img:"photo-1581091226825-a6a2a5aee158"},,
{title:"Pentingnya Pertanian Berkelanjutan",date:"08 Okt 2026",category:"Lingkungan",desc:"Praktik berkelanjutan menjaga produktivitas sekaligus kelestarian lingkungan.",img:"photo-1501004318641-b39e6451bec6"},
{title:"Membuat Kebun Kecil di Rumah",date:"30 Sep 2026",category:"Berkebun",desc:"Manfaatkan ruang sederhana untuk mulai menanam sayuran dan tanaman favorit.",img:"photo-1416879595882-3373a0480b5b"}];
const articleGrid=document.getElementById("article-grid");
if(articleGrid) articleGrid.innerHTML=articles.map((a,i)=>`<article class="article-card"><img src="https://images.unsplash.com/${a.img}?auto=format&fit=crop&w=900&q=80" alt="${a.title}"><div class="article-body"><span class="article-date">${a.date} · ${a.category}</span><h3>${a.title}</h3><p>${a.desc}</p><a href="article-detail.html?id=${i}" class="text-link">Read More →</a></div></article>`).join("");
const newsletter=document.getElementById("newsletter-form");
if(newsletter) newsletter.addEventListener("submit",e=>{e.preventDefault();document.getElementById("newsletter-feedback").textContent="Terima kasih sudah berlangganan!";newsletter.reset();});
const contactForm=document.getElementById("contact-form");
if(contactForm) contactForm.addEventListener("submit",e=>{e.preventDefault();const d=new FormData(contactForm);const msg=`Halo AGRIVA, saya ${d.get("name")}. Email: ${d.get("email")||"-"}. Pesan: ${d.get("message")}`;window.open(`https://wa.me/6288210152228?text=${encodeURIComponent(msg)}`,"_blank");});
