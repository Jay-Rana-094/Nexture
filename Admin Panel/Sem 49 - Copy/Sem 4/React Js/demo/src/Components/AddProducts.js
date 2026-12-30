import React, { useState } from 'react';
import AdminPage from './AdminPage';
import { toast } from 'react-toastify';

const playSound = (fileName) => {
  const audio = new Audio(`${process.env.PUBLIC_URL}/${fileName}`);
  audio.play();
};

const AddProducts = () => {
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    description: '',
    image: '', // 🆕 image field
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:6500/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        toast.success("Product added successfully!");
        playSound("successTone.mp3");
        setFormData({ name: '', price: '', description: '', image: '' });
      } else {
        toast.error(`${data.error || 'Failed to add product'}`);
      }
    } catch (error) {
      toast.error("Failed to add product.");
      console.error("Error from frontend:", error);
    }
  };

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-blue-300 via-sky-200 to-indigo-300">
      <AdminPage />

      <div className="flex flex-col justify-center items-center w-full p-8">
        <div className="bg-white/20 backdrop-blur-xl border border-white/30 shadow-2xl rounded-3xl p-10 w-full max-w-xl text-white">
          <h1 className="text-3xl font-extrabold text-center mb-6 drop-shadow-md">Add New Product</h1>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block mb-1 text-sm font-medium text-black">Product Name</label>
              <input
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                className="w-full p-3 rounded-lg bg-white/30 border border-white/20 backdrop-blur-sm text-black focus:outline-none focus:ring-2 focus:ring-blue-200"
                placeholder="Enter product name"
                required
              />
            </div>

            <div>
              <label className="block mb-1 text-sm font-medium text-black">Product Price</label>
              <input
                name="price"
                type="number"
                value={formData.price}
                onChange={handleChange}
                className="w-full p-3 rounded-lg bg-white/30 border border-white/20 backdrop-blur-sm text-black focus:outline-none focus:ring-2 focus:ring-blue-200"
                placeholder="Enter product price"
                required
              />
            </div>

            <div>
              <label className="block mb-1 text-sm font-medium text-black">Product Description</label>
              <input
                name="description"
                type="text"
                value={formData.description}
                onChange={handleChange}
                className="w-full p-3 rounded-lg bg-white/30 border border-white/20 backdrop-blur-sm text-black focus:outline-none focus:ring-2 focus:ring-blue-200"
                placeholder="Enter product description"
                required
              />
            </div>

            {/* 🆕 Image URL Field */}
            <div>
              <label className="block mb-1 text-sm font-medium text-black">Product Image URL</label>
              <input
                name="image"
                type="text"
                value={formData.image}
                onChange={handleChange}
                className="w-full p-3 rounded-lg bg-white/30 border border-white/20 backdrop-blur-sm text-black focus:outline-none focus:ring-2 focus:ring-blue-200"
                placeholder="Enter image URL (https://...)"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-lg font-bold text-white shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddProducts;
