import { useEffect, useState } from "react";
import axios from "axios";
import RepoCard from "./components/RepoCard";
import SearchBar from "./components/SearchBar";
import "./App.css";

function App() {
  const [repos, setRepos] = useState([]);
  const [username, setUsername] = useState("facebook"); // default user
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!username) return;
    setLoading(true);
    setError("");

    axios
      .get(`https://api.github.com/users/${username}/repos`)
      .then((res) => setRepos(res.data))
      .catch(() => setError("User not found"))
      .finally(() => setLoading(false));
  }, [username]);

  return (
    <div className="App">
      <h1>🔎 QuickRepo Viewer</h1>

      <SearchBar onSearch={setUsername} />

      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <div className="repo-list">
        {repos.map((repo) => (
          <RepoCard key={repo.id} repo={repo} />
        ))}
      </div>
    </div>
  );
}

export default App;
