import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { FaPlus, FaMinus, FaTrash } from "react-icons/fa";

function AddCart() {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(savedCart);
  }, []);

  const updateQuantity = (id, type) => {
    const updatedCart = cart.map((item) => {
      if (item.id === id) {
        let newQty =
          type === "increase"
            ? item.quantity + 1
            : item.quantity > 1
            ? item.quantity - 1
            : 1;

        return { ...item, quantity: newQty };
      }
      return item;
    });

    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const removeItem = (id) => {
    const updatedCart = cart.filter((item) => item.id !== id);
    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <Container className="mt-5">
      <h2 className="mb-4">🛒 My Cart</h2>

      {cart.length === 0 ? (
        <h4>No Product Added</h4>
      ) : (
        cart.map((product) => (
          <Card key={product.id} className="p-4 shadow border-0 mb-3">
            <Row className="align-items-center">
              <Col md={3} className="text-center">
                <img
                  src={product.img}
                  alt={product.name}
                  className="img-fluid"
                  style={{ maxHeight: "150px" }}
                />
              </Col>

              <Col md={5}>
                <h3>{product.name}</h3>
                <p>Price: ₹{product.price}</p>

                <div className="d-flex align-items-center">
                  <Button
                    variant="outline-dark"
                    onClick={() =>
                      updateQuantity(product.id, "decrease")
                    }
                  >
                    <FaMinus />
                  </Button>

                  <span className="mx-3 fs-5">
                    {product.quantity}
                  </span>

                  <Button
                    variant="outline-dark"
                    onClick={() =>
                      updateQuantity(product.id, "increase")
                    }
                  >
                    <FaPlus />
                  </Button>
                </div>
              </Col>

              <Col md={4} className="text-center">
                <h5>
                  Total: ₹{product.price * product.quantity}
                </h5>

                <Button
                  variant="danger"
                  className="mt-2"
                  onClick={() => removeItem(product.id)}
                >
                  <FaTrash /> Remove
                </Button>
              </Col>
            </Row>
          </Card>
        ))
      )}

      <h3 className="mt-4">Grand Total: ₹{totalPrice}</h3>

      <button
  onClick={() => {
    localStorage.setItem("cart", JSON.stringify(cart));
    navigate("/checkout", { state: { cart } });
  }}
>
  Checkout
</button>
    </Container>
  );
}

export default AddCart;