import React, { useEffect, useState } from 'react';
import AdminPage from './AdminPage';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [sidebarVisible, setSidebarVisible] = useState(true);

  const fetchOrders = async () => {
    try {
      const res = await fetch('http://localhost:6500/api/orders');
      const data = await res.json();
      setOrders(data);
    } catch (err) {
      console.error('❌ Failed to fetch orders:', err);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100">
      <div className="absolute top-0 left-0 h-full w-4 z-40" onMouseEnter={() => setSidebarVisible(true)} />
      <div
        onMouseLeave={() => setSidebarVisible(false)}
        className={`absolute top-0 left-0 h-full z-50 transition-opacity duration-500 ease-in-out ${
          sidebarVisible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <AdminPage />
      </div>

      <div
        className={`transition-all duration-500 ease-in-out ${
          sidebarVisible ? 'ml-72' : 'ml-4'
        } p-10 w-full`}
      >
        <h1 className="text-3xl font-bold mb-6 text-purple-800">📦 All Orders</h1>

        {orders.length > 0 ? (
          <table className="w-full bg-white rounded-xl shadow-lg">
            <thead className="bg-purple-200 text-left">
              <tr>
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4">Email</th>
                <th className="py-3 px-4">Total</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Date</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order, idx) => (
                <tr key={idx} className="border-t hover:bg-purple-50">
                  <td className="py-3 px-4">{order.user}</td>
                  <td className="py-3 px-4">{order.email}</td>
                  <td className="py-3 px-4">₹{order.total}</td>
                  <td className="py-3 px-4">{order.status}</td>
                  <td className="py-3 px-4">{new Date(order.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="text-center text-xl text-gray-600">No orders found.</p>
        )}
      </div>
    </div>
  );
};

export default Orders;
