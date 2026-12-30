import React, { useState } from 'react';
import AdminPage from './AdminPage';

const AddBlog = () => {
  const [form, setForm] = useState({ title: '', summary: '', content: '', image: '' });
  const [message, setMessage] = useState('');
  const [sidebarVisible, setSidebarVisible] = useState(true);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:6500/api/blogs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      setMessage(data.message);
      setForm({ title: '', summary: '', content: '', image: '' });
    } catch (err) {
      setMessage('❌ Failed to add blog');
    }
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-tr from-yellow-100 via-pink-100 to-purple-100">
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
        } w-full flex justify-center items-center min-h-screen px-6`}
      >
        <div className="bg-white/50 backdrop-blur-md p-10 rounded-2xl shadow-lg w-full max-w-xl">
          <h1 className="text-3xl font-bold mb-6 text-purple-800 text-center">📝 Add Blog</h1>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Title"
              className="w-full p-3 border rounded"
              required
            />
            <input
              name="summary"
              value={form.summary}
              onChange={handleChange}
              placeholder="Summary"
              className="w-full p-3 border rounded"
              required
            />
            <input
              name="image"
              value={form.image}
              onChange={handleChange}
              placeholder="Image URL"
              className="w-full p-3 border rounded"
              required
            />
            <textarea
              name="content"
              value={form.content}
              onChange={handleChange}
              placeholder="Content"
              rows={5}
              className="w-full p-3 border rounded"
              required
            />
            <button
              type="submit"
              className="bg-purple-600 text-white px-6 py-3 rounded hover:bg-purple-700 w-full"
            >
              Add Blog
            </button>
            {message && <p className="text-green-600 font-medium text-center">{message}</p>}
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddBlog;
