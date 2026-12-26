import { useSearchParams } from "react-router";
import { TYPE_NAMES } from "./pokeApi.js";

const SORT_OPTIONS = ["number", "number-desc", "name", "name-desc"];

const defaults = { q: "", type: "All", sort: "number", page: "1", view: "grid" };

export default function useFilters() {
  const [params, setParams] = useSearchParams();

  const type = params.get("type");
  const sort = params.get("sort");
  const page = Number(params.get("page"));

  function updateFilters(changes, replace = false) {
    setParams(
      (current) => {
        const next = new URLSearchParams(current);
        const allChanges = "page" in changes || "view" in changes ? changes : { ...changes, page: "1" };

        for (const [name, value] of Object.entries(allChanges)) {
          if (String(value) === defaults[name]) {
            next.delete(name);
          } else {
            next.set(name, value);
          }
        }

        return next;
      },
      { replace, preventScrollReset: true }
    );
  }

  function clearFilters() {
    updateFilters({ q: "", type: "All", sort: "number" });
  }

  return {
    query: params.get("q") ?? "",
    type: TYPE_NAMES.includes(type) ? type : "All",
    sortBy: SORT_OPTIONS.includes(sort) ? sort : "number",
    page: Number.isInteger(page) && page > 0 ? page : 1,
    view: params.get("view") === "list" ? "list" : "grid",
    updateFilters,
    clearFilters,
  };
}
