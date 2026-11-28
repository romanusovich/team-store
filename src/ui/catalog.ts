import { PRODUCTS } from "../data/products.ts";
import { createElement } from "../utils.ts";
import { getFilterProducts } from "../catalog/catalog.ts";
import { getFilterState, subscribeFilters, type FilterState } from "../store.ts";
import {addItem} from '../cart/cart.ts'

const main = document.querySelector(".main");

export function renderCatalog() {
  const products = createElement("ul", "", "products");
  main?.append(products);
  
  function updateList(filters: FilterState) {
    const filtered = getFilterProducts(PRODUCTS, filters);

    if (filtered.length === 0) {
      const emptyMessage = createElement("li", "", "products__empty");
      emptyMessage.textContent = "Nothing found. Try changing the filter settings.";
      products.replaceChildren(emptyMessage);
      return;
    }

    const prodList = filtered.map((product) => {
      const item = createElement("li", product.id.toString(), "products__item");
      const img = createElement("img", "", "products__img") as HTMLImageElement;
      img.src = product.imageUrl;
      img.alt = product.name;

      const title = createElement("h3", "", "products__title");
      title.textContent = product.name;

      const price = createElement("span", "", "products__price");
      price.textContent = product.price.toString();

      const button = createElement("button", "add-card", "products__btn");
      button.textContent = "add to card";
      button.addEventListener("click", () => {
        addItem(product)
      });

      item.append(img, title, price, button);
      return item;
    });

    products.replaceChildren(...prodList);
  }

  
  updateList(getFilterState());
  subscribeFilters(updateList);
}
