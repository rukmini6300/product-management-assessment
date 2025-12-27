import { useState } from "react";
import { initialProducts } from "./data/products";

import SearchBar from "./components/SearchBar";
import ProductList from "./components/ProductList";
import ProductForm from "./components/ProductForm";
import "./components/ProductList.css";
import './App.css'

function App() {
  const [products, setProducts] = useState(initialProducts);
  const [view, setView] = useState("list");
  const [search, setSearch] = useState("");
  const [editProduct, setEditProduct] = useState(null);

  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 10;

  return (
    <div className="app-container">
      <h2>Product Management</h2>

      <SearchBar
        setSearch={(value) => {
          setSearch(value);
          setCurrentPage(1);
        }}
      />

      <div className="product-btn">
      <button onClick={() => setView("list")}>List View</button>
      <button onClick={() => setView("grid")} style={{ marginLeft: "10px" }}> Grid View</button>
      </div>

      <ProductForm
        products={products}
        setProducts={setProducts}
        editProduct={editProduct}
        setEditProduct={setEditProduct}
      />

      <ProductList
        products={products}
        view={view}
        search={search}
        setEditProduct={setEditProduct}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        itemsPerPage={ITEMS_PER_PAGE}
      />
    </div>
  );
}

export default App;


