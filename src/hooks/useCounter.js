import React, { useState, useEffect } from "react";

export default function useCounter(initalValue = 0) {
  const [count, setCount] = useState(initalValue);

  useEffect(() => {
    document.title = `the ${count} times you clicked`;
  }, [count]);
  const increment = () => {
    setCount(count + 1);
  };
  const decrease = () => {
    setCount(count - 1);
  };
  return { count, increment, decrease };
}
