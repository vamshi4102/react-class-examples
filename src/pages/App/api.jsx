import axios from "axios";
import React, { useState } from "react";

function Api() {
  const [objects, setObjects] = useState([]);

  const getData = async () => {
    axios
      .get("https://api.restful-api.dev/objects")
      .then((res) => setObjects(res.data))
      .catch((error) => console.log(error));
  };

  const postData = () => {
    axios
      .post("https://api.restful-api.dev/objects", {
        name: "posting data from react js class",
        data: {
          year: 2019,
          price: 1849.99,
          "CPU model": "Intel Core i9",
          "Hard disk size": "1 TB",
        },
      })
      .then((res) => console.log("post response", res))
      .catch((error) => console.log(error));
  };

  return (
    <div>
      <h1>api</h1>
      <button onClick={getData}>getData</button>
      <button onClick={postData}>post this object</button>
      <hr />
      <h1>objects list</h1>
      {objects.map((item) => (
        <div style={{ backgroundColor: "#f3f3f3", padding: 10, margin: 5 }} key={item?.id}>
          <h5>{item?.name}</h5>
          <p>{item?.data?.color}</p>
        </div>
      ))}
    </div>
  );
}

export default Api;
