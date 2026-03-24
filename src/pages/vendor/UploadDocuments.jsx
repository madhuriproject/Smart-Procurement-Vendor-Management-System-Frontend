



// import { useState } from "react";
// import { uploadDocument } from "../../api/vendorService";

// export default function UploadDocuments() {

//   const [form, setForm] = useState({
//     documentName: "",
//     documentNumber: "",
//     documentType: ""
//   });

//   const vendorId = localStorage.getItem("vendorId");

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = () => {

//     uploadDocument({
//       ...form,
//       vendorId: vendorId
//     })
//       .then(() => alert("Document Uploaded"))
//       .catch(err => console.error(err));
//   };

//   return (
//     <div>

//       <h3>Upload Document</h3>

//       <input
//         name="documentName"
//         placeholder="Document Name"
//         onChange={handleChange}
//       />

//       <input
//         name="documentNumber"
//         placeholder="Document Number"
//         onChange={handleChange}
//       />

//       <input
//         name="documentType"
//         placeholder="Document Type"
//         onChange={handleChange}
//       />

//       <button onClick={handleSubmit}>
//         Upload
//       </button>

//     </div>
//   );
// }






// import { useEffect, useState } from "react";
// import { uploadDocument, getVendorDocuments } from "../../api/vendorService";

// export default function UploadDocuments() {

//   const vendorId = localStorage.getItem("vendorId");

//   const [form, setForm] = useState({
//     documentName: "",
//     documentNumber: "",
//     documentType: ""
//   });

//   const [documents, setDocuments] = useState([]);
//   const [search, setSearch] = useState("");

//   useEffect(() => {
//     loadDocuments();
//   }, []);

//   const loadDocuments = () => {
//     getVendorDocuments()
//       .then(res => setDocuments(res.data))
//       .catch(err => console.error(err));
//   };

//   const handleChange = (e) => {
//     setForm({
//       ...form,
//       [e.target.name]: e.target.value
//     });
//   };

// const handleSubmit = () => {

//   if (!vendorId) {
//     alert("Vendor not logged in");
//     return;
//   }

//   const payload = {
//     vendorId: vendorId,
//     documentName: form.documentName,
//     documentNumber: form.documentNumber,
//     documentType: form.documentType
//   };

//   console.log("Payload:", payload);

//   uploadDocument(payload)
//     .then(() => {
//       alert("Document Uploaded");
//       loadDocuments();
//     })
//     .catch(err => console.error(err));
// };

//   const filteredDocs = documents.filter(d =>
//     d.documentType?.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div style={{ padding: "20px" }}>

//       <h2>Vendor Documents</h2>

//       <h3>Upload Document</h3>

//       <input
//         name="documentName"
//         placeholder="Document Name"
//         onChange={handleChange}
//       />

//       <input
//         name="documentNumber"
//         placeholder="Document Number"
//         onChange={handleChange}
//       />

//       <input
//         name="documentType"
//         placeholder="Document Type"
//         onChange={handleChange}
//       />

//       <button onClick={handleSubmit}>Upload</button>

//       <hr/>

//       <h3>Search Document</h3>

//       <input
//         placeholder="Search by type"
//         value={search}
//         onChange={(e)=>setSearch(e.target.value)}
//       />

//       <h3>All Documents</h3>

//       <table border="1" cellPadding="10">

//         <thead>
//           <tr>
//             <th>ID</th>
//             <th>Document Number</th>
//             <th>Document Type</th>
//             <th>Vendor</th>
//           </tr>
//         </thead>

//         <tbody>

//           {filteredDocs.map(doc => (
//             <tr key={doc.id}>
//               <td>{doc.id}</td>
//               <td>{doc.documentNumber}</td>
//               <td>{doc.documentType}</td>
//               <td>{doc.vendor?.companyName}</td>
//             </tr>
//           ))}

//         </tbody>

//       </table>

//     </div>
//   );
// }














import { useEffect, useState } from "react";
import { uploadDocument, getVendorDocuments } from "../../api/vendorService";

export default function UploadDocuments() {

  const vendorId = localStorage.getItem("vendorId");

  const [form, setForm] = useState({
    documentName: "",
    documentNumber: "",
    documentType: ""
  });

  const [documents, setDocuments] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (vendorId) {
      loadDocuments();
    }
  }, [vendorId]);

  const loadDocuments = () => {
    getVendorDocuments()
      .then(res => setDocuments(res.data))
      .catch(err => console.error(err));
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = () => {

    if (!vendorId) {
      alert("Vendor not logged in");
      return;
    }

    const payload = {
      vendorId: Number(vendorId),
      documentName: form.documentName,
      documentNumber: form.documentNumber,
      documentType: form.documentType
    };

    uploadDocument(payload)
      .then(() => {
        alert("Document Uploaded Successfully");

        setForm({
          documentName: "",
          documentNumber: "",
          documentType: ""
        });

        loadDocuments();
      })
      .catch(err => console.error(err));
  };

  const filteredDocs = documents.filter(d =>
    d.documentType?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>

      <h2>Vendor Documents</h2>

      <h3>Upload Document</h3>

      <input
        name="documentName"
        placeholder="Document Name"
        value={form.documentName}
        onChange={handleChange}
      />

      <input
        name="documentNumber"
        placeholder="Document Number"
        value={form.documentNumber}
        onChange={handleChange}
      />

      <input
        name="documentType"
        placeholder="Document Type"
        value={form.documentType}
        onChange={handleChange}
      />

      <button onClick={handleSubmit}>Upload</button>

      <hr />

      <h3>Search Document</h3>

      <input
        placeholder="Search by type"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <h3>All Documents</h3>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Document Number</th>
            <th>Document Type</th>
            <th>Vendor Company</th>
          </tr>
        </thead>

        <tbody>
          {filteredDocs.map(doc => (
            <tr key={doc.id}>
              <td>{doc.id}</td>
              <td>{doc.documentNumber}</td>
              <td>{doc.documentType}</td>
              <td>{doc.vendor?.companyName}</td>
            </tr>
          ))}
        </tbody>

      </table>

    </div>
  );
}