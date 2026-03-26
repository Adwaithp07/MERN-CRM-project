import { useState } from "react";
import axios from "axios";

function AddCustomer() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");

  const addCustomer = async () => {
    try {
      await axios.post("http://localhost:5000/api/customers", {
        name,
        email,
        phone,
        company,
      });

      alert("Customer Added Successfully");
    } catch (error) {
      console.error(error);
      alert("Error adding customer");
    }
  };

  return (
    <div>
      <h2>Add Customer</h2>

      <input
        placeholder="Name"
        onChange={(e) => setName(e.target.value)}
      />
      <br /><br />

      <input
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      />
      <br /><br />

      <input
        placeholder="Phone"
        onChange={(e) => setPhone(e.target.value)}
      />
      <br /><br />

      <input
        placeholder="Company"
        onChange={(e) => setCompany(e.target.value)}
      />
      <br /><br />

      <button onClick={addCustomer}>Add Customer</button>
    </div>
  );
}

export default AddCustomer;