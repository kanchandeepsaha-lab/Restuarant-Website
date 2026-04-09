let cart = [];
let total = 0;

function goToMenu() {
  window.location.href = "menu.html";
}

function addToCart(item, price) {
  cart.push(item);
  total += price;

  document.getElementById("cart").innerHTML += `<li>${item} - ₹${price}</li>`;
  document.getElementById("total").innerText = total;
}