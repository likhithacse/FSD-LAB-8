const Login = ({ onLogin }) => {

  const handleLogin = () => {

    // Step 1: Create fake token
    const fakeToken = "fake-jwt-token-123";

    // Step 2: Store token in browser
    localStorage.setItem("authToken", fakeToken);

    // Step 3: Inform App.jsx user is logged in
    onLogin();
  };

  return (
    <div>
      <h2>Login Page</h2>
      <button onClick={handleLogin}>Login</button>
    </div>
  );
};

export default Login;