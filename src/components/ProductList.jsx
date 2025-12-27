import Pagination from "./Pagination";
import "./ProductList.css";

const ProductList = ({
  products,
  view,
  search,
  setEditProduct,
  currentPage,
  setCurrentPage,
  itemsPerPage
}) => {

  // 🔍 FILTER
  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  // 🔢 PAGINATION
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedProducts = filtered.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  console.log("Filtered:", filtered.length);
  console.log("Paginated:", paginatedProducts.length);

  return (
    <>
      {view === "list" ? (
        <table className="product-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Price</th>
              <th>Category</th>
              <th>Stock</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {paginatedProducts.map(p => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td>₹{p.price}</td>
                <td>{p.category}</td>
                <td>{p.stock}</td>
                <td>
                  <button onClick={() => setEditProduct(p)}>Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="product-grid">
          {paginatedProducts.map(p => (
            <div key={p.id} className="product-card">
              <h3>{p.name}</h3>
              <p>₹{p.price}</p>
              <p>{p.category}</p>
              <button onClick={() => setEditProduct(p)}>Edit</button>
            </div>
          ))}
        </div>
      )}

      <Pagination
        totalItems={filtered.length}
        itemsPerPage={itemsPerPage}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    </>
  );
};

export default ProductList;
