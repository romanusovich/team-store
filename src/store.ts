export type SortOrder = "default" | "price-asc" | "price-desc";

export interface FilterState {
  search: string;
  category: string;
  minPrice: number;
  maxPrice: number;
  sort: SortOrder;
}

type Listener = (state: FilterState) => void;

const defaultState: FilterState = {
  search: "",
  category: "all",
  minPrice: 0,
  maxPrice: Infinity,
  sort: "default",
};

const state: FilterState = { ...defaultState };

const listeners: Listener[] = [];

export function getFilterState(): FilterState {
  return { ...state };
}

export function setDefaultLimits(minPrice: number, maxPrice: number) {
  defaultState.minPrice = minPrice;
  defaultState.maxPrice = maxPrice;
  setFilterState({ minPrice, maxPrice });
}

export function setFilterState(patch: Partial<FilterState>) {
  Object.assign(state, patch);
  listeners.forEach((listener) => listener(getFilterState()));
}

export function resetFilterState() {
  Object.assign(state, defaultState);
  listeners.forEach((listener) => listener(getFilterState()));
}

export function subscribeFilters(listener: Listener) {
  listeners.push(listener);
}