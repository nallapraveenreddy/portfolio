import React, { useCallback, useEffect, useState } from "react";

const API = () => {
  const [data, setData] = useState([]);
  const getData = useCallback(() => {
    fetch("https://jsonplaceholder.typicode.com/todos")
      .then((response) => response.json())
      .then((data) => setData(data));
  }, []);

  useEffect(() => getData(), [getData]);
  return (
    <table border="1" style={{ borderCollapse: "collapse" }}>
      <thead>
        <tr style={{ textAlign: "center", background: "#f2f2f2" }}>
          <th>ID</th>
          <th>Title</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {data.map((item) => (
          <tr key={item.id}>
            <td>{item.id}</td>
            <td>{item.title}</td>
            <td
              style={{
                textAlign: "center",
                color: item.completed ? "green" : "red",
              }}
            >
              {item.completed ? (
                <div
                  style={{
                    width: "10px",
                    height: "10px",
                    background: "green",
                    margin: "0 auto",
                    borderRadius: "50%",
                    border: "1px solid green",
                    transition: "all 0.3s ease-in-out",
                    animation: "all 0.3s ease-in-out 0s 1 normal forwards",
                  }}
                />
              ) : (
                <div
                  style={{
                    width: "10px",
                    height: "10px",
                    background: "red",
                    margin: "0 auto",
                    borderRadius: "50%",
                    border: "1px solid red",
                    transition: "all 0.5s ease-in-out",
                    animation: "all 0.5s ease-in-out 0s 1 normal forwards",
                  }}
                />
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default API;
