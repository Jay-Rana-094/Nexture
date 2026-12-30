import React, { useEffect, useState } from 'react';
import AdminPage from './AdminPage';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

let soundPlayed = false;
const playOnce = (file) => {
  if (!soundPlayed) {
    const audio = new Audio(`${process.env.PUBLIC_URL}/${file}`);
    audio.play();
    soundPlayed = true;
    setTimeout(() => {
      soundPlayed = false;
    }, 1000);
  }
};

const Products = () => {
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);
  const [editForm, setEditForm] = useState({ name: '', price: '', description: '', image: '' });
  const [searchQuery, setSearchQuery] = useState('');
  const [sidebarVisible, setSidebarVisible] = useState(true);
  const navigate = useNavigate();

  const fetchProducts = async () => {
    try {
      const res = await fetch('http://localhost:6500/api/products');
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      toast.error("Failed to fetch products");
      playOnce("errorTone.mp3");
      console.error(err);
    }
  };

  const deleteProduct = async (id) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this product?');
    if (!confirmDelete) return;

    try {
      const res = await fetch(`http://localhost:6500/api/products/${id}`, {
        method: 'DELETE',
      });
      const result = await res.json();

      if (res.ok) {
        toast.success("🗑️ Product deleted!");
        playOnce("deleteTone.mp3");
        fetchProducts();
      } else {
        toast.error(result.error || 'Failed to delete product');
        playOnce("error.mp3");
      }
    } catch (err) {
      toast.error("Failed to delete product.");
      playOnce("error.mp3");
      console.error(err);
    }
  };

  const editProduct = (product) => {
    setEditingProduct(product._id);
    setEditForm({
      name: product.name,
      price: product.price,
      description: product.description,
      image: product.image || '',
    });
  };

  const saveEdit = async (id) => {
    try {
      const res = await fetch(`http://localhost:6500/api/products/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editForm),
      });
      const result = await res.json();

      if (res.ok) {
        toast.success("Product updated!");
        playOnce("updateTone.mp3");
        setEditingProduct(null);
        fetchProducts();
      } else {
        toast.error(result.error || 'Failed to update product');
        playOnce("errorTone.mp3");
      }
    } catch (err) {
      toast.error("Failed to update product.");
      playOnce("errorTone.mp3");
      console.error(err);
    }
  };

  const handleEditChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  const filtered = products.filter((product) =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-yellow-100 via-pink-100 to-purple-100">
      <div
        className="absolute top-0 left-0 h-full w-4 z-40"
        onMouseEnter={() => setSidebarVisible(true)}
      />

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
        } p-10`}
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-purple-800">🛍️ All Products</h2>
          <input
            type="text"
            placeholder="Search product..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 justify-items-center">
          {filtered.length > 0 ? (
            filtered.map((product) => (
              <div
                key={product._id}
                className="relative bg-white/40 backdrop-blur-xl border border-white/30 rounded-xl p-4 shadow-lg w-full max-w-xs flex flex-col items-center"
              >
                {editingProduct === product._id ? (
                  <div className="space-y-2 w-full">
                    <input
                      type="text"
                      name="name"
                      value={editForm.name}
                      onChange={handleEditChange}
                      className="w-full p-2 rounded border"
                    />
                    <input
                      type="number"
                      name="price"
                      value={editForm.price}
                      onChange={handleEditChange}
                      className="w-full p-2 rounded border"
                    />
                    <input
                      type="text"
                      name="description"
                      value={editForm.description}
                      onChange={handleEditChange}
                      className="w-full p-2 rounded border"
                    />
                    <input
                      type="text"
                      name="image"
                      value={editForm.image}
                      onChange={handleEditChange}
                      className="w-full p-2 rounded border"
                      placeholder="Image URL"
                    />
                    <button
                      onClick={() => saveEdit(product._id)}
                      className="w-full mt-2 py-1 bg-green-600 text-white rounded hover:bg-green-700"
                    >
                      Save
                    </button>
                  </div>
                ) : (
                  <>
                    {/* 🖼️ Product Image */}
                    <img
                      src={product.image}
                      alt={product.name}
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = product.image;
                      }}
                      className="w-32 h-32 object-cover rounded-lg mb-3 shadow"
                    />

                    <Link to={`/admin/productDetails/${product._id}`} className="block text-center">
                      <h3 className="text-lg font-semibold text-purple-700">{product.name}</h3>
                      <p className="text-gray-700 mt-1">₹{product.price}</p>
                      <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                        {product.description}
                      </p>
                    </Link>

                    <div className="flex justify-between w-full mt-2">
                      <button
                        onClick={() => editProduct(product)}
                        className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => deleteProduct(product._id)}
                        className="text-red-500 hover:text-red-700 text-sm font-medium"
                      >
                        Delete
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))
          ) : (
            <p className="text-center text-2xl text-red-500 font-semibold col-span-full">
              🙁 No matching products found.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;
