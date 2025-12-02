import Product from "../components/Product";
import "./Catalog.css";
import { useEffect, useState } from "react";
import DataService from "../Services/dataService";

function Catalog() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [prodsToDisplay, setProdsToDisplay] = useState([]);
  const [activeCategory, setActiveCategory] = useState(null);

  useEffect(() => {
    loadCatalog();
  }, []);

  function loadCatalog() {
    const service = new DataService();
    const data = service.getProducts() || [];

    setProducts(data);
    setProdsToDisplay(data);

    // Hard-coded categories (or you could derive them from data)
    const cats = ["Fruit", "Vegetable", "Dairy & Egg", "Grocery"];
    setCategories(cats);
  }

  function filter(category) {
    setActiveCategory(category);
    const list = products.filter(
      (prod) => prod.category.toLowerCase() === category.toLowerCase()
    );
    setProdsToDisplay(list);
  }

  function clearFilter() {
    setActiveCategory(null);
    setProdsToDisplay(products);
  }

  return (
    <div className="catalog" id="catalog">
      <h1>Check our amazing products</h1>

      <div className="filters">
        <button
          onClick={clearFilter}
          className={`btn btn-dark btn-filter ${
            activeCategory === null ? "active" : ""
          }`}
        >
          All
        </button>

        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => filter(cat)}
            className={`btn btn-primary btn-filter ${
              activeCategory === cat ? "active" : ""
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="product-list">
        {prodsToDisplay.length === 0 ? (
          <p>No products found in this category.</p>
        ) : (
          prodsToDisplay.map((prod) => (
            <Product key={prod._id} data={prod} />
          ))
        )}
      </div>
    </div>
  );
}

export default Catalog;
