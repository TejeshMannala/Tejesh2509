import './App.css';


function App() {
  return (
    <div className="App">
      
      <div className="login-box">

        <h2>Login Page</h2>

        <div className="input-group">
          <label>Email:</label>
          <input type="email" placeholder="Enter your email" required />
        </div>

        <div className="input-group">
          <label>Password:</label>
          <input type="password" placeholder="Enter your password" required />
        </div>

        <button>Login</button>

        <p>
          Don't have an account? <a href="/signup">Signup</a>

        </p>

      </div>
    </div>
  );
}

export default App;
