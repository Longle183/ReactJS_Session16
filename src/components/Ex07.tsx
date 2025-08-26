import React, { Component } from "react";
import "./Ex07.css";

type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
};

type CartItem = {
  product: Product;
  quantity: number;
};

type State = {
  products: Product[];
  cart: CartItem[];
};

export default class Ex07 extends Component<{}, State> {
  state: State = {
    products: [
      { id: 1, name: "Điện thoại Samsung Galaxy", price: 22000000, image: "https://via.placeholder.com/150" },
      { id: 2, name: "Điện thoại Iphone14 Promax", price: 25000000, image: "https://via.placeholder.com/150" },
      { id: 3, name: "Điện thoại Iphone11 Promax", price: 21500000, image: "https://via.placeholder.com/150" },
      { id: 4, name: "Điện thoại Samsung Galaxy", price: 22000000, image: "https://via.placeholder.com/150" },
      { id: 5, name: "Điện thoại Oppo A9", price: 12000000, image: "https://via.placeholder.com/150" },
      { id: 6, name: "Điện thoại Oppo Y5", price: 13500000, image: "https://via.placeholder.com/150" },
    ],
    cart: [],
  };

  addToCart = (product: Product) => {
    this.setState((prevState) => {
      const cart = [...prevState.cart];
      const index = cart.findIndex((item) => item.product.id === product.id);
      if (index >= 0) {
        cart[index].quantity += 1;
      } else {
        cart.push({ product, quantity: 1 });
      }
      return { cart };
    });
  };

  getTotalPrice = () => {
    return this.state.cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  };

  render() {
    return (
      <div className="container">
        <div className="navbar">
          <span>Trang chủ</span> | <span>Danh sách sản phẩm</span>
        </div>

        <div className="product-list">
          {this.state.products.map((p) => (
            <div key={p.id} className="product-card">
              <img src={p.image} alt={p.name} />
              <h4>{p.name}</h4>
              <p>{p.price.toLocaleString()}đ</p>
              <button onClick={() => this.addToCart(p)}>Thêm vào giỏ hàng</button>
            </div>
          ))}
        </div>

        <div className="cart">
          <h3>Cart</h3>
          {this.state.cart.length === 0 ? (
            <p>Giỏ hàng trống</p>
          ) : (
            <div>
              {this.state.cart.map((item) => (
                <div key={item.product.id} className="cart-item">
                  <img src={item.product.image} alt={item.product.name} />
                  <span>{item.product.name}</span>
                  <span>x{item.quantity}</span>
                  <span>{(item.product.price * item.quantity).toLocaleString()}đ</span>
                </div>
              ))}
              <div className="cart-total">
                Tổng tiền: {this.getTotalPrice().toLocaleString()}đ
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }
}
