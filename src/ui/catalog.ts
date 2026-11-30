import { PRODUCTS, type Product } from "../data/products.ts";
import { createElement } from "../utils.ts";
import { getFilterProducts } from "../catalog/catalog.ts";
import {
  getFilterState,
  subscribeFilters,
  type FilterState,
} from "../store.ts";
import { addItem } from "../cart/cart.ts";

const main = document.querySelector(".main");

export function renderCatalog() {
  const products = createElement("ul", "", "products");
  main?.append(products);

  function updateList(filters: FilterState) {
    const filtered = getFilterProducts(PRODUCTS, filters);

    if (filtered.length === 0) {
      const emptyMessage = createElement("li", "", "products__empty");
      emptyMessage.textContent =
        "Nothing found. Try changing the filter settings.";
      products.replaceChildren(emptyMessage);
      return;
    }

    const prodList = filtered.map((product) => {
      const item = createElement("li", product.id.toString(), "products__item");
      const openDetails = (): void => {
        document.body.append(createModal(product));
        document.body.style.overflow = "hidden";
      };
      const img = createElement("img", "", "products__img") as HTMLImageElement;
      img.src = product.imageUrl;
      img.alt = product.name;

      const title = createElement("h3", "", "products__title");
      title.textContent = product.name;

      const price = createElement("span", "", "products__price");
      price.textContent = "$ " + product.price.toString();

      item.addEventListener("click", (evt) => {
        if(evt.target === item || evt.target === img || evt.target === title || evt.target === price) {
          openDetails()
        }
      });

      const button = createElement("button", "add-card", "products__btn");
      button.textContent = "add to card";
      button.addEventListener("click", (evt) => {
        if (evt.target === button) {
          addItem(product);
        }
      });

      item.append(img, title, price, button);
      return item;
    });

    products.replaceChildren(...prodList);
  }

  updateList(getFilterState());
  subscribeFilters(updateList);
}

function createModal(product: Product) {
  const overlay = createElement("div", "", "modal-overlay");
  const modal = createElement("div", "", "modal-content");

  const img = createElement("img", "", "products__img") as HTMLImageElement;
  img.src = product.imageUrl;
  img.alt = product.name;

  const title = createElement("h3", "", "products__title");
  title.textContent = product.name;

  const text = createElement("p", "", "products__text");
  text.textContent = product.description;

  const price = createElement("span", "", "products__price");
  price.textContent = product.price.toString() + " $";

  const closeBtn = createElement("button", "close-modal", "close__btn");
  closeBtn.textContent = "Close";
  closeBtn.addEventListener("click", () => overlay.remove());

  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) {
      overlay.remove();
    }
  });
  
  modal.append(img, title, text, price, closeBtn);
  overlay.append(modal);

  return overlay;
}
