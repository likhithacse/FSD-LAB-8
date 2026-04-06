import { useEffect, useState } from "react";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";

function App() {

  // Step 1: State to track login
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Step 2: Check token when app loads
  useEffect(() => {
    const token = localStorage.getItem("authToken");

    if (token) {
      setIsAuthenticated(true);
    }
  }, []);

  // Step 3: When user logs in
  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  // Step 4: When user logs out
  const handleLogout = () => {
    localStorage.removeItem("authToken");
    setIsAuthenticated(false);
  };

  return (
    <div>
      <h1>Auth Token Simulation Lab</h1>

      {/* Step 5: Conditional Rendering */}
      {isAuthenticated ? (
        <Dashboard onLogout={handleLogout} />
      ) : (
        <Login onLogin={handleLogin} />
      )}
    </div>
  );
}

export default App;