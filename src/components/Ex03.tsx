import React, { Component } from "react";
import "./Ex03.css";

type State = {
  message: string;
};

export default class App extends Component<{}, State> {
  constructor(props: {}) {
    super(props);
    this.state = {
      message: "Chọn một button",
    };
  }

  handleClick = (msg: string) => {
    this.setState({ message: msg });
  };

  render() {
    return (
      <div style={{ padding: 20 }}>
        <h3>{this.state.message}</h3>
        <div className="btn-container">
          <button className="btn btn-primary" onClick={() => this.handleClick("Primary Clicked")}>Primary</button>
          <button className="btn btn-secondary" onClick={() => this.handleClick("Secondary Clicked")}>Secondary</button>
          <button className="btn btn-success" onClick={() => this.handleClick("Success Clicked")}>Success</button>
          <button className="btn btn-warning" onClick={() => this.handleClick("Warning Clicked")}>Warning</button>
          <button className="btn btn-danger" onClick={() => this.handleClick("Danger Clicked")}>Danger</button>
          <button className="btn btn-info" onClick={() => this.handleClick("Info Clicked")}>Info</button>
          <button className="btn btn-light" onClick={() => this.handleClick("Light Clicked")}>Light</button>
          <button className="btn btn-dark" onClick={() => this.handleClick("Dark Clicked")}>Dark</button>
          <button className="btn btn-link" onClick={() => this.handleClick("Link Clicked")}>Link</button>
        </div>
      </div>
    );
  }
}
