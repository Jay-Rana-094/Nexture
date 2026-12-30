import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import AdminPage from './AdminPage';
import { toast } from 'react-toastify';

const ProductDetails = () => {
 const { productId } = useParams();

  const [form, setForm] = useState({
    price: '',
    category: '',
    brand: '',
    specifications: '',
    detailedDescription: '',
    features: '',
    warranty: '',
    stock: '',
    rating: '',
    reviews: ''
  });

  const [product, setProduct] = useState(null); // for basic product data
  const [sidebarVisible, setSidebarVisible] = useState(true);
  const [loading, setLoading] = useState(false);

  // Fetch product info
  const fetchProductInfo = async () => {
    try {
      const res = await fetch(`http://localhost:6500/api/products/${productId}`);
      const data = await res.json();
      setProduct(data);
    } catch (err) {
      toast.error('❌ Failed to load product info');
    }
  };

  // Fetch product details (if already exist)
  const fetchProductDetails = async () => {
    try {
      const res = await fetch(`http://localhost:6500/api/productDetails/${productId}`);
      if (res.ok) {
        const data = await res.json();
        setForm({
          price: data.price || '',
          category: data.category || '',
          brand: data.brand || '',
          specifications: data.specifications || '',
          detailedDescription: data.detailedDescription || '',
          features: data.features || '',
          warranty: data.warranty || '',
          stock: data.stock || '',
          rating: data.rating || '',
          reviews: data.reviews || ''
        });
      }
    } catch (err) {
      console.error('Error fetching product details:', err);
    }
  };

  useEffect(() => {
    fetchProductInfo();
    fetchProductDetails();
  }, [productId]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:6500/api/productDetails`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId, ...form })
      });

      const data = await res.json();
      if (res.ok) {
        toast.success('✅ Product details saved!');
      } else {
        toast.error(data.error || '❌ Failed to save details');
      }
    } catch (err) {
      toast.error('❌ Failed to save details');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-yellow-100 via-pink-100 to-purple-100">
      <div
        className="absolute top-0 left-0 h-full w-4 z-40"
        onMouseEnter={() => setSidebarVisible(true)}
      />
      <div
        onMouseLeave={() => setSidebarVisible(false)}
        className={`absolute top-0 left-0 h-full z-50 transition-opacity duration-500 ease-in-out ${sidebarVisible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
      >
        <AdminPage />
      </div>

      <div className={`transition-all duration-500 ease-in-out ${sidebarVisible ? 'ml-72' : 'ml-4'} p-10 w-full`}>
        <h2 className="text-3xl font-bold text-purple-800 mb-6">📋 Product Details Management</h2>

        {/* Basic Product Info Display */}
        <div className="mb-6 p-4 rounded-lg bg-white/60 shadow-sm border border-purple-200">
          <p className="font-semibold text-purple-900 mb-2">
            🆔 <strong>Product ID:</strong> {productId}
          </p>
          <p><strong>📦 Name:</strong> {product?.name || 'N/A'}</p>
          <p><strong>💰 Price:</strong> ₹{product?.price || 'N/A'}</p>
          <p><strong>📝 Description:</strong> {product?.description || 'N/A'}</p>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
          <input type="text" name="price" value={form.price} onChange={handleChange} placeholder="Discount Price" className="p-2 border rounded" required />
          <input type="text" name="category" value={form.category} onChange={handleChange} placeholder="Category" className="p-2 border rounded" required />
          <input type="text" name="brand" value={form.brand} onChange={handleChange} placeholder="Brand" className="p-2 border rounded" />
          <input type="text" name="specifications" value={form.specifications} onChange={handleChange} placeholder="Specifications" className="p-2 border rounded" />
          <textarea name="detailedDescription" value={form.detailedDescription} onChange={handleChange} placeholder="Detailed Description" className="p-2 border rounded col-span-full" />
          <input type="text" name="features" value={form.features} onChange={handleChange} placeholder="Features" className="p-2 border rounded" />
          <input type="text" name="warranty" value={form.warranty} onChange={handleChange} placeholder="Warranty" className="p-2 border rounded" />
          <input type="number" name="stock" value={form.stock} onChange={handleChange} placeholder="Stock" className="p-2 border rounded" required />
          <input type="number" step="0.1" max="5" min="0" name="rating" value={form.rating} onChange={handleChange} placeholder="Rating (0 - 5)" className="p-2 border rounded" />
          <textarea name="reviews" value={form.reviews} onChange={handleChange} placeholder="Reviews" className="p-2 border rounded col-span-full" />

          <button type="submit" disabled={loading} className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 px-6 rounded col-span-full mt-4">
            {loading ? 'Saving...' : 'Save / Update Details'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ProductDetails;
