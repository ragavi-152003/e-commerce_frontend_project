// import React, { useEffect, useState } from "react";
// import { getOrders } from "../services/api";

// const Orders = () => {
//   const [orders, setOrders] = useState([]);

//   useEffect(() => {
//     getOrders()
//       .then((data) => setOrders(data))
//       .catch((err) => console.error(err));
//   }, []);

//   return (
//     <div>
//       <h2>My Orders</h2>

//       {orders.length === 0 && <p>No orders found</p>}

//       {orders.map((o) => (
//         <div key={o.id}>
//           <p>Order ID: {o.id}</p>
//           <p>Total: ₹{o.total_amount}</p>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default Orders;
// import { useEffect, useState } from "react";
// import "../styles/Orders.css";
// import { getOrders } from "../services/api";

// const Orders = () => {
//   const [orders, setOrders] = useState([]);

//   useEffect(() => {
//     const fetchOrders = async () => {
//       const data = await getOrders();
//       setOrders(data);
//     };
//     fetchOrders();
//   }, []);

//   return (
//     <div className="orders-page">
//       <h2>My Orders</h2>
//       {orders.length === 0 ? (
//         <p>No orders yet.</p>
//       ) : (
//         orders.map((order) => (
//           <div key={order.id} className="order-card">
//             <p><strong>Order ID:</strong> {order.id}</p>
//             <p><strong>Name:</strong> {order.name}</p>
//             <p><strong>Email:</strong> {order.email}</p>
//             <p><strong>Mobile:</strong> {order.mobile}</p>
//             <p><strong>Address:</strong> {order.address}</p>
//             <p><strong>Product:</strong> {order.product_name}</p>
//             <p><strong>Total:</strong> ₹{order.price}</p>
//           </div>
//         ))
//       )}
//     </div>
//   );
// };

// export default Orders;
// import { useEffect, useState } from "react";
// import "../styles/Orders.css";

// const Orders = () => {
//   const [orders, setOrders] = useState([]);

//   useEffect(() => {
//     fetch("http://127.0.0.1:8000/api/orders/")
//       .then((res) => res.json())
//       .then((data) => setOrders(data))
//       .catch((err) => console.error(err));
//   }, []);

//   return (
//     <div className="orders-page">
//       <h2>My Orders</h2>

//       {orders.length === 0 && <p>No orders found</p>}

//       {orders.map((order) => (
//         <div className="order-card" key={order.id}>
//           <div className="order-info">
//             <h4>Order ID: {order.id}</h4>
//             <p><strong>Name:</strong> {order.name}</p>
//             <p><strong>Address:</strong> {order.address}</p>
//             <p className="price">₹ {order.total_price}</p>
//           </div>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default Orders;
import { useEffect, useState } from "react";
import "../styles/Orders.css";

const Orders = () => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/orders/")
      .then((res) => res.json())
      .then((data) => setOrders(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="orders-page">
      <h2>My Orders</h2>

      {orders.length === 0 && <p className="no-orders">No orders found</p>}

      {orders.map((order) => (
        <div className="order-list-card" key={order.id}>
          <div className="order-left">
            <h4>Order {order.id}</h4>
            <p><b>Name:</b> {order.name}</p>
            <p><b>Address:</b> {order.address}</p>
            {order.product_image && (
              <img
                src={`http://127.0.0.1:8000${order.product_image}`}
                alt={order.product_name}
                className="order-image"
              />
            )}

            {order.product_name && (
              <p><b>Product:</b> {order.product_name}</p>
            )}

            {order.product_name && <p><b>Product:</b> {order.product_name}</p>}
          </div>

          <div className="order-right">
            <span className="order-price">₹ {order.total_price}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Orders;
