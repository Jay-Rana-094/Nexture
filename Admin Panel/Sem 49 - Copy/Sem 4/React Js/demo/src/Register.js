// import React, { useState } from 'react';

// const Register = () => {
//   const [formData, setFormData] = useState({ username: '', password: '' });

//   const handleChange = e => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleRegister = async e => {
//     e.preventDefault();
//     const res = await fetch(`${process.env.REACT_APP_API_URL || 'http://localhost:5000'}/api/auth/register`, {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify(formData),
//     });
//     const data = await res.json();
//     alert(data.message || data.error);
//   };

//   return (
//     <form onSubmit={handleRegister} className="p-8 max-w-md mx-auto bg-white rounded shadow">
//       <h2 className="text-2xl mb-4 font-bold text-center">Admin Register</h2>
//       <input type="text" name="username" placeholder="Username" onChange={handleChange} className="w-full mb-4 p-2 border" required />
//       <input type="password" name="password" placeholder="Password" onChange={handleChange} className="w-full mb-4 p-2 border" required />
//       <button className="w-full bg-blue-600 text-white py-2 rounded">Register</button>
//     </form>
//   );
// };

// export default Register;
