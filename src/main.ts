import "./style.css";
import {renderFilterElements} from "./ui/filters";
import {renderCatalog} from "./ui/catalog";
import {getItems} from './cart/cart'

const cartCount = document.getElementById('header__cart-count');
if (cartCount) {
  cartCount.textContent = String(getItems().reduce((acc, el) => acc + el.quantity, 0));
}

if (window.location.href.includes("catalog")) {
  renderFilterElements()
  renderCatalog()
}

if (window.location.href.includes("cart")) {
  
}
