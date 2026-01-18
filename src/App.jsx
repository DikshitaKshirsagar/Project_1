import { useState } from "react";
import "./App.css";
import Login from "./pages/Login.jsx";
import Registration from "./pages/Registration.jsx";

function App() {
  const [page, setPage] = useState("login");

  return (
    <div>
      {page === "login" && (
        <Login
          onLogin={() => setPage("welcome")}
          onRegister={() => setPage("register")}
        />
      )}

      {page === "register" && (
        <Registration onRegister={() => setPage("login")} />
      )}

      {page === "welcome" && <h2>Welcome, User!</h2>}
    </div>
  );
}

export default App;
