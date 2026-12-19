import { useState, useEffect } from "react";

function useFetch(url) {
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetch(url)
        .then((response) => {
          if (!response.ok) {
            throw new Error("Could not fetch the data from that URL.");
          }
          return response.json();
        })
        .then((result) => {
          setData(result);
          setError(null);
        })
        .catch((err) => {
          console.error(err.message);
          setError(err.message);
        });
    }, 1000);

    return () => clearTimeout(timer);
  }, [url]);

  return { data, setData, error };
}

export default useFetch;
