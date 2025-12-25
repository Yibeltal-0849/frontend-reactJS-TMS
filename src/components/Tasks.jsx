import API from "../api";
import { useEffect, useState } from "react";

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        // Make sure your API instance is configured with JWT token
        const response = await API.get("tasks/");
        setTasks(response.data.results);
        console.log("tasks fetched successfully:", response.data.results);
      } catch (err) {
        setError(err.message);
        console.error("Error fetching tasks:", err);
        // You might want to redirect to login if token is invalid/expired
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  if (loading) return <div>Loading tasks...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h2>tasks</h2>
      {tasks.length === 0 ? (
        <p>No tasks found.</p>
      ) : (
        <ul>
          {tasks.map(p => (
            <li key={p.id}>
                {p.title} <br></br>
                {p.description}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}