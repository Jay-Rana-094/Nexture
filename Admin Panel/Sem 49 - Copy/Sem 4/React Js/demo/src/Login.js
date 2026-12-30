import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const Login = () => {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!formData.username || !formData.password) {
      toast.error('Please fill in both fields');
      return;
    }

    try {
      const res = await fetch('http://localhost:6500/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem('adminToken', data.token);
        localStorage.setItem('adminUsername', formData.username);
        toast.success('Login successful!');
        navigate('/Dashboard');
      } else {
        toast.error(data.error || 'Login failed');
      }
    } catch (err) {
      toast.error('Server error');
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-400 via-pink-400 to-blue-400">
      <div className="bg-white/20 backdrop-blur-xl shadow-2xl rounded-3xl p-10 w-full max-w-md border border-white/30">
        <h2 className="text-3xl font-extrabold text-white text-center mb-6 drop-shadow-lg">Admin Login</h2>
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="text-white font-semibold">Username</label>
            <input
              type="text"
              name="username"
              placeholder="Enter username"
              onChange={handleChange}
              className="w-full mt-1 p-3 rounded-lg bg-white/30 text-teal-950 placeholder-black backdrop-blur-md border border-white/20 focus:outline-none focus:ring-2 focus:ring-purple-300 shadow-inner"
              required
            />
          </div>
          <div>
            <label className="text-white font-semibold">Password</label>
            <input
              type="password"
              name="password"
              placeholder="Enter password"
              onChange={handleChange}
              className="w-full mt-1 p-3 rounded-lg bg-white/30 text-teal-950 placeholder-black backdrop-blur-md border border-white/20 focus:outline-none focus:ring-2 focus:ring-purple-300 shadow-inner"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 text-white font-bold py-3 rounded-lg shadow-md hover:shadow-xl transition-all hover:scale-105 duration-300"
          >
            Login
          </button>
          <button
  onClick={() => window.location.href = 'http://localhost:6500/auth/google'}
  className="bg-red-500 text-white px-4 py-2 rounded shadow"
>
  Sign in with Google
</button>

        </form>
      </div>
    </div>
  );
};

export default Login;
