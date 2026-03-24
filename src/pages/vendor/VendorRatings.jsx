






// import { useEffect, useState } from "react";
// import { getVendorRatings } from "../../api/vendorService";

// export default function VendorRatings() {

//   const [ratings, setRatings] = useState([]);
//   const vendorId = localStorage.getItem("vendorId");

//   useEffect(() => {
//     getVendorRatings(vendorId)
//       .then(res => setRatings(res.data))
//       .catch(err => console.error(err));
//   }, []);

//   // ⭐ Convert number to stars
//   const renderStars = (score) => {
//     const stars = [];
//     const rating = Math.min(5, Math.round(score / 20)); // convert score → 5 stars

//     for (let i = 1; i <= 5; i++) {
//       stars.push(
//         <span key={i} style={{
//           color: i <= rating ? "#FFD700" : "#ccc",
//           fontSize: "20px"
//         }}>
//           ★
//         </span>
//       );
//     }
//     return stars;
//   };

//   return (
//     <div style={{ padding: "30px" }}>

//       <h2 style={{ marginBottom: "20px" }}>Vendor Profile & Ratings</h2>

//       {ratings.map(r => (

//         <div
//           key={r.id}
//           style={{
//             border: "1px solid #ddd",
//             borderRadius: "12px",
//             padding: "20px",
//             marginBottom: "20px",
//             boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
//             background: "#fff",
//             cursor: "grab"
//           }}
//         >

//           {/* Vendor Profile */}
//           <div style={{ marginBottom: "15px" }}>

//             <h3>{r.vendor.companyName}</h3>

//             <p><b>Contact:</b> {r.vendor.contactPerson}</p>
//             <p><b>Email:</b> {r.vendor.email}</p>
//             <p><b>Phone:</b> {r.vendor.phone}</p>
//             <p><b>GST:</b> {r.vendor.gstNumber}</p>

//           </div>

//           <hr />

//           {/* Ratings */}
//           <div style={{
//             display: "flex",
//             justifyContent: "space-between",
//             marginTop: "15px"
//           }}>

//             <div>
//               <h4>Quality</h4>
//               {renderStars(r.qualityScore)}
//             </div>

//             <div>
//               <h4>Delivery</h4>
//               {renderStars(r.deliveryScore)}
//             </div>

//             <div>
//               <h4>Price</h4>
//               {renderStars(r.priceScore)}
//             </div>

//           </div>

//         </div>

//       ))}

//     </div>
//   );
// }




import { useEffect, useState } from "react";
import { getVendorRatings } from "../../api/vendorService";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";

export default function VendorRatings() {

  const [ratings, setRatings] = useState([]);
  const vendorId = localStorage.getItem("vendorId");

  useEffect(() => {
    getVendorRatings(vendorId)
      .then(res => setRatings(res.data))
      .catch(err => console.error(err));
  }, []);

  // ⭐ convert score to stars
  const renderStars = (score) => {
    const stars = [];
    const rating = Math.min(5, Math.round(score / 20));

    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span key={i} style={{
          color: i <= rating ? "#FFD700" : "#ccc",
          fontSize: "20px"
        }}>
          ★
        </span>
      );
    }
    return stars;
  };

  // ⭐ drag logic
  const onDragEnd = (result) => {

    if (!result.destination) return;

    const items = Array.from(ratings);
    const [moved] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, moved);

    setRatings(items);
  };

  return (
    <div style={{ padding: "30px" }}>

      <h2 style={{ marginBottom: "20px" }}>Vendor Ratings Dashboard</h2>

      <DragDropContext onDragEnd={onDragEnd}>

        <Droppable droppableId="cards" direction="horizontal">

          {(provided) => (

            <div
              ref={provided.innerRef}
              {...provided.droppableProps}
              style={{
                display: "flex",
                gap: "20px"
              }}
            >

              {ratings.map((r, index) => (

                <Draggable
                  key={r.id}
                  draggableId={String(r.id)}
                  index={index}
                >

                  {(provided) => (

                    <div
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      {...provided.dragHandleProps}
                      style={{
                        width: "260px",
                        background: "#ffffff",
                        borderRadius: "12px",
                        padding: "20px",
                        boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
                        textAlign: "center",
                        ...provided.draggableProps.style
                      }}
                    >

                      {/* Vendor Image */}

                      <img
                        src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
                        alt="vendor"
                        style={{
                          width: "80px",
                          height: "80px",
                          borderRadius: "50%",
                          marginBottom: "10px"
                        }}
                      />

                      {/* Vendor Profile */}

                      <h3>{r.vendor.companyName}</h3>

                      <p style={{ fontSize: "14px", color: "gray" }}>
                        {r.vendor.email}
                      </p>

                      <p style={{ fontSize: "14px" }}>
                        Contact: {r.vendor.contactPerson}
                      </p>

                      <hr />

                      {/* Ratings */}

                      <p>
                        <b>Quality</b><br/>
                        {renderStars(r.qualityScore)}
                      </p>

                      <p>
                        <b>Delivery</b><br/>
                        {renderStars(r.deliveryScore)}
                      </p>

                      <p>
                        <b>Price</b><br/>
                        {renderStars(r.priceScore)}
                      </p>

                    </div>

                  )}

                </Draggable>

              ))}

              {provided.placeholder}

            </div>

          )}

        </Droppable>

      </DragDropContext>

    </div>
  );
}