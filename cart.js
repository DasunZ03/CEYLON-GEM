const CART_KEY="ceylonCart";
function getCart(){try{return JSON.parse(localStorage.getItem(CART_KEY)||"[]")}catch{return[]}}
function saveCart(c){localStorage.setItem(CART_KEY,JSON.stringify(c));updateCartCount();}
function updateCartCount(){const n=getCart().reduce((s,i)=>s+i.quantity,0);document.querySelectorAll("#cart-count").forEach(e=>e.textContent=n)}
function addToCart(id){const g=getGem(id);if(!g)return;let c=getCart(),item=c.find(i=>i.id===g.id);if(item)item.quantity++;else c.push({id:g.id,quantity:1});saveCart(c);showToast(`${g.name} added to cart`)}
function changeQty(id,delta){let c=getCart(),i=c.find(x=>x.id===Number(id));if(!i)return;i.quantity+=delta;if(i.quantity<=0)c=c.filter(x=>x.id!==Number(id));saveCart(c);renderCartPage()}
function removeFromCart(id){saveCart(getCart().filter(x=>x.id!==Number(id)));renderCartPage()}
function cartDetails(){return getCart().map(i=>{const g=getGem(i.id);return g?{...g,quantity:i.quantity,total:g.price*i.quantity}:null}).filter(Boolean)}
function cartTotals(){const items=cartDetails(),subtotal=items.reduce((s,i)=>s+i.total,0),shipping=subtotal===0?0:(subtotal>=100000?0:1500);return{items,subtotal,shipping,total:subtotal+shipping}}
function renderCartPage(){
const el=document.getElementById("cart-page");if(!el)return;const {items,subtotal,shipping,total}=cartTotals();
if(!items.length){el.innerHTML=`<div class="empty"><h2>Your cart is empty</h2><p>Explore our gemstone collection and save your favourites.</p><a class="btn btn-gold" href="shop.html">Explore Gems</a></div>`;return;}
el.innerHTML=`<div>${items.map(i=>`<div class="cart-row"><img src="${i.image}" alt="${i.name}"><div><p class="product-category">${i.category}</p><h3>${i.name}</h3><p>${money(i.price)}</p><div class="qty"><button onclick="changeQty(${i.id},-1)">−</button><span>${i.quantity}</span><button onclick="changeQty(${i.id},1)">+</button></div></div><strong class="row-price">${money(i.total)}</strong><button class="remove-btn" onclick="removeFromCart(${i.id})">Remove</button></div>`).join("")}</div>
<div class="summary-card" style="max-width:470px;margin:35px 0 0 auto"><div class="summary-line"><span>Subtotal</span><strong>${money(subtotal)}</strong></div><div class="summary-line"><span>Shipping</span><strong>${shipping?money(shipping):"FREE"}</strong></div><div class="summary-line summary-total"><span>Total</span><strong>${money(total)}</strong></div><a class="btn btn-gold" href="checkout.html">Proceed to Checkout</a></div>`;
}
document.addEventListener("DOMContentLoaded",()=>{updateCartCount();renderCartPage()});
