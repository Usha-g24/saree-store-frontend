
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, X } from "lucide-react";
import { products, categories } from "../data/products";
import ProductGrid from "../components/ProductGrid";
import "./Shop.css";

// Colours come from the products themselves, so every saree can be filtered
const colours = [...new Set(products.map((item) => item.color))].sort();

export default function Shop() {
  const [params] = useSearchParams();

  const [search, setSearch] = useState(params.get("search") || "");
  const [category, setCategory] = useState(
    params.get("category") || "All"
  );
  const [colour, setColour] = useState("All");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState("featured");
  const [filtersOpen, setFiltersOpen] = useState(false);

  // Keep the filters in step with the address bar (navbar category links and search)
  useEffect(() => {
    setSearch(params.get("search") || "");
    setCategory(params.get("category") || "All");
  }, [params]);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search by name, category and colour
    if (search.trim()) {
      const query = search.trim().toLowerCase();

      result = result.filter((item) =>
        `${item.name} ${item.category} ${item.color}`
          .toLowerCase()
          .includes(query)
      );
    }

    // Category filter
    if (category !== "All") {
      result = result.filter(
        (item) => item.category === category
      );
    }

    // Colour filter
    if (colour !== "All") {
      result = result.filter(
        (item) =>
          item.color?.toLowerCase() === colour.toLowerCase()
      );
    }

    // Minimum price
    if (minPrice !== "") {
      result = result.filter(
        (item) => item.price >= Number(minPrice)
      );
    }

    // Maximum price
    if (maxPrice !== "") {
      result = result.filter(
        (item) => item.price <= Number(maxPrice)
      );
    }

    // Sorting
    if (sort === "low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sort === "name") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sort === "newest") {
      result.reverse();
    }

    return result;
  }, [search, category, colour, minPrice, maxPrice, sort]);

  // Clear all filters
  const clearFilters = () => {
    setSearch("");
    setCategory("All");
    setColour("All");
    setMinPrice("");
    setMaxPrice("");
    setSort("featured");
  };

  return (
    <main className="page-section container">

      {/* Page heading */}
      <div className="page-heading">
        <span className="eyebrow">THE COLLECTION</span>
        <h1>Shop all sarees</h1>
        <p>Find the perfect drape for every occasion.</p>
      </div>

      {/* Search bar */}
      <div className="advanced-search">
        <Search size={19} />

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by saree name, category or colour..."
        />

        {search && (
          <button
            type="button"
            onClick={() => setSearch("")}
            aria-label="Clear search"
          >
            <X size={17} />
          </button>
        )}
      </div>

      {/* Sorting and mobile filter button */}
      <div className="shop-toolbar">

        <button
          type="button"
          className="btn btn-outline filter-toggle"
          onClick={() => setFiltersOpen(!filtersOpen)}
        >
          {filtersOpen ? "Hide filters" : "Show filters"}
        </button>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          aria-label="Sort products"
        >
          <option value="featured">Sort: Featured</option>
          <option value="newest">Newest first</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
          <option value="name">Name: A to Z</option>
        </select>

      </div>

      {/* Products and filters */}
      <div
        className={`shop-layout ${
          filtersOpen ? "filters-visible" : ""
        }`}
      >

        {/* Filter sidebar */}
        <aside className="filter-sidebar">

          <div className="filter-title">
            <h3>Filters</h3>

            <button type="button" onClick={clearFilters}>
              Clear all
            </button>
          </div>

          {/* Categories */}
          <h4>Categories</h4>

          <button
            type="button"
            className={category === "All" ? "filter-active" : ""}
            onClick={() => setCategory("All")}
          >
            All Sarees
          </button>

          {categories.map((item) => (
            <button
              type="button"
              key={item}
              className={
                category === item ? "filter-active" : ""
              }
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}

          <div className="filter-divider" />

          {/* Colour */}
          <h4>Colour</h4>

          <select
            value={colour}
            onChange={(e) => setColour(e.target.value)}
            aria-label="Filter by colour"
          >
            <option value="All">All colours</option>

            {colours.map((item) => (
              <option value={item} key={item}>
                {item}
              </option>
            ))}
          </select>

          <div className="filter-divider" />

          {/* Price range */}
          <h4>Price range (₹)</h4>

          <div className="price-filter">
            <input
              type="number"
              min="0"
              placeholder="Min price"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              aria-label="Minimum price"
            />

            <input
              type="number"
              min="0"
              placeholder="Max price"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              aria-label="Maximum price"
            />
          </div>

          <button
            type="button"
            className="btn btn-dark full-button"
            onClick={() => setFiltersOpen(false)}
          >
            Apply filters
          </button>

        </aside>

        {/* Product results */}
        <section className="shop-results">

          <div className="results-count">
            Showing {filteredProducts.length} sarees
          </div>

          {filteredProducts.length > 0 ? (
            <ProductGrid products={filteredProducts} />
          ) : (
            <div className="empty-page">
              <h2>No sarees found</h2>
              <p>Try changing your search or filters.</p>

              <button
                type="button"
                className="btn btn-dark"
                onClick={clearFilters}
              >
                Clear all filters
              </button>
            </div>
          )}

        </section>

      </div>
    </main>
  );
}
