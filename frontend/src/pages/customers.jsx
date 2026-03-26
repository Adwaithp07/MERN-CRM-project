import { useEffect, useState } from "react";
import axios from "axios";

function Customers() {
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    const res = await axios.get("http://localhost:5000/api/customers");
    setCustomers(res.data);
  };

  return (
    <div>
      <h2>Customers List</h2>

      {customers.map((c) => (
        <div key={c._id}>
          <p>{c.name} - {c.email}</p>
        </div>
      ))}
    </div>
  );
}

export default Customers;