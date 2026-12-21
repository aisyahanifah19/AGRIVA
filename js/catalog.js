let cart=JSON.parse(localStorage.getItem("agriva-cart")||"[]");
let activeCategory="Semua Produk";
const catalogCategories=["Semua Produk","Benih & Bibit","Pupuk","Peralatan","Perlindungan","Perlengkapan"];
const filterBox=document.getElementById("category-filters");
filterBox.innerHTML=catalogCategories.map(c=>`<button class="filter-btn ${c===activeCategory?"active":""}" data-category="${c}">${c}</button>`).join("");
filterBox.addEventListener("click",e=>{const b=e.target.closest("button[data-category]");if(!b)return;activeCategory=b.dataset.category;filterBox.querySelectorAll("button").forEach(x=>x.classList.toggle("active",x===b));renderProducts();});
const search=document.getElementById("product-search"),sort=document.getElementById("sort-products");
search.addEventListener("input",renderProducts);sort.addEventListener("change",renderProducts);
function renderProducts(){let list=products.filter(p=>(activeCategory==="Semua Produk"||p.category===activeCategory)&&(`${p.name} ${p.desc} ${p.category}`).toLowerCase().includes(search.value.toLowerCase()));if(sort.value==="low")list.sort((a,b)=>a.price-b.price);if(sort.value==="high")list.sort((a,b)=>b.price-a.price);if(sort.value==="name")list.sort((a,b)=>a.name.localeCompare(b.name));document.getElementById("product-count").textContent=`${list.length} products`;document.getElementById("catalog-products").innerHTML=list.map(p=>`<article class="product-card"><div class="product-photo"><img src="${productImage(p.img)}" alt="${p.name}"></div><div class="product-info"><span class="product-category">${p.category}</span><h3>${p.name}</h3><p>${p.desc}</p><div class="product-buy"><strong>${formatRupiah(p.price)}</strong><button class="add-btn" data-add="${p.id}" aria-label="Tambah ${p.name}">+</button></div></div></article>`).join("")||'<p class="empty-state">Produk tidak ditemukan.</p>';}
document.getElementById("catalog-products").addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(!b)return;const id=Number(b.dataset.add),item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});saveCart();openCart();});
function saveCart(){localStorage.setItem("agriva-cart",JSON.stringify(cart));renderCart();}
function renderCart(){document.getElementById("cart-count").textContent=cart.reduce((s,x)=>s+x.qty,0);document.getElementById("cart-items").innerHTML=cart.map(x=>{const p=products.find(y=>y.id===x.id);return `<div class="cart-item"><img src="${productImage(p.img)}" alt="${p.name}"><div class="cart-item-info"><strong>${p.name}</strong><span>${formatRupiah(p.price)}</span><div class="qty-control"><button data-qty="${p.id}" data-delta="-1">−</button><span>${x.qty}</span><button data-qty="${p.id}" data-delta="1">+</button><button class="remove-item" data-remove="${p.id}">Hapus</button></div></div></div>`}).join("")||'<p class="empty-state">Keranjang masih kosong. Yuk pilih produk!</p>';document.getElementById("cart-total").textContent=formatRupiah(cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0));}
document.getElementById("cart-items").addEventListener("click",e=>{const q=e.target.closest("[data-qty]");const r=e.target.closest("[data-remove]");if(q){const item=cart.find(x=>x.id===Number(q.dataset.qty));item.qty+=Number(q.dataset.delta);if(item.qty<=0)cart=cart.filter(x=>x!==item);}if(r)cart=cart.filter(x=>x.id!==Number(r.dataset.remove));saveCart();});
const drawer=document.getElementById("cart-drawer"),backdrop=document.getElementById("cart-backdrop");
function openCart(){drawer.classList.add("open");backdrop.classList.add("show");}function closeCart(){drawer.classList.remove("open");backdrop.classList.remove("show");}
document.getElementById("cart-open").addEventListener("click",openCart);document.getElementById("cart-close").addEventListener("click",closeCart);backdrop.addEventListener("click",closeCart);
const checkoutModal = document.getElementById("checkout-modal");

document.getElementById("checkout-button").addEventListener("click", () => {
    if (!cart.length) {
        alert("Keranjang masih kosong.");
        return;
    }

    checkoutModal.classList.add("show");
});

document.getElementById("checkout-close").addEventListener("click", () => {
    checkoutModal.classList.remove("show");
});

document.getElementById("checkout-form").addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("customer-name").value.trim();
    const phone = document.getElementById("customer-phone").value.trim();
    const address = document.getElementById("customer-address").value.trim();

    if (!name || !phone || !address) return;

    const lines = cart.map(x => {
        const p = products.find(y => y.id === x.id);
        return `- ${p.name} x${x.qty} = ${formatRupiah(p.price * x.qty)}`;
    }).join("\n");

    const total = cart.reduce((s, x) =>
        s + products.find(p => p.id === x.id).price * x.qty, 0
    );

    const msg = `Halo AGRIVA, saya ingin memesan:

Nama: ${name}
Nomor WhatsApp: ${phone}
Alamat: ${address}

Detail Pesanan:
${lines}

Total: ${formatRupiah(total)}

Mohon konfirmasi pesanan saya. Terima kasih.`;

    window.open(
        `https://wa.me/6288210152228?text=${encodeURIComponent(msg)}`,
        "_blank"
    );
});("click",()=>{if(!cart.length){alert("Keranjang masih kosong.");return;}const name=prompt("Masukkan nama penerima pesanan:");if(!name)return;const address=prompt("Masukkan alamat pengiriman:");if(!address)return;const lines=cart.map(x=>{const p=products.find(y=>y.id===x.id);return `- ${p.name} x${x.qty} = ${formatRupiah(p.price*x.qty)}`}).join("\n");const total=cart.reduce((s,x)=>s+products.find(p=>p.id===x.id).price*x.qty,0);const msg=`Halo AGRIVA, saya ingin memesan:\nNama: ${name}\nAlamat: ${address}\n\n${lines}\n\nTotal: ${formatRupiah(total)}\nMohon konfirmasi pesanan saya. Terima kasih.`;window.open(`https://wa.me/6288210152228?text=${encodeURIComponent(msg)}`,"_blank");});
renderProducts();renderCart();
