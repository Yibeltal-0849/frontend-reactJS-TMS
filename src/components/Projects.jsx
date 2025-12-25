import API from "../api";
import { useEffect, useState } from "react";

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        // Make sure your API instance is configured with JWT token
        const response = await API.get("projects/");
        setProjects(response.data.results);
        console.log("Projects fetched successfully:", response.data.results);
      } catch (err) {
        setError(err.message);
        console.error("Error fetching projects:", err);
        // You might want to redirect to login if token is invalid/expired
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  if (loading) return <div>Loading projects...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h2>Projects</h2>
      {projects.length === 0 ? (
        <p>No projects found.</p>
      ) : (
        <ul>
          {projects.map(p => (
            <li key={p.id}>{p.title} <br></br>
                {p.description}
               <h4> created at {p.created_at}</h4> 
                </li>
          ))}
        </ul>
      )}
    </div>
  );
}