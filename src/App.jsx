import "./App.css"
import { useState } from "react";
const App = () => {
  const [username, setUsername] = useState("");
  const [user,setUser] = useState(null);
  const [error,setError] = useState("");
  const [loading,setLoading] = useState(false);
  async function searchUser(e) {
    e.preventDefault();
    setError("");
    setUser(null);
    setLoading(true);
    try {
    let url = `https://api.github.com/users/${encodeURIComponent(username)}`;
    const res = await fetch(url)
    if (!res.ok) throw new Error("User not found");
    const data = await res.json();
    setUser(data);
    } 
    catch (err) {
      setError(err.message);
    }
    finally {
      setLoading(false);
    }
   
  }
  return (<>
    <div className="container">
      <h1>GitHub Profile Viewer</h1>
      <form onSubmit={searchUser}>
        <input type="search" placeholder="Enter GitHub username..." value={username} onChange={(e) => setUsername(e.target.value)} />
        <button type="submit" disabled={loading}>{loading ? "Searching..." : "Search"}</button>
      </form>
      {error && <p role="alert">{error}</p>}
      <div className="profile">
        {user && (
          <div className="profile-data">
            <img src={user.avatar_url} alt="" />
            <h2>{user.login}</h2>
            <a href={user.html_url} target="_blank" rel="noopener noreferrer">
              View GitHubProfile
            </a>
          </div>

        )}
      </div>
    </div>
  </>)
}
export default App