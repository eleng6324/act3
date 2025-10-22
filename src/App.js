import React, { useState } from "react";
import LoginForm from "./LoginForm";
import "./App.css";


function App() {
  const [user, setUser] = useState(null);

  const handleLogin = (username, password) => {
    if (username === "admin" && password === "123456789") {
      setUser(username);
    } else {
      alert("Invalid username or password!");
    }
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: "50px" }}>
      {user ? (
        <h2>Welcome, {user}!</h2>
      ) : (
        <LoginForm onLogin={handleLogin} />
      )}
    </div>
  );
}

export default App;
