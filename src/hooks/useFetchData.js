import React, { useState, useEffect } from "react";

export default function useFetchData(url) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const getData = async () => {
    setLoading(true);
    setError(false);
    try {
      fetch(url)
        .then((response) => response.json())
        .then((json) => {
          setData(json);
          setLoading(false);
        });
    } catch (error) {
      console.log("error--here", error);
      setError(true);
      setLoading(false);
    }
  };
  useEffect(() => {
    getData();
  }, []);

  return { data, loading, error };
}
