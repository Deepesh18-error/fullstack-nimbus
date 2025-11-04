// frontend/src/App.js

import React, { useState, useEffect } from 'react';
import axios from 'axios'; // Import axios
import './App.css';

function App() {
  // State to store the fetched data
  const [users, setUsers] = useState([]);
  // State to handle loading state
  const [loading, setLoading] = useState(true);
  // State to handle potential errors
  const [error, setError] = useState(null);

  // useEffect hook to fetch data when the component mounts
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        // Make a GET request to the backend API endpoint
        // Because of the "proxy" in package.json, we can use a relative path.
        const response = await axios.get('/api/users');
        
        // Update the state with the fetched data
        setUsers(response.data);
      } catch (err) {
        // Set error state if the request fails
        setError('Failed to fetch users. Is the backend server running?');
        console.error(err);
      } finally {
        // Set loading to false once the request is complete
        setLoading(false);
      }
    };

    fetchUsers();
  }, []); // The empty dependency array ensures this effect runs only once on mount

  // Render loading state
  if (loading) {
    return <div>Loading user data...</div>;
  }

  // Render error state
  if (error) {
    return <div className="error">{error}</div>;
  }

  // Render the fetched data
  return (
    <div className="App">
      <header className="App-header">
        <h1>Users from Express API</h1>
        <div className="user-list">
          {users.length > 0 ? (
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Role</th>
                </tr>
              </thead>
              <tbody>
                {users.map(user => (
                  <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.name}</td>
                    <td>{user.role}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p>No users found.</p>
          )}
        </div>
      </header>
    </div>
  );
}

// Add some basic styling in App.css for better presentation
// You can add this to frontend/src/App.css
/*
.App { text-align: center; }
.App-header { background-color: #282c34; min-height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center; font-size: calc(10px + 2vmin); color: white; }
.user-list table { margin-top: 20px; border-collapse: collapse; }
.user-list th, .user-list td { border: 1px solid white; padding: 8px 16px; }
.error { color: #ff6b6b; font-size: 1.2rem; }
*/

export default App;