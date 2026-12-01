// Data produk contoh: silakan ganti nama, harga, kategori, deskripsi, dan foto sesuai produk AGRIVA.
const products = [
{id:1,name:"Benih Cabai",category:"Benih & Bibit",price:25000,desc:"Benih cabai pilihan untuk budidaya di rumah maupun kebun.",img:"photo-1518977676601-b53f82aba655"},
{id:2,name:"Benih Tomat",category:"Benih & Bibit",price:22000,desc:"Benih tomat untuk pertumbuhan tanaman yang optimal.",img:"photo-1592841200221-a6898f307baa"},
{id:3,name:"Bibit Selada",category:"Benih & Bibit",price:18000,desc:"Bibit selada segar untuk kebun sayur Anda.",img:"photo-1540420773420-3366772f4999"},
{id:4,name:"Benih Kangkung",category:"Benih & Bibit",price:15000,desc:"Benih kangkung praktis untuk ditanam.",img:"photo-1518977676601-b53f82aba655"},
{id:5,name:"Pupuk Organik",category:"Pupuk",price:35000,desc:"Pupuk organik untuk membantu menyuburkan tanah.",img:"photo-1589923188900-85dae523342b"},
{id:6,name:"Pupuk NPK",category:"Pupuk",price:40000,desc:"Pupuk majemuk untuk mendukung pertumbuhan tanaman.",img:"photo-1589923188900-85dae523342b"},
{id:7,name:"Kompos Premium",category:"Pupuk",price:28000,desc:"Kompos untuk memperbaiki kualitas media tanam.",img:"photo-1589923188900-85dae523342b"},
{id:8,name:"Pupuk Cair",category:"Pupuk",price:32000,desc:"Nutrisi cair praktis untuk perawatan tanaman.",img:"photo-1605000797499-95a51c5269ae"},
{id:9,name:"Sekop Tanam",category:"Peralatan",price:45000,desc:"Sekop tangan untuk menggali dan memindahkan media tanam.",img:"photo-1416879595882-3373a0480b5b"},
{id:10,name:"Cangkul Mini",category:"Peralatan",price:65000,desc:"Peralatan praktis untuk pekerjaan kebun.",img:"photo-1599685315640-7ec6c1f5f2b5"},
{id:11,name:"Sprayer Elektrik",category:"Peralatan",price:450000,desc:"Alat semprot elektrik untuk membantu perawatan tanaman.",img:"photo-1599685315640-7ec6c1f5f2b5"},
{id:12,name:"Gembor Tanaman",category:"Peralatan",price:55000,desc:"Penyiram tanaman untuk kebutuhan sehari-hari.",img:"photo-1416879595882-3373a0480b5b"},
{id:13,name:"Pot Tanaman",category:"Perlengkapan",price:20000,desc:"Pot sederhana untuk tanaman hias dan sayuran.",img:"photo-1485955900006-10f4d324d411"},
{id:14,name:"Polybag Tanam",category:"Perlengkapan",price:15000,desc:"Polybag untuk pembibitan dan budidaya tanaman.",img:"photo-1416879595882-3373a0480b5b"},
{id:15,name:"Sarung Tangan Kebun",category:"Perlengkapan",price:30000,desc:"Melindungi tangan saat melakukan aktivitas berkebun.",img:"photo-1416879595882-3373a0480b5b"},
{id:16,name:"Selang Air",category:"Perlengkapan",price:85000,desc:"Selang fleksibel untuk membantu penyiraman.",img:"photo-1523348837708-15d4a09cfac2"},
{id:17,name:"Perangkap Serangga",category:"Perlindungan",price:18000,desc:"Perlengkapan untuk membantu pemantauan hama tanaman.",img:"photo-1500382017468-9049fed747ef"},
{id:18,name:"Jaring Pelindung",category:"Perlindungan",price:95000,desc:"Jaring pelindung untuk tanaman di area kebun.",img:"photo-1500382017468-9049fed747ef"},
{id:19,name:"Sprayer Manual",category:"Perlindungan",price:25000,desc:"Botol semprot praktis untuk perawatan tanaman.",img:"photo-1599685315640-7ec6c1f5f2b5"},
{id:20,name:"Media Tanam",category:"Pupuk",price:27000,desc:"Campuran media tanam untuk berbagai jenis tanaman.",img:"photo-1589923188900-85dae523342b"}
];
const productImage = id => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=700&q=80`;
const formatRupiah = value => new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(value);
