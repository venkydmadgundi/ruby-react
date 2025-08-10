
import React, { useState } from 'react';
const SearchList = ({ text }) => {
  const names = ["Venky", "Vyankatesh", "Vyankat", "Venkat", "Shamala", "Sanjan", "Shwetlana", "Ranjana"];
  const [query, setQuery] = useState('');

  const filtered = names.filter((name) =>
    name.toLowerCase().includes(query.toLowerCase())
  );

  return(
    <div>
      <input 
      placeholder='Search name....'
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      />
      <ul>
        {filtered.map((name)=>(
          <li key={name}>{name}</li>
        ))}
      </ul>
    </div>
  );
}
export default SearchList;