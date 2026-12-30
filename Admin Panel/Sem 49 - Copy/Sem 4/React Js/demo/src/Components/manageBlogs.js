import React, { useEffect, useState } from 'react';
import AdminPage from './AdminPage';

const ManageBlogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editForm, setEditForm] = useState({ title: '', summary: '', content: '', image: '' });
  const [sidebarVisible, setSidebarVisible] = useState(true);

  const fetchBlogs = async () => {
    try {
      const res = await fetch('http://localhost:6500/api/blogs');
      const data = await res.json();
      setBlogs(data);
    } catch (err) {
      console.error('❌ Error fetching blogs:', err);
    }
  };

  const deleteBlog = async (id) => {
    if (!window.confirm('Are you sure you want to delete this blog?')) return;
    try {
      await fetch(`http://localhost:6500/api/blogs/${id}`, { method: 'DELETE' });
      fetchBlogs();
    } catch (err) {
      console.error('❌ Error deleting blog:', err);
    }
  };

  const startEdit = (blog) => {
    setEditId(blog._id);
    setEditForm({
      title: blog.title,
      summary: blog.summary,
      content: blog.content,
      image: blog.image,
    });
  };

  const handleChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value });
  };

  const saveEdit = async () => {
    try {
      await fetch(`http://localhost:6500/api/blogs/${editId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editForm),
      });
      setEditId(null);
      fetchBlogs();
    } catch (err) {
      console.error('❌ Error updating blog:', err);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  return (
    <div className="relative min-h-screen bg-gradient-to-tr from-yellow-100 via-pink-100 to-purple-100">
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
        <h1 className="text-3xl font-bold mb-6 text-purple-800">🛠️ Manage Blogs</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogs.map((blog) => (
            <div key={blog._id} className="bg-white p-4 rounded-lg shadow relative flex flex-col">
              {editId === blog._id ? (
                <div className="space-y-2">
                  <input type="text" name="title" value={editForm.title} onChange={handleChange} className="w-full border p-2 rounded" />
                  <input type="text" name="summary" value={editForm.summary} onChange={handleChange} className="w-full border p-2 rounded" />
                  <input type="text" name="image" value={editForm.image} onChange={handleChange} className="w-full border p-2 rounded" />
                  <textarea name="content" value={editForm.content} onChange={handleChange} className="w-full border p-2 rounded" rows={3} />
                  <button onClick={saveEdit} className="bg-green-600 text-white px-4 py-2 rounded">Save</button>
                </div>
              ) : (
                <>
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="w-full h-auto object-cover rounded mb-3"
                  />
                  <h2 className="text-lg font-bold text-purple-700">{blog.title}</h2>
                  <p className="text-sm text-gray-600">{blog.summary}</p>
                  <p className="text-xs text-gray-500 line-clamp-2">{blog.content}</p>
                  <div className="flex gap-4 mt-3">
                    <button onClick={() => startEdit(blog)} className="text-blue-600 hover:underline">Edit</button>
                    <button onClick={() => deleteBlog(blog._id)} className="text-red-600 hover:underline">Delete</button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ManageBlogs;
