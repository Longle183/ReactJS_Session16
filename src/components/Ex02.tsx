import React, { Component } from "react";
import "./LoginStatus.css";

type State = {
  isLoggedIn: boolean;
};

export default class Ex02 extends Component<{}, State> {
  constructor(props: {}) {
    super(props);
    this.state = {
      isLoggedIn: false,
    };
  }

  toggleLogin = () => {
    this.setState((prevState) => ({
      isLoggedIn: !prevState.isLoggedIn,
    }));
  };

  render() {
    return (
      <div className="login-container">
        {this.state.isLoggedIn ? (
          <div>
            <p className="success"> Xin chào, User!</p>
            <button onClick={this.toggleLogin} className="btn">
              Đăng xuất
            </button>
          </div>
        ) : (
          <div>
            <p className="warning"> Vui lòng đăng nhập để tiếp tục.</p>
            <button onClick={this.toggleLogin} className="btn">
              Đăng nhập
            </button>
          </div>
        )}
      </div>
    );
  }
}
