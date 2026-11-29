import "./style.css";
import {renderFilterElements} from "./ui/filters";
import {renderCatalog} from "./ui/catalog";

if (window.location.href.includes("catalog")) {
  renderFilterElements()
  renderCatalog()
}
