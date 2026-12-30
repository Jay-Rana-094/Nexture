import React, { useEffect, useState } from 'react';
import AdminPage from './AdminPage';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

const Report = () => {
  const [products, setProducts] = useState([]);
  const [weeklyStats, setWeeklyStats] = useState([]);
  const [isSidebarHovered, setIsSidebarHovered] = useState(true); // Sidebar tracking

  const fetchProducts = async () => {
    try {
      const res = await fetch('http://localhost:6500/api/products');
      const data = await res.json();
      setProducts(data);
      generateWeeklyStats(data);
    } catch (err) {
      console.error(" Failed to fetch products:", err);
    }
  };

  const generateWeeklyStats = (data) => {
    const today = new Date();
    const days = Array.from({ length: 7 }).map((_, i) => {
      const date = new Date(today);
      date.setDate(today.getDate() - i);
      return {
        label: date.toISOString().split('T')[0],
        count: data.filter(p => {
          const created = p.createdAt ? new Date(p.createdAt) : null;
          return created && created.toDateString() === date.toDateString();
        }).length,
      };
    }).reverse();
    setWeeklyStats(days);
  };

  // const exportCSV = () => {
  //   const headers = ['Name,Price,Description'];
  //   const rows = products.map(p => `${p.name},${p.price},${p.description}`);
  //   const csv = [...headers, ...rows].join('\n');
  //   const blob = new Blob([csv], { type: 'text/csv' });
  //   const url = URL.createObjectURL(blob);

  //   const a = document.createElement('a');
  //   a.href = url;
  //   a.download = 'products_report.csv';
  //   a.click();
  //   URL.revokeObjectURL(url);
  // };

  const exportPDF = () => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("Products Report", 14, 22);

    const columns = ["Name", "Price", "Description"];
    const rows = products.map(p => [p.name, p.price.toString(), p.description]);

    autoTable(doc, {
      startY: 30,
      head: [columns],
      body: rows,
    });

    doc.save("products_report.pdf");
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const prices = products.map(p => p.price);
  const total = products.length;
  const avg = prices.length ? (prices.reduce((a, b) => a + b) / prices.length).toFixed(2) : 0;
  const max = Math.max(...prices);
  const min = Math.min(...prices);

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-yellow-100 via-pink-100 to-purple-100">
      <AdminPage setIsHovered={setIsSidebarHovered} />
      <div className={`transition-all duration-500 px-8 py-6 ${isSidebarHovered ? 'ml-72' : 'ml-4'} w-full`}>
        <h1 className="text-4xl font-bold text-purple-800 mb-6">📄 Reports</h1>

        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-4 rounded-xl shadow text-center">
            <p className="text-gray-600">Total Products</p>
            <h2 className="text-2xl font-bold text-purple-600">{total}</h2>
          </div>
          <div className="bg-white p-4 rounded-xl shadow text-center">
            <p className="text-gray-600">Average Price</p>
            <h2 className="text-2xl font-bold text-purple-600">₹{avg}</h2>
          </div>
          <div className="bg-white p-4 rounded-xl shadow text-center">
            <p className="text-gray-600">Max Price</p>
            <h2 className="text-2xl font-bold text-green-600">₹{max}</h2>
          </div>
          <div className="bg-white p-4 rounded-xl shadow text-center">
            <p className="text-gray-600">Min Price</p>
            <h2 className="text-2xl font-bold text-red-600">₹{min}</h2>
          </div>
        </div>

        
        <div className="bg-white rounded-xl shadow p-6 mb-10">
          <h2 className="text-2xl font-bold text-purple-700 mb-4">📅 Weekly Product Additions</h2>
          <table className="w-full text-left border-collapse">
            <thead className="bg-purple-100 text-gray-700">
              <tr>
                <th className="py-2 px-4">Date</th>
                <th className="py-2 px-4">Products Added</th>
              </tr>
            </thead>
            <tbody>
              {weeklyStats.map((d, i) => (
                <tr key={i} className="border-b">
                  <td className="py-2 px-4">{d.label}</td>
                  <td className="py-2 px-4">{d.count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        
        <div className="bg-white rounded-xl shadow p-6 mb-6">
          <h2 className="text-2xl font-bold text-purple-700 mb-4">🆕 Recently Added Products</h2>
          <ul className="space-y-3">
            {products.slice(-5).reverse().map(p => (
              <li key={p._id} className="bg-purple-50 p-4 rounded shadow-sm">
                <p className="text-lg font-semibold text-purple-800">{p.name}</p>
                <p className="text-sm text-gray-700">₹{p.price} — {p.description}</p>
              </li>
            ))}
          </ul>
        </div>

        
        <div>
          {/* <button
            onClick={exportCSV}
            className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded shadow"
          >
            Export as CSV
          </button> */}
          <button
            onClick={exportPDF}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded shadow ml-4"
          >
            📄 Export as PDF
          </button>
        </div>
      </div>
    </div>
  );
};

export default Report;
