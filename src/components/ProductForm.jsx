import { useEffect, useState } from "react";
import '../components/ProductList.css'
const ProductForm = ({ products, setProducts, editProduct, setEditProduct }) => {
  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
    stock: "",
    description: ""
  });

  const [error, setError] = useState("");

  useEffect(() => {
    if (editProduct) setForm(editProduct);
  }, [editProduct]);

const handleSubmit = (e) => {
  e.preventDefault();

  if (!form.name || !form.price || !form.category) {
    setError("Name, Price, Category are required");
    return;
  }

  if (form.id) {
    // ✏️ EDIT → update same position
    setProducts(products.map(p => p.id === form.id ? form : p));
  } else {
    // ➕ ADD → FIRST LO ADD
    setProducts([{ ...form, id: Date.now() }, ...products]);
  }

  setForm({
    id: null,
    name: "",
    price: "",
    category: "",
    stock: "",
    description: ""
  });

  setEditProduct(null);
  setError("");
};

  return (
    <form onSubmit={handleSubmit} className="product-form">
      <h3>{editProduct ? "Edit Product" : "Add Product"}</h3>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <input placeholder="Name" value={form.name}
        onChange={e => setForm({ ...form, name: e.target.value })} />

      <input type="number" placeholder="Price" value={form.price}
        onChange={e => setForm({ ...form, price: e.target.value })} />

      <input placeholder="Category" value={form.category}
        onChange={e => setForm({ ...form, category: e.target.value })} />

      <input type="number" placeholder="Stock" value={form.stock}
        onChange={e => setForm({ ...form, stock: e.target.value })} />

      {/* <textarea placeholder="Description" value={form.description}
        onChange={e => setForm({ ...form, description: e.target.value })} /> */}

      <button type="submit">Save</button>
    </form>
  );
};

export default ProductForm;
