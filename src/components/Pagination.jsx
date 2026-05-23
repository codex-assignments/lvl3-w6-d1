import React from "react";
import "./Pagination.css";

export default function Pagination({
  setPage,
  page,
  numberOfPages,
  setPageSize
}) {
  return (
    <div className="pagination">
      <button disabled={page < 1} onClick={() => setPage((prev) => prev - 1)}>
        Previous
      </button>
      Rows: <select onChange={(e)=>setPageSize(Number(e.target.value,10))}>
        <option value="5">5</option>
        <option selected value="10">10</option>
        <option value="20">20</option>
      </select>
      <button
        disabled={page === numberOfPages}
        onClick={() => setPage((next) => next + 1)}
      >
        Next
      </button>
    </div>
  );
}
