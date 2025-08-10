import React, { useState } from 'react';
const Pagination = ({ text }) => {
  const items = Array.from({ length: 50 }, (_, i) => `Item ${i + 1}`);
  const [page, setPage] = useState(1);
  const perPage = 10;
  const totalPages = Math.ceil(items.length / perPage);

  const start = (page - 1) * perPage;
  const visible = items.slice(start, start + perPage);


  return(
    <div>
      <ul>
        {visible.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <button disabled={page ===1} onClick={() => setPage(page - 1)}>
        Prev
      </button>
      <span>Page {page} of {totalPages}</span>
      <button disabled={page === totalPages} onClick={() => setPage(page + 1)}>
        Next
      </button>
    </div>
  )



}



export default Pagination;