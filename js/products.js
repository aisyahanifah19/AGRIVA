// Data produk contoh: silakan ganti nama, harga, kategori, deskripsi, dan foto sesuai produk AGRIVA.
const products = [
{id:1,name:"Benih Cabai",category:"Benih & Bibit",price:25000,desc:"Benih cabai pilihan untuk budidaya di rumah maupun kebun.",img:"images/benih cabai.jpg", bestSeller:true},
{id:2,name:"Benih Tomat",category:"Benih & Bibit",price:22000,desc:"Benih tomat untuk pertumbuhan tanaman yang optimal.",img:"images/benih tomat.jpg"},
{id:3,name:"Bibit Selada",category:"Benih & Bibit",price:18000,desc:"Bibit selada segar untuk kebun sayur Anda.",img:"images/benih selada.jpg"},
{id:4,name:"Benih Kangkung",category:"Benih & Bibit",price:15000,desc:"Benih kangkung praktis untuk ditanam.",img:"images/benih kangkung.jpg"},
{id:5,name:"Pupuk Organik",category:"Pupuk",price:35000,desc:"Pupuk organik untuk membantu menyuburkan tanah.",img:"images/pupuk organik.jpg", bestSeller: true},
{id:6,name:"Pupuk NPK",category:"Pupuk",price:40000,desc:"Pupuk majemuk untuk mendukung pertumbuhan tanaman.",img:"images/pupuk npk.jpg"},
{id:7,name:"Kompos Premium",category:"Pupuk",price:28000,desc:"Kompos untuk memperbaiki kualitas media tanam.",img:"images/kompos.jpg"},
{id:8,name:"Pupuk Cair",category:"Pupuk",price:32000,desc:"Nutrisi cair praktis untuk perawatan tanaman.",img:"images/pupuk cair.jpg"},
{id:9,name:"Sekop Tanam",category:"Peralatan",price:45000,desc:"Sekop tangan untuk menggali dan memindahkan media tanam.",img:"images/sekop.jpg",bestSeller:true},
{id:10,name:"Cangkul Mini",category:"Peralatan",price:65000,desc:"Peralatan praktis untuk pekerjaan kebun.",img:"images/cangkul-mini.jpg"},
{id:11,name:"Sprayer Elektrik",category:"Peralatan",price:450000,desc:"Alat semprot elektrik untuk membantu perawatan tanaman.",img:"images/sprayer-elektrik.jpg"},
{id:12,name:"Gembor Tanaman",category:"Peralatan",price:55000,desc:"Penyiram tanaman untuk kebutuhan sehari-hari.",img:"images/gembor.jpg"},
{id:13,name:"Pot Tanaman",category:"Perlengkapan",price:20000,desc:"Pot sederhana untuk tanaman hias dan sayuran.",img:"images/pot.jpg"},
{id:14,name:"Polybag Tanam",category:"Perlengkapan",price:15000,desc:"Polybag untuk pembibitan dan budidaya tanaman.",img:"images/polibag.jpg"},
{id:15,name:"Sarung Tangan Kebun",category:"Perlengkapan",price:30000,desc:"Melindungi tangan saat melakukan aktivitas berkebun.",img:"images/sarung-tangan.jpg"},
{id:16,name:"Selang Air",category:"Perlengkapan",price:85000,desc:"Selang fleksibel untuk membantu penyiraman.",img:"images/selang air.jpg"},
{id:17,name:"Perangkap Serangga",category:"Perlindungan",price:18000,desc:"Perlengkapan untuk membantu pemantauan hama tanaman.",img:"images/perangkap serangga.jpg"},
{id:18,name:"Jaring Pelindung",category:"Perlindungan",price:95000,desc:"Jaring pelindung untuk tanaman di area kebun.",img:"images/jaring pelindung.jpg"},
{id:19,name:"Sprayer Manual",category:"Perlindungan",price:25000,desc:"Botol semprot praktis untuk perawatan tanaman.",img:"images/sprayer-manual.jpg"},
{id:20,name:"Media Tanam",category:"Pupuk",price:27000,desc:"Campuran media tanam untuk berbagai jenis tanaman.",img:"images/media-tanam.jpg"}
];
const productImage = id =>id;
const formatRupiah = value => new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(value);
