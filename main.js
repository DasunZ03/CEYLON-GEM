function headerHTML(){
return `<header class="site-header" id="header"><div class="container nav">
<a class="logo" href="index.html">CEYLON<span>GEMS</span></a>
<button class="menu-btn" id="menu-btn" aria-label="Menu">☰</button>
<nav class="nav-links" id="nav-links">
<a href="index.html">Home</a><a href="shop.html">Shop</a><a href="gem-guide.html">Gem Guide</a><a href="about.html">About</a><a href="contact.html">Contact</a>
</nav>
<div class="nav-actions"><a class="hide-mobile" href="wishlist.html">♡</a><a class="cart-pill" href="cart.html">Cart <span id="cart-count">0</span></a></div>
</div></header>`;
}
function footerHTML(){
return `<footer class="footer"><div class="container footer-grid">
<div><h2>CEYLON<span>GEMS</span></h2><p>Premium Sri Lankan gemstone catalogue and order enquiry experience.</p></div>
<div><h3>Shop</h3><a href="shop.html">All Gems</a><a href="shop.html?category=Blue%20Sapphire">Blue Sapphire</a><a href="shop.html?category=Padparadscha">Padparadscha</a><a href="shop.html?category=Cat's%20Eye">Cat's Eye</a></div>
<div><h3>Explore</h3><a href="gem-guide.html">Gem Guide</a><a href="about.html">About</a><a href="wishlist.html">Wishlist</a><a href="contact.html">Contact</a></div>
<div><h3>Contact</h3><p>${SITE_CONFIG.whatsapp.display}</p><p>hello@ceylongems.com</p><p>Sri Lanka</p></div>
</div><div class="footer-bottom">© 2026 Ceylon Gems. Demo storefront — replace sample data before launch.</div></footer>`;
}
function renderProductCard(g){
const wished=getWishlist().includes(g.id);
return `<article class="product-card">
<a class="product-image" href="product.html?id=${g.id}"><img src="${g.image}" alt="${g.name}" loading="lazy">${g.featured?'<span class="product-badge">FEATURED</span>':''}
<button class="wishlist-btn ${wished?'active':''}" data-wish="${g.id}" onclick="event.preventDefault();toggleWishlist(${g.id})">♡</button></a>
<div class="product-info"><p class="product-category">${g.category}</p><h3>${g.name}</h3><p class="product-meta">${g.carat} ct · ${g.color}</p>
<div class="product-bottom"><span class="product-price">${money(g.price)}</span><button class="small-btn" data-add="${g.id}">Add to Cart</button></div></div></article>`;
}
function renderProductGrid(id,list){const el=document.getElementById(id);if(el)el.innerHTML=list.map(renderProductCard).join("")||`<div class="empty"><h2>No gemstones found</h2><p>Try another filter.</p></div>`;}
function showToast(text){const old=document.querySelector(".toast");if(old)old.remove();const t=document.createElement("div");t.className="toast";t.textContent=text;document.body.appendChild(t);setTimeout(()=>t.remove(),2200);}
function getWishlist(){try{return JSON.parse(localStorage.getItem("ceylonWishlist")||"[]")}catch{return[]}}
function saveWishlist(x){localStorage.setItem("ceylonWishlist",JSON.stringify(x))}
function toggleWishlist(id){let x=getWishlist();if(x.includes(Number(id))){x=x.filter(i=>i!==Number(id));showToast("Removed from wishlist")}else{x.push(Number(id));showToast("Saved to wishlist")}saveWishlist(x);document.querySelectorAll(`[data-wish="${id}"]`).forEach(b=>b.classList.toggle("active",x.includes(Number(id))));}
function renderWishlist(){const ids=getWishlist();renderProductGrid("wishlist-products",gems.filter(g=>ids.includes(g.id)));}
document.addEventListener("DOMContentLoaded",()=>{
document.getElementById("site-header")?.insertAdjacentHTML("afterbegin",headerHTML());
document.getElementById("site-footer")?.insertAdjacentHTML("afterbegin",footerHTML());
const header=document.getElementById("header");window.addEventListener("scroll",()=>header?.classList.toggle("scrolled",scrollY>30));
document.getElementById("menu-btn")?.addEventListener("click",()=>header.classList.toggle("mobile-open"));
document.body.addEventListener("click",e=>{const b=e.target.closest("[data-add]");if(b){addToCart(Number(b.dataset.add));}});
});
