
// import { useState } from "react";
// import { submitInvoice } from "../../api/vendorService";

// export default function SubmitInvoice() {

//   const [form, setForm] = useState({
//     poId: "",
//     invoiceNumber: "",
//     amount: ""
//   });

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = () => {

//     submitInvoice({
//       purchaseOrder: { id: form.poId },
//       invoiceNumber: form.invoiceNumber,
//       amount: form.amount
//     })
//       .then(() => alert("Invoice Submitted"))
//       .catch(err => console.error(err));
//   };

//   return (
//     <div>

//       <h3>Submit Invoice</h3>

//       <input
//         name="poId"
//         placeholder="Purchase Order ID"
//         onChange={handleChange}
//       />

//       <input
//         name="invoiceNumber"
//         placeholder="Invoice Number"
//         onChange={handleChange}
//       />

//       <input
//         name="amount"
//         placeholder="Amount"
//         onChange={handleChange}
//       />

//       <button onClick={handleSubmit}>
//         Submit
//       </button>

//     </div>
//   );
// }










// import { useState } from "react";
// import { submitInvoice } from "../../api/vendorService";

// export default function SubmitInvoice() {

//   const [form, setForm] = useState({
//     poId: "",
//     invoiceNumber: "",
//     amount: ""
//   });

//   const handleChange = (e) => {
//     setForm({
//       ...form,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleSubmit = () => {

//     const payload = {
//       purchaseOrder: { id: form.poId },
//       invoiceNumber: form.invoiceNumber,
//       amount: form.amount
//     };

//     submitInvoice(payload)
//       .then(() => {
//         alert("Invoice Submitted Successfully");
//         setForm({ poId: "", invoiceNumber: "", amount: "" });
//       })
//       .catch(err => {
//         console.error(err);
//         alert("Error submitting invoice");
//       });
//   };

//   return (
//     <div>

//       <h2>Submit Invoice</h2>

//       <input
//         name="poId"
//         placeholder="Purchase Order ID"
//         value={form.poId}
//         onChange={handleChange}
//       />

//       <input
//         name="invoiceNumber"
//         placeholder="Invoice Number"
//         value={form.invoiceNumber}
//         onChange={handleChange}
//       />

//       <input
//         name="amount"
//         placeholder="Amount"
//         value={form.amount}
//         onChange={handleChange}
//       />

//       <button onClick={handleSubmit}>
//         Submit Invoice
//       </button>

//     </div>
//   );
// }











import { useEffect, useState } from "react";
import { submitInvoice, getAllInvoices, searchInvoice } from "../../api/vendorService";

export default function Invoice() {

  const [form, setForm] = useState({
    poId: "",
    invoiceNumber: "",
    amount: ""
  });

  const [invoices, setInvoices] = useState([]);
  const [searchId, setSearchId] = useState("");

  // LOAD ALL INVOICES
  useEffect(() => {
    loadInvoices();
  }, []);

  const loadInvoices = () => {
    getAllInvoices()
      .then(res => setInvoices(res.data))
      .catch(err => console.error(err));
  };

  // INPUT CHANGE
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // SUBMIT INVOICE
  const handleSubmit = () => {

    const payload = {
      purchaseOrder: { id: form.poId },
      invoiceNumber: form.invoiceNumber,
      amount: form.amount
    };

    submitInvoice(payload)
      .then(() => {
        alert("Invoice Submitted Successfully");
        loadInvoices();

        setForm({
          poId: "",
          invoiceNumber: "",
          amount: ""
        });
      })
      .catch(err => console.error(err));
  };

  // SEARCH
  const handleSearch = () => {

    if (!searchId) {
      loadInvoices();
      return;
    }

    searchInvoice(searchId)
      .then(res => setInvoices([res.data]))
      .catch(() => alert("Invoice Not Found"));
  };

  return (
    <div style={{ padding: "20px" }}>

      <h2>Invoice Management</h2>

      {/* SUBMIT INVOICE */}

      <h3>Submit Invoice</h3>

      <input
        name="poId"
        placeholder="Purchase Order ID"
        value={form.poId}
        onChange={handleChange}
      />

      <input
        name="invoiceNumber"
        placeholder="Invoice Number"
        value={form.invoiceNumber}
        onChange={handleChange}
      />

      <input
        name="amount"
        placeholder="Amount"
        value={form.amount}
        onChange={handleChange}
      />

      <button onClick={handleSubmit}>
        Submit
      </button>


      <hr />

      {/* SEARCH */}

      <h3>Search Invoice</h3>

      <input
        placeholder="Enter Invoice ID"
        value={searchId}
        onChange={(e) => setSearchId(e.target.value)}
      />

      <button onClick={handleSearch}>
        Search
      </button>


      <hr />

      {/* TABLE */}

      <h3>All Invoices</h3>

      <table border="1" cellPadding="10">

        <thead>
          <tr>
            <th>ID</th>
            <th>Invoice Number</th>
            <th>Amount</th>
            <th>PO Number</th>
            <th>Vendor</th>
          </tr>
        </thead>

        <tbody>

          {invoices.map((inv) => (
            <tr key={inv.id}>
              <td>{inv.id}</td>
              <td>{inv.invoiceNumber}</td>
              <td>{inv.amount}</td>
              <td>{inv.purchaseOrder?.poNumber}</td>
              <td>{inv.purchaseOrder?.vendor?.companyName}</td>
            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
}