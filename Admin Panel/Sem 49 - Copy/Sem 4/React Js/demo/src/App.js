// import './App.css';
// import Form from './Form';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import AddProducts from './Components/AddProducts';
import Dashboard from './Components/Dashboard';
import Report from './Components/Report';
import Login from './Login';
import AdminPage from './Components/AdminPage';
import Products from './Components/Products';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import AddBlog from './Components/AddBlog';
import ManageBlogs from './Components/manageBlogs';
import Orders from './Components/Orders';
import ProductDetails from './Components/productDetails';
// import AddBlog from './Components/AddBlog';
// import { AnimatePresence } from 'framer-motion';
// import Register from './Register';


function App() {

  return (
    <>
      <BrowserRouter basename={process.env.PUBLIC_URL || undefined}>
        <Routes>
          <Route path="/" element={<Login />} />
          {/* <Route path="/register" element={<Register />} /> */}
          <Route path='/Admin Page' element={<AdminPage />} />
          <Route path='/addProducts' element={<AddProducts />} />
          <Route path='/Dashboard' element={<Dashboard />} />
          <Route path='/Report' element={<Report />} />
          <Route path="/products" element={<Products />} />
          <Route path='/' element={<AdminPage />} />
          <Route path="/addBlog" element={<AddBlog />} />
          <Route path="/addBlog" element={<AddBlog />} />
          <Route path="/manageBlogs" element={<ManageBlogs />} />
          <Route path="/Orders" element={<Orders />} />
          <Route path="/admin/productDetails/:productId" element={<ProductDetails />} />
          <Route path="/productDetails" element={<ProductDetails />} />

        </Routes>
      </BrowserRouter>
      <ToastContainer position="bottom-right" autoClose={2000} />
    </>
  );
}

export default App;