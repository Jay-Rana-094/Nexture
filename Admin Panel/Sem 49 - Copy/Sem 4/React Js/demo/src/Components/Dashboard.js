import React, { useEffect, useState } from 'react';
import AdminPage from './AdminPage';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const [products, setProducts] = useState([]);
  const [weeklyData, setWeeklyData] = useState([]);
  const [isSidebarHovered, setIsSidebarHovered] = useState(true);
  const navigate = useNavigate();
  const [blogCount, setBlogCount] = useState(0);
  const fetchBlogs = async () => {
    try {
      const res = await fetch('http://localhost:6500/api/blogs');
      const data = await res.json();
      setBlogCount(data.length);
    } catch (err) {
      console.error("❌ Error fetching blogs:", err);
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchBlogs();
  }, []);

  const [adminUsername, setAdminUsername] = useState('');

useEffect(() => {
  const storedUsername = localStorage.getItem('adminUsername');
  if (storedUsername) {
    setAdminUsername(storedUsername);
  }

  fetchProducts();
  fetchBlogs();
}, []);

  const fetchProducts = async () => {
    try {
      const res = await fetch('http://localhost:6500/api/products');
      const data = await res.json();
      setProducts(data);
      prepareWeeklyData(data);
    } catch (err) {
      console.error('Failed to fetch products:', err);
    }
  };

  const prepareWeeklyData = (data) => {
    const today = new Date();
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const chartData = [];

    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(today.getDate() - i);
      const dayName = days[d.getDay()];
      const count = data.filter(p => {
        const created = p.createdAt ? new Date(p.createdAt) : null;
        return created && created.toDateString() === d.toDateString();
      }).length;

      chartData.push({ day: dayName, products: count });
    }

    setWeeklyData(chartData);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-sky-100 via-purple-100 to-pink-100">
      <AdminPage setIsHovered={setIsSidebarHovered} />
      <div className={`transition-all duration-500 px-8 py-6 ${isSidebarHovered ? 'ml-72' : 'ml-4'} w-full`}>
        <h1 className="text-4xl font-bold mb-6 text-purple-800">📊 Admin Dashboard</h1>

        {/* Top Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white shadow-lg rounded-xl p-6 text-center">
            <h2 className="text-xl font-semibold text-gray-700">🛍️ Total Products</h2>
            <p className="text-3xl font-bold text-purple-700 mt-2">{products.length}</p>
          </div>
          <div className="bg-white shadow-lg rounded-xl p-6 text-center">
            <h2 className="text-xl font-semibold text-gray-700">📈 Added This Week</h2>
            <p className="text-3xl font-bold text-green-600 mt-2">
              {weeklyData.reduce((sum, d) => sum + d.products, 0)}
            </p>
          </div>
          <div
            onClick={() => navigate('/report')}
            className="bg-white shadow-lg rounded-xl p-6 text-center cursor-pointer hover:bg-blue-100 transition"
            role="button"
            tabIndex={0}
            onKeyDown={(e) => { if (e.key === 'Enter') navigate('/report'); }}
          >
            <h2 className="text-xl font-semibold text-gray-700">📄 Reports</h2>
            <p className="text-3xl font-bold text-blue-600 mt-2">21</p>
          </div>
          <div className="bg-white shadow-lg rounded-xl p-6 text-center">
           
  <h2 className="text-xl font-semibold text-gray-700">👤 Logged In</h2>
  <p className="text-3xl font-bold text-gray-800 mt-2">
    {adminUsername || 'Admin'}
  </p>


          </div>
        </div>


        <div className="flex flex-wrap gap-4 mb-8">
          <button
            onClick={() => navigate('/addProducts')}
            className="bg-purple-600 hover:bg-purple-700 text-white font-semibold px-6 py-2 rounded-xl shadow transition"
          >
            ➕ Add Product
          </button>
          <button
            onClick={() => navigate('/products')}
            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-6 py-2 rounded-xl shadow transition"
          >
            🛍️ View All Products
          </button>
        </div>
        <div className="bg-white shadow-lg rounded-xl p-6 text-center">
          <h2 className="text-xl font-semibold text-gray-700">📝 Blogs</h2>
          <p className="text-3xl font-bold text-pink-600 mt-2">{blogCount}</p>
        </div>


        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold mb-4 text-purple-700">🕒 Recent Products</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full table-auto">
              <thead>
                <tr className="bg-purple-100 text-left">
                  <th className="px-4 py-2 font-medium text-gray-700">Product Name</th>
                  <th className="px-4 py-2 font-medium text-gray-700">Price</th>
                  <th className="px-4 py-2 font-medium text-gray-700">Description</th>
                </tr>
              </thead>
              <tbody>
                {products.slice(-5).reverse().map((product) => (
                  <tr key={product._id} className="border-b hover:bg-purple-50">
                    <td className="px-4 py-2">{product.name}</td>
                    <td className="px-4 py-2">₹{product.price}</td>
                    <td className="px-4 py-2">{product.description}</td>
                  </tr>
                ))}
                {products.length === 0 && (
                  <tr>
                    <td colSpan="3" className="text-center py-4 text-gray-500">
                      No products found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
