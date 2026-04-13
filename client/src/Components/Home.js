import React from "react";
import { Container, Row, Col, Button, Card, Badge } from "react-bootstrap";
import "./home.css";
import {
  FaUser,
  FaShoppingCart,
  FaHeart,
  FaMinus,
  FaPlus,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Calendar, Folder } from "react-bootstrap-icons";
import { FaTruck, FaLock, FaShieldAlt, FaTags, FaGift } from "react-icons/fa";
import {
  FaFacebookF,
  FaTwitter,
  FaYoutube,
  FaInstagram,
  FaAmazon,
} from "react-icons/fa";

import img1 from "./images/img1.png";
import b1 from "./images/b1.jpg";
import b2 from "./images/b2.jpg";
import b3 from "./images/b3.jpg";
import b4 from "./images/b4.jpg";
import b5 from "./images/b5.jpg";
import b6 from "./images/b6.jpg";
import b7 from "./images/b7.jpg";
import b8 from "./images/b8.jpg";

import p1 from "./images/p1.png";
import p2 from "./images/p2.png";
import p3 from "./images/p3.png";
import p4 from "./images/p4.png";
import p5 from "./images/p5.png";
import p6 from "./images/p6.png";
import p7 from "./images/p7.png";
import p8 from "./images/p8.png";

import d1 from "./images/d1.jpg";
import d2 from "./images/d2.jpg";
import d3 from "./images/d3.jpg";

