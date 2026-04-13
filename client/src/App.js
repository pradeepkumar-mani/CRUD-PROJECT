import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import Login from "./Components/Login";
import Register from "./Components/Register";
import AddCart from "./Components/AddCart";
import Home from "./Components/Home";  
import About from "./Components/About";
import Users from "./Components/Users";
import Header from "./Components/navigation";
import Checkout from "./Components/Checkout";

function App() {
  return (
    <Router>
        <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/addcart" element={<AddCart />} />
        <Route path="/users" element={<Users />} />
        <Route path="/checkout" element={<Checkout />} />
      </Routes>
    </Router>
  );
}

export default App;
