import { useEffect, useState } from "react";

const getData = (setData, setLoading, setError) => {
  const controller = new AbortController();
  const { signal } = controller;
  const timeoutId = setTimeout(() => {
    controller.abort();
    setError(
      "Loading tasks timed out after 10 seconds. Please reload to try again.",
    );
    setLoading(false);
  }, 10000);

  fetch("https://jsonplaceholder.typicode.com/todos", { signal })
    .then(
      (response) => {
        if (!response.ok) {
          throw new Error(`Error loading tasks (${response.status})`);
        }
        return response.json();
      },
      (error) => {
        if (!signal.aborted) setError(error.message || "Error loading tasks");
      },
    )
    .then((data) => {
      if (signal.aborted || data === undefined) return;
      if (!Array.isArray(data)) {
        throw new Error("Invalid task response");
      }
      setData(data);
    })
    .catch((error) => {
      if (!signal.aborted) setError(error.message || "Exception loading tasks");
    })
    .finally(() => {
      clearTimeout(timeoutId);
      if (!signal.aborted) setLoading(false);
    });

  return () => {
    clearTimeout(timeoutId);
    controller.abort();
  };
};

const API = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => getData(setData, setLoading, setError), []);

  if (loading) return <p role="status">Loading tasks...</p>;
  if (error) return <p role="alert">{error}</p>;
  if (data.length === 0) return <p>No tasks found.</p>;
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
              aria-label={item.completed ? "Completed" : "Incomplete"}
              style={{
                textAlign: "center",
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
