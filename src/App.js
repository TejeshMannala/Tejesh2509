
import './App.css';

function App() {
  return (
    <div className="App">
      
        <div className="signup-container">
      <form className="signup-box">
        <h2>Create Account</h2>

        <input type="text" placeholder="Full Name" required />
        <input type="email" placeholder="Email Address" required />
        <input type="password" placeholder="Create Password" required />
        <input type="password" placeholder="Confirm Password" required />

        <button type="submit">Sign Up</button>
      </form>
    </div>

      
    </div>
  );
}

export default App;
