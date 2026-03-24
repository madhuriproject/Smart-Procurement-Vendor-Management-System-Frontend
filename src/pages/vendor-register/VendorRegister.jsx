// import { useState } from "react";
// //import axios from "../api/axios";
// import axios from "../../api/axios";
// import { useNavigate } from "react-router-dom";

// export default function VendorRegister() {

//   const navigate = useNavigate();

//   const [form, setForm] = useState({
//     vendorName: "",
//     companyName: "",
//     contactPerson: "",
//     email: "",
//     phone: "",
//     gstNumber: "",
//     address: ""
//   });

//   const registerVendor = async () => {
//     try {
//       await axios.post("/vendors", form);
//       alert("Vendor Registered Successfully. Wait for approval.");
//       navigate("/login");
      
//     } catch (error) {
//       alert("Registration Failed");
//     }
//   };

//   return (
//     <div style={{ width: "400px", margin: "50px auto" }}>
//       <h2>Vendor Registration</h2>

//       <input placeholder="Vendor Name"
//         onChange={e => setForm({...form, vendorName: e.target.value})} />

//       <input placeholder="Company Name"
//         onChange={e => setForm({...form, companyName: e.target.value})} />

//       <input placeholder="Contact Person"
//         onChange={e => setForm({...form, contactPerson: e.target.value})} />

//       <input placeholder="Email"
//         onChange={e => setForm({...form, email: e.target.value})} />

//       <input placeholder="Phone"
//         onChange={e => setForm({...form, phone: e.target.value})} />

//       <input placeholder="GST Number"
//         onChange={e => setForm({...form, gstNumber: e.target.value})} />

//       <input placeholder="Address"
//         onChange={e => setForm({...form, address: e.target.value})} />

//       <button onClick={registerVendor}>
//         Register
//       </button>
//     </div>
//   );
// }

import { useState } from "react";
import axios from "../../api/axios";
import { useNavigate } from "react-router-dom";

export default function VendorDashboard() {

  const navigate = useNavigate();

  const role = localStorage.getItem("role");
  const userId = localStorage.getItem("userId");

  const [form, setForm] = useState({
    vendorName: "",
    companyName: "",
    contactPerson: "",
    email: "",
    phone: "",
    gstNumber: "",
    address: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const registerVendor = async () => {

    try {

      await axios.post("/vendors", form);

      alert("Vendor Registered Successfully. Wait for approval.");

      navigate("/login");

    } catch (error) {

      console.error(error);
      alert("Registration Failed");

    }
  };

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (

    <div style={styles.dashboardContainer}>

      {/* Sidebar */}

      <div style={styles.sidebar}>

        <div style={styles.profile}>

          <img
            src="https://i.pravatar.cc/100"
            alt="profile"
            style={styles.profileImage}
          />

          <h3>{role}</h3>

          <p>User ID : {userId}</p>

        </div>

        <hr />

        <ul style={styles.menu}>

          <li>Dashboard</li>
          <li>Upload Documents</li>
          <li>Reports</li>
          <li>Payments</li>

        </ul>

        <button style={styles.logoutBtn} onClick={logout}>
          Logout
        </button>

      </div>

      {/* Main Content */}

      <div style={styles.mainContent}>

        <div style={styles.card}>

          <h2>Vendor Registration</h2>

          <input name="vendorName" placeholder="Vendor Name" onChange={handleChange} style={styles.input}/>
          <input name="companyName" placeholder="Company Name" onChange={handleChange} style={styles.input}/>
          <input name="contactPerson" placeholder="Contact Person" onChange={handleChange} style={styles.input}/>
          <input name="email" placeholder="Email" onChange={handleChange} style={styles.input}/>
          <input name="phone" placeholder="Phone" onChange={handleChange} style={styles.input}/>
          <input name="gstNumber" placeholder="GST Number" onChange={handleChange} style={styles.input}/>
          <input name="address" placeholder="Address" onChange={handleChange} style={styles.input}/>
          <input type="password" name="password" placeholder="Password" onChange={handleChange} style={styles.input}/>

          <button style={styles.registerBtn} onClick={registerVendor}>
            Register Vendor
          </button>

        </div>

      </div>

    </div>
  );
}

/* Styles */

const styles = {

  dashboardContainer: {
    display: "flex",
    height: "100vh",
    width:"220vh",
    fontFamily: "Arial"
  },

  sidebar: {
    width: "250px",
    background: "linear-gradient(180deg,#038fab,#0f172a)",
    color: "white",
    padding: "25px",
    display: "flex",
    flexDirection: "column"
  },

  profile: {
    textAlign: "center",
    marginBottom: "25px"
  },

  profileImage: {
    width: "70px",
    height: "70px",
    borderRadius: "50%"
  },

  menu: {
    listStyle: "none",
    padding: "0",
    flex: "1",
    lineHeight: "35px",
    cursor: "pointer"
  },

  logoutBtn: {
    background: "#ef4444",
    border: "none",
    padding: "10px",
    color: "white",
    borderRadius: "6px",
    cursor: "pointer"
  },

  mainContent: {
    flex: "1",
    background: "#f1f5f9",
    padding: "40px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  },

  card: {
    width: "400px",
    background: "white",
    padding: "30px",
    borderRadius: "10px",
    boxShadow: "0px 5px 20px rgba(0,0,0,0.1)"
  },

  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "12px",
    border: "1px solid #cbd5e1",
    borderRadius: "5px"
  },

  registerBtn: {
    width: "100%",
    padding: "10px",
    background: "#038fab",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer"
  }

};