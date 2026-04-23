import { useEffect, useRef, useState } from "react";

function App() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const inputRef = useRef(null);
  const topRef = useRef(null);

  // Fetch data
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to fetch users");
        setLoading(false);
      });
  }, []);

  // Auto focus
  useEffect(() => {
    inputRef.current.focus();
  }, []);

  // Filter users
  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div ref={topRef} style={{ padding: "20px" }}>
      <h1>User Directory</h1>

      {/* Search */}
      <input
        ref={inputRef}
        type="text"
        placeholder="Search user..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <br /><br />

      {/* Buttons */}
      <button onClick={() => inputRef.current.focus()}>
        Focus Input
      </button>

      <button onClick={() => topRef.current.scrollIntoView()}>
        Scroll to Top
      </button>

      <br /><br />

      {/* Loading / Error */}
      {loading && <p>Loading...</p>}
      {error && <p>{error}</p>}

      {/* Users List */}
      {filteredUsers.map((user) => (
        <div key={user.id} style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
          <h3>{user.name}</h3>
          <p>{user.email}</p>
          <p>{user.address.city}</p>
        </div>
      ))}
    </div>
  );
}

export default App;