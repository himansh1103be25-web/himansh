import { useState } from "react";
import "./App.css";

const App = () => {
  const [username, setUsername] = useState("");
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function searchUser(event) {
    event.preventDefault();
    const searchTerm = username.trim();

    setError("");
    setUser(null);
    setRepos([]);

    if (!searchTerm) {
      setError("Enter a GitHub username.");
      return;
    }

    setLoading(true);
    try {
      const encodedUsername = encodeURIComponent(searchTerm);
      const userResponse = await fetch(
        `https://api.github.com/users/${encodedUsername}`,
      );
      if (!userResponse.ok) {
        throw new Error("User not found.");
      }

      const userData = await userResponse.json();
      setUser(userData);

      const reposResponse = await fetch(
        `https://api.github.com/users/${encodedUsername}/repos`,
      );
      if (!reposResponse.ok) {
        throw new Error("Could not load this user's repositories.");
      }

      const reposData = await reposResponse.json();
      setRepos(reposData);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container">
      <h1>GitHub Profile Viewer</h1>
      <form onSubmit={searchUser}>
        <input
          type="search"
          placeholder="Enter GitHub username..."
          value={username}
          onChange={(event) => setUsername(event.target.value)}
        />
        <button type="submit" disabled={loading}>
          {loading ? "Searching..." : "Search"}
        </button>
      </form>

      {error && <p role="alert">{error}</p>}

      {user && (
        <div className="profile-data">
          <img src={user.avatar_url} alt={`${user.login}'s avatar`} />
          <h2>{user.name || user.login}</h2>
          <a href={user.html_url} target="_blank" rel="noopener noreferrer">
            View GitHub Profile
          </a>
        </div>
      )}

      {repos.length > 0 && (
        <section className="repos">
          <h2>Repositories</h2>
          <ul>
            {repos.map((repo) => (
              <li key={repo.id}>
                <a href={repo.html_url} target="_blank" rel="noopener noreferrer">
                  {repo.name}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
};

export default App;
