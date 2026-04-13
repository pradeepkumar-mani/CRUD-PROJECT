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

import d1 from "./images/d1.jpg";
import d2 from "./images/d2.jpg";
import d3 from "./images/d3.jpg";
function About() {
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

export default About;