import { CATEGORIES, PRODUCTS } from "../data/products.ts";
import { createElement } from "../utils.ts";
import {
  resetFilterState,
  setDefaultLimits,
  setFilterState,
  subscribeFilters,
  type SortOrder,
} from "../store.ts";;

const main = document.querySelector(".main");

export function renderFilterElements() {
  const filters = createElement("div", "", "filters");
  const selectCategory = createElement("select", "category", "")  as HTMLSelectElement;

  main?.append(filters);
  //categories
  const options = CATEGORIES.map((category) => {
    const option = createElement("option", "", "");
    option.setAttribute("value", category.toLowerCase());
    option.textContent = category;
    return option;
  });

  selectCategory.append(...options);
  //search
  const search = createElement("input", "search", "") as HTMLInputElement;
  search.type = "search";
  search.placeholder = "search by name";

  //sort by price
  const sortSelect = createElement("select", "sort", "") as HTMLSelectElement;
  const sortOptions = ["default", "price-asc", "price-desc"].map((el) => {
    const option = createElement("option", "", "");
    option.setAttribute("value", el.toLowerCase());
    option.textContent = el;
    return option;
  });
  sortSelect.append(...sortOptions)

  //price range
  const prices = PRODUCTS.map((p) => p.price);
  const minLimit = Math.min(...prices);
  const maxLimit = Math.max(...prices);

  const minRange = createElement("input", "range-min", "") as HTMLInputElement;
  minRange.type = "range";
  minRange.min = String(minLimit);
  minRange.max = String(maxLimit);
  minRange.value = String(minLimit);

  const maxRange = createElement("input", "range-max", "") as HTMLInputElement;
  maxRange.type = "range";
  maxRange.min = String(minLimit);
  maxRange.max = String(maxLimit);
  maxRange.value = String(maxLimit);

  const priceLabel = createElement("span", "", "filters__price-label");
  priceLabel.textContent = `Price: ${minLimit} — ${maxLimit}`;

  //button reset
  const resetBtn = createElement("button", "reset", "filters__reset") as HTMLButtonElement;
  resetBtn.type = "button";
  resetBtn.textContent = "Reset";

  setFilterState({ minPrice: minLimit, maxPrice: maxLimit });

  //event listeners
  selectCategory.addEventListener("change", () => {
    setFilterState({ category: selectCategory.value });
  });

  search.addEventListener("input", () => {
    setFilterState({ search: search.value });
  });

  sortSelect.addEventListener("change", () => {
    setFilterState({ sort: sortSelect.value as SortOrder });
  });

  minRange.addEventListener("input", () => {
    let minVal = Number(minRange.value);
    const maxVal = Number(maxRange.value);

    if (minVal > maxVal) {
      minVal = maxVal;
      minRange.value = String(minVal);
    }

    priceLabel.textContent = `Price: ${minVal} — ${maxVal}`;
    setFilterState({ minPrice: minVal });
  });

  maxRange.addEventListener("input", () => {
    const minVal = Number(minRange.value);
    let maxVal = Number(maxRange.value);

    if (maxVal < minVal) {
      maxVal = minVal;
      maxRange.value = String(maxVal);
    }
    priceLabel.textContent = `Price: ${minVal} — ${maxVal}`;
    setFilterState({ maxPrice: maxVal });
  });

  resetBtn.addEventListener("click", () => {
    resetFilterState();
  });

  subscribeFilters((state) => {
    selectCategory.value = state.category;
    search.value = state.search;
    sortSelect.value = state.sort;
    minRange.value = String(state.minPrice);
    maxRange.value = String(state.maxPrice);
    priceLabel.textContent = `Price: ${state.minPrice} — ${state.maxPrice}`;
  });

  filters.append(
    selectCategory,
    search,
    sortSelect,
    priceLabel,
    minRange,
    maxRange,
    resetBtn);
  main?.append(filters);
}
