const Pagination = ({
  totalItems,
  itemsPerPage,
  currentPage,
  setCurrentPage
}) => {
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  return (
    <div className="pagination">
      {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
        <button
          key={page}
          onClick={() => setCurrentPage(page)}
          style={{
            fontWeight: currentPage === page ? "bold" : "normal"
          }}
        >
          {page}
        </button>
      ))}
    </div>
  );
};

export default Pagination;
