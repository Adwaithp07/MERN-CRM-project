import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Login from "./pages/login";
import Register from "./pages/register";
import Customers from "./pages/customers";
import AddCustomer from "./pages/AddCustomer";

function App() {
  return (
    <Router>
      <div style={{ padding: "20px" }}>
        <h1>CRM System</h1>

        <nav>
          <Link to="/">Login</Link> |{" "}
          <Link to="/register">Register</Link> |{" "}
          <Link to="/customers">Customers</Link> |{" "}
          <Link to="/add">Add Customer</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/add" element={<AddCustomer />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;