function Home() {
  const [qty, setQty] = useState({});
  const navigate = useNavigate();

  const increase = (id) => {
    setQty({ ...qty, [id]: (qty[id] || 1) + 1 });
  };

  const decrease = (id) => {
    if ((qty[id] || 1) > 1) {
      setQty({ ...qty, [id]: (qty[id] || 1) - 1 });
    }
  };

  const categories = [
    { img: b1, title: "Fruits & Veges" },
    { img: b2, title: "Breads & Sweets" },
    { img: b3, title: "Fruits & Veges" },
    { img: b4, title: "Beverages" },
    { img: b5, title: "Meat Products" },
    { img: b6, title: "Breads" },
    { img: b7, title: "Fruits & Veges" },
    { img: b8, title: "Breads & Sweets" },
  ];
  const products = [
    { id: 1, name: "Whole Wheat Sandwich Bread", price: 18, old: 24, img: p1 },
    { id: 2, name: "Whole Grain Oatmeal", price: 50, old: 54, img: p2 },
    { id: 3, name: "Sharp Cheddar Cheese Block", price: 12, old: 14, img: p3 },
    { id: 4, name: "Organic Baby Spinach", price: 18, old: 24, img: p4 },
    { id: 5, name: "fresh salaman", price: 50, old: 65, img: p5 },
    { id: 6, name: "fresh salaman", price: 50, old: 65, img: p6 },
    { id: 7, name: "fresh salaman", price: 50, old: 65, img: p7 },
    { id: 8, name: "fresh salaman", price: 50, old: 65, img: p8 },
  ];

  const blogData = [
    {
      id: 1,
      img: d1,
      date: "22 AUG 2021",
      category: "TIPS & TRICKS",
      title: "Top 10 casual look ideas to dress up your kids",
      desc: "Lorem ipsum dolor sit amet, consectetur adipi elit. Aliquet eleifend viverra enim tincidunt donec quam.",
    },
    {
      id: 2,
      img: d2,
      date: "25 AUG 2021",
      category: "TRENDING",
      title: "Latest trends of wearing street wears supremely",
      desc: "Lorem ipsum dolor sit amet, consectetur adipi elit. Aliquet eleifend viverra enim tincidunt donec quam.",
    },
    {
      id: 3,
      img: d3,
      date: "28 AUG 2021",
      category: "INSPIRATION",
      title: "10 Different Types of comfortable clothes ideas for women",
      desc: "Lorem ipsum dolor sit amet, consectetur adipi elit. Aliquet eleifend viverra enim tincidunt donec quam.",
    },
  ];

  const tags = [
    "Blue diamon almonds",
    "Angie’s Boomchickapop Corn",
    "Salty kettle Corn",
    "Chobani Greek Yogurt",
    "Sweet Vanilla Yogurt",
    "Foster Farms Takeout Crispy wings",
    "Warrior Blend Organic",
    "Chao Cheese Creamy",
    "Chicken meatballs",
  ];

  const features = [
    {
      icon: <FaTruck />,
      title: "Free delivery",
      desc: "Lorem ipsum dolor sit amet, consectetur adipi elit.",
    },
    {
      icon: <FaLock />,
      title: "100% secure payment",
      desc: "Lorem ipsum dolor sit amet, consectetur adipi elit.",
    },
    {
      icon: <FaShieldAlt />,
      title: "Quality guarantee",
      desc: "Lorem ipsum dolor sit amet, consectetur adipi elit.",
    },
    {
      icon: <FaTags />,
      title: "Guaranteed savings",
      desc: "Lorem ipsum dolor sit amet, consectetur adipi elit.",
    },
    {
      icon: <FaGift />,
      title: "Daily offers",
      desc: "Lorem ipsum dolor sit amet, consectetur adipi elit.",
    },
  ];

  return (
    <>
      {/* HERO SECTION */}

      <div className="hero-section" style={{ backgroundImage: `url(${img1})` }}>
        <Container>
          <Row className="align-items-center hero-row">
            <Col lg={6} md={12} className="hero-text">
              <h1>
                <span className="green">Organic</span> Foods at <br />
                your <b>Doorsteps</b>
              </h1>

              <p>Dignissim massa diam elementum.</p>

              <div className="hero-buttons">
                <Button className="btn1">START SHOPPING</Button>
                <Button className="btn2">JOIN NOW</Button>
              </div>

              <div className="hero-stats">
                <div>
                  <h3>14k+</h3>
                  <p>PRODUCT VARIETIES</p>
                </div>

                <div>
                  <h3>50k+</h3>
                  <p>HAPPY CUSTOMERS</p>
                </div>

                <div>
                  <h3>10+</h3>
                  <p>STORE LOCATIONS</p>
                </div>
              </div>
            </Col>
          </Row>
        </Container>

        {/* FEATURES */}
        <Container fluid className="features-section">
          <Row>
            <Col md={4} className="feature green-box">
              <h4>Fresh from farm</h4>
              <p>Lorem ipsum dolor sit amet, consectetur</p>
            </Col>

            <Col md={4} className="feature dark-box">
              <h4>100% Organic</h4>
              <p>Lorem ipsum dolor sit amet, consectetur</p>
            </Col>

            <Col md={4} className="feature orange-box">
              <h4>Free delivery</h4>
              <p>Lorem ipsum dolor sit amet, consectetur</p>
            </Col>
          </Row>
        </Container>
      </div>

      {/* CATEGORY SECTION */}

      <section className="category-section">
        <Container>
          <Row className="mb-4">
            <Col>
              <h2>Category</h2>
            </Col>

            <Col className="text-end">
              <Button className="view-btn">View All</Button>
            </Col>
          </Row>

          <Row className="text-center">
            <Col md={3}>
              <img src={b1} className="b-img" alt="" />
              <p>Fruits & Veges</p>
            </Col>

            <Col md={3}>
              <img src={b2} className="b-img" alt="" />
              <p>Breads & Sweets</p>
            </Col>

            <Col md={3}>
              <img src={b3} className="b-img" alt="" />
              <p>Beverages</p>
            </Col>

            <Col md={3}>
              <img src={b4} className="b-img" alt="" />
              <p>Meat Products</p>
            </Col>
            <Col md={3}>
              <img src={b5} className="b-img" alt="" />
              <p>Meat Products</p>
            </Col>
            <Col md={3}>
              <img src={b6} className="b-img" alt="" />
              <p>Meat Products</p>
            </Col>
            <Col md={3}>
              <img src={b7} className="b-img" alt="" />
              <p>Egg</p>
            </Col>
            <Col md={3}>
              <img src={b8} className="b-img" alt="" />
              <p>Puff's</p>
            </Col>
          </Row>
        </Container>
      </section>
      {/* PRODUCT SECTION */}
      <section className="product-section">
        <Container>
          <div className="section-header">
            <h2>Best selling products</h2>
            <Button className="view-btn">View All</Button>
          </div>

          <Row className="g-4">
            {products.map((item) => (
              <Col lg={3} md={4} sm={6} key={item.id}>
                <Card className="product-card">
                  <div className="product-img">
                    <img src={item.img} alt="" />

                    <div className="product-hover">
                      <button className="wishlist">
                        <FaHeart />
                      </button>

                      <div className="qty-box">
                        <button onClick={() => decrease(item.id)}>
                          <FaMinus />
                        </button>

                        <span>{qty[item.id] || 1}</span>

                        <button onClick={() => increase(item.id)}>
                          <FaPlus />
                        </button>
                      </div>

 <Button
  className="cart-btn"
  onClick={() => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existingProduct = cart.find((p) => p.id === item.id);

    if (existingProduct) {
      existingProduct.quantity += qty[item.id] || 1;
    } else {
      cart.push({
        ...item,
        quantity: qty[item.id] || 1,
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    navigate("/addcart");
  }}
>
  <FaShoppingCart /> Add
</Button>
                    </div>
                  </div>

                  <Card.Body>
                    <Card.Title>{item.name}</Card.Title>

                    <div className="rating">⭐⭐⭐⭐⭐ (222)</div>

                    <div className="price">
                      <span className="old">${item.old}</span>
                      <span className="new">${item.price}</span>
                      <span className="off">10% OFF</span>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
      {/* offer cards */}
      <section className="offer-section">
        <Container className="banner-section">
          <Row>
            {/* LEFT BIG BANNER */}
            <Col lg={8}>
              <div className="banner banner-lg">
                <div className="banner-content">
                  <h2>Items on SALE</h2>
                  <p>Discounts up to 30%</p>
                  <button className="shop-btn">SHOP NOW</button>
                </div>
              </div>
            </Col>

            {/* RIGHT SIDE */}
            <Col lg={4}>
              <Row>
                <Col lg={12} className="mb-3">
                  <div className="banner banner-sm banner1">
                    <div className="banner-content">
                      <h4>Combo offers</h4>
                      <p>Discounts up to 50%</p>
                      <button className="shop-btn">SHOP NOW</button>
                    </div>
                  </div>
                </Col>

                <Col lg={12}>
                  <div className="banner banner-sm banner2">
                    <div className="banner-content">
                      <h4>Discount Coupons</h4>
                      <p>Discounts up to 40%</p>
                      <button className="shop-btn">SHOP NOW</button>
                    </div>
                  </div>
                </Col>
              </Row>
            </Col>
          </Row>
        </Container>
      </section>

      {/* just arrived */}

      <section className="product-section">
        <Container>
          <div className="section-header">
            <h2>Just Arrived</h2>
            <Button className="view-btn">View All</Button>
          </div>

          <Row className="g-4">
            {products.map((item) => (
              <Col lg={3} md={4} sm={6} key={item.id}>
                <Card className="product-card">
                  <div className="product-img">
                    <img src={item.img} alt="" />

                    <div className="product-hover">
                      <button className="wishlist">
                        <FaHeart />
                      </button>

                      <div className="qty-box">
                        <button onClick={() => decrease(item.id)}>
                          <FaMinus />
                        </button>

                        <span>{qty[item.id] || 1}</span>

                        <button onClick={() => increase(item.id)}>
                          <FaPlus />
                        </button>
                      </div>

                     <Button
  className="cart-btn"
  onClick={() => {
    console.log("working");
    navigate("/addcart", {
      state: {
        product: item,
        quantity: qty[item.id] || 1,
      },
    });
  }}
>
  Add
</Button>
                    </div>
                  </div>

                  <Card.Body>
                    <Card.Title>{item.name}</Card.Title>

                    <div className="rating">⭐⭐⭐⭐⭐ (222)</div>

                    <div className="price">
                      <span className="old">${item.old}</span>
                      <span className="new">${item.price}</span>
                      <span className="off">10% OFF</span>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
      {/* BLOG SECTION */}
      <section className="blog-section py-5">
        <Container>
          {/* HEADER */}
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 className="fw-bold">Our Recent Blog</h2>
            <Button variant="success">View All</Button>
          </div>

          {/* BLOG CARDS */}
          <Row>
            {blogData.map((blog) => (
              <Col lg={4} md={6} sm={12} key={blog.id} className="mb-4">
                <Card className="blog-card h-100 shadow-sm border-0">
                  <Card.Img variant="top" src={blog.img} />

                  <Card.Body>
                    <div className="text-muted small mb-2 d-flex align-items-center gap-3">
                      <span>
                        <Calendar size={14} /> {blog.date}
                      </span>
                      <span>
                        <Folder size={14} /> {blog.category}
                      </span>
                    </div>

                    <Card.Title className="fw-bold">{blog.title}</Card.Title>

                    <Card.Text className="text-muted">{blog.desc}</Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* FEATURES SECTION */}
      <section className="explore-section py-5">
        <Container>
          {/* TITLE */}
          <h2 className="fw-bold mb-4">People are also looking for</h2>

          {/* TAGS */}
          <div className="mb-5 d-flex flex-wrap gap-2">
            {tags.map((tag, index) => (
              <Badge key={index} className="tag-badge px-3 py-2">
                {tag}
              </Badge>
            ))}
          </div>

          {/* FEATURES */}
          <Row>
            {features.map((item, index) => (
              <Col lg={2} md={4} sm={6} key={index} className="mb-4">
                <Card className="feature-card h-100 text-start">
                  <Card.Body>
                    <div className="icon mb-3">{item.icon}</div>
                    <Card.Title className="fw-bold">{item.title}</Card.Title>
                    <Card.Text className="text-muted">{item.desc}</Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
      {/* FOOTER */}
      <footer className="footer-section pt-5">
        <Container>
          <Row className="gy-4">
            {/* LEFT LOGO */}
            <Col lg={4} md={12}>
              <h2 className="logo">
                <span className="leaf">🌿</span> Organic
              </h2>

              {/* SOCIAL ICONS */}
              <div className="social-icons mt-4">
                <span>
                  <FaFacebookF />
                </span>
                <span>
                  <FaTwitter />
                </span>
                <span>
                  <FaYoutube />
                </span>
                <span>
                  <FaInstagram />
                </span>
                <span>
                  <FaAmazon />
                </span>
              </div>
            </Col>

            {/* ORGANIC LINKS */}
            <Col lg={2} md={4}>
              <h5 className="footer-title">Organic</h5>
              <ul className="footer-list">
                <li>About us</li>
                <li>Conditions</li>
                <li>Our Journals</li>
                <li>Careers</li>
                <li>Affiliate Programme</li>
                <li>Ultras Press</li>
              </ul>
            </Col>

            {/* QUICK LINKS */}
            <Col lg={3} md={4}>
              <h5 className="footer-title">Quick Links</h5>
              <ul className="footer-list">
                <li>Offers</li>
                <li>Discount Coupons</li>
                <li>Stores</li>
                <li>Track Order</li>
                <li>Shop</li>
                <li>Info</li>
              </ul>
            </Col>

            {/* CUSTOMER SERVICE */}
            <Col lg={3} md={4}>
              <h5 className="footer-title">Customer Service</h5>
              <ul className="footer-list">
                <li>FAQ</li>
                <li>Contact</li>
                <li>Privacy Policy</li>
                <li>Returns & Refunds</li>
                <li>Cookie Guidelines</li>
                <li>Delivery Information</li>
              </ul>
            </Col>
          </Row>

          {/* COPYRIGHT */}
          <div className="footer-bottom mt-4 pt-3 d-flex justify-content-between">
            <p>© 2026 Organic. All rights reserved.</p>
            <p>pradeep</p>
          </div>
        </Container>
      </footer>
    </>
  );
}

export default Home;
