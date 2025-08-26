import React, { Component } from "react";
import "./Ex05.css";

type State = {
  name: string;
  email: string;
  age: string;
  submitted: boolean;
  error: string;
};

type FormField = "name" | "email" | "age";

export default class Ex03 extends Component<{}, State> {
  state: State = {
    name: "",
    email: "",
    age: "",
    submitted: false,
    error: "",
  };

  handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const field = e.target.name as FormField;
    this.setState({ [field]: e.target.value } as Pick<State, FormField>);
  };

  handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const { name, email, age } = this.state;

    if (!email.includes("@")) {
      this.setState({ error: " Email không hợp lệ", submitted: false });
      return;
    }

    if (Number(age) < 0) {
      this.setState({ error: " Tuổi không được âm", submitted: false });
      return;
    }

    this.setState({ error: "", submitted: true });
  };

  render() {
    const { name, email, age, submitted, error } = this.state;

    return (
      <div>
        <h2>Form thông tin</h2>
        <form onSubmit={this.handleSubmit}>
          <div>
            <label>Tên: </label>
            <input
              type="text"
              name="name"
              value={name}
              onChange={this.handleChange}
            />
          </div>
          <div>
            <label>Email: </label>
            <input
              type="text"
              name="email"
              value={email}
              onChange={this.handleChange}
            />
          </div>
          <div>
            <label>Tuổi: </label>
            <input
              type="number"
              name="age"
              value={age}
              onChange={this.handleChange}
            />
          </div>
          <button type="submit">Gửi</button>
        </form>

        {error && <p style={{ color: "red" }}>{error}</p>}

        {submitted && (
          <div>
            <h3>Thông tin đã nhập:</h3>
            <p> Tên: {name}</p>
            <p> Email: {email}</p>
            <p> Tuổi: {age}</p>
          </div>
        )}
      </div>
    );
  }
}
