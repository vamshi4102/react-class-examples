import React, { useState, useEffect } from "react";

const ExpensiveList = React.memo(function HookList({ getList }) {
  const [list, setList] = useState([]);
  useEffect(() => {
    setList(getList());
    console.log("HookList useEffect called");
  }, [getList]);

  return (
    <>
      {getList().map((number, index) => (
        <div key={index}>
          <h2>Number: {number}</h2>
        </div>
      ))}
    </>
  );
});

export default ExpensiveList;
