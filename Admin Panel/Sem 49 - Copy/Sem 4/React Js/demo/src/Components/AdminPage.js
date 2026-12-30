import { Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';

const AdminPage = ({ setIsHovered }) => {
  const navigate = useNavigate();
  const [localHovered, setLocalHovered] = useState(true);

  useEffect(() => {
    setIsHovered && setIsHovered(localHovered);
  }, [localHovered]);

  const handleLogout = () => {
    const password = prompt(" Enter your password to logout:");
    if (!password) return alert(" Logout cancelled. Password is required.");
    if (password !== "Jay Boss") return alert("Incorrect password. Logout denied.");
    if (window.confirm("You will be logged out. Confirm?")) navigate('/');
  };

  return (
    <>
      <div
        onMouseEnter={() => setLocalHovered(true)}
        className="fixed top-0 left-0 h-full w-4 bg-transparent z-40"
      />
      <div
        onMouseEnter={() => setLocalHovered(true)}
        onMouseLeave={() => setLocalHovered(false)}
        className={`
          fixed top-0 left-0 h-full w-72 bg-white shadow-lg p-6 rounded-r-2xl z-50
          transition-opacity duration-500 ease-in-out
          ${localHovered ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}
        `}
      >
        <h1 className="text-2xl font-bold text-indigo-600 mb-8">Admin Panel</h1>
        <ul className="space-y-6 text-lg">
          <li>
            <button className="w-full text-left text-red-600 hover:text-red-800 font-medium" onClick={handleLogout}>
              🚪 Admin Logout
            </button>
          </li>
          <li><Link to="/addProducts" className="block text-gray-700 hover:text-purple-700">➕ Add Product</Link></li>
          <li><Link to="/Dashboard" className="block text-gray-700 hover:text-purple-700">📊 Dashboard</Link></li>
          <li><Link to="/Products" className="block text-gray-700 hover:text-purple-700">🛍️ Products</Link></li>
          {/* <li><Link to="/productDetails" className="block text-gray-700 hover:text-purple-700">🛍️ Products Details</Link></li> */}
          <li><Link to="/report" className="block text-gray-700 hover:text-purple-700">📄 Report</Link></li>
          <li>
            <Link to="/addBlog" className="block text-gray-700 hover:text-purple-700 transition-colors">✍️ Add Blog</Link>
          </li>
          <li>
            <Link to="/manageBlogs" className="block text-gray-700 hover:text-purple-700 transition-colors">🛠️ Manage Blogs</Link>
          </li>
          <li><Link to="/Orders" className="block text-gray-700 hover:text-purple-700">📦 Orders</Link></li>

        </ul>
      </div>
    </>
  );
};

export default AdminPage;
