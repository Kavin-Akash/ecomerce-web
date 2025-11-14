
function validateLogin(){alert("Login Successful!");return false;}
function validateRegister(){alert("Registered Successfully!");return false;}

function getWishlist(){return JSON.parse(localStorage.getItem('wishlist')||'[]')}
function addToWishlist(i){let l=getWishlist();l.push(i);localStorage.setItem('wishlist',JSON.stringify(l));alert('Added to Wishlist')}
function loadWishlist(){let ul=document.getElementById('wishlistItems');getWishlist().forEach(i=>{let li=document.createElement('li');li.textContent=i;ul.appendChild(li);});}

function getOrders(){return JSON.parse(localStorage.getItem('orders')||'[]')}
function addToOrders(i){let l=getOrders();l.push(i);localStorage.setItem('orders',JSON.stringify(l));alert('Order Placed')}
function loadOrders(){let ul=document.getElementById('orderItems');getOrders().forEach(i=>{let li=document.createElement('li');li.textContent=i;ul.appendChild(li);});}
