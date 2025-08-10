import React, { useState, useEffect } from 'react';
const useFetch = () => {

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const url = "https://jsonplaceholder.typicode.com/posts"

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    fetch(url)
    .then((res) => {
      if(!res.ok) throw new Error("Error Fetching data");
      return res.json();
    })
    .then((data) => {
      if(isMounted) setData(data);
    })
    .catch((err) => {
      if(isMounted) setError(err.message);
    })
    .finally(() => {
      if(isMounted) setLoading(false);
    });
    return () => {isMounted = false; };
  }, [url]);

  return <ul>{data.map((p) => <li key={p.id}>{p.title}</li>)}</ul>;
}

export default useFetch;