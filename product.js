document.addEventListener("DOMContentLoaded",()=>{
const id=new URLSearchParams(location.search).get("id"),g=getGem(id),el=document.getElementById("product-detail");
if(!g){el.innerHTML=`<div class="empty"><h2>Gemstone not found</h2><a class="btn btn-gold" href="shop.html">Back to Shop</a></div>`;return}
const wished=getWishlist().includes(g.id);
el.innerHTML=`<div class="product-detail"><div class="product-gallery"><img src="${g.image}" alt="${g.name}"></div><div class="product-info-large">
<p class="eyebrow">${g.category}</p><h1>${g.name}</h1><div class="large-price">${money(g.price)}</div><p class="description">${g.description}</p>
<div class="specs">${[["Carat",g.carat+" ct"],["Colour",g.color],["Clarity",g.clarity],["Cut",g.cut],["Treatment",g.treatment],["Origin",g.origin],["Certificate",g.certificate],["Stock",g.stock>0?"Available":"Sold out"]].map(s=>`<div class="spec"><span>${s[0]}</span><strong>${s[1]}</strong></div>`).join("")}</div>
<div class="certificate-box"><strong>Certificate information</strong><p>Certificate reference: ${g.certificate}. Request a copy or independent verification before purchase for high-value stones.</p></div>
<div class="detail-actions"><button class="btn btn-gold" data-add="${g.id}">Add to Cart</button><button class="btn btn-dark" onclick="toggleWishlist(${g.id})">${wished?"♥ Saved":"♡ Save to Wishlist"}</button><a class="btn btn-outline" target="_blank" href="https://wa.me/${SITE_CONFIG.whatsapp.number}?text=${encodeURIComponent("Hello Ceylon Gems, I am interested in: "+g.name+" ("+g.carat+" ct)")}" >Ask on WhatsApp</a></div>
<p style="margin-top:18px;color:#888;font-size:12px">SKU: CG-${String(g.id).padStart(4,"0")}</p></div></div>`;
});
