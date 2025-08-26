import React, { Component } from "react";
import "./Ex01.css";

type State = {
  subjects: string[];
};

export default class Ex01 extends Component<{}, State> {
  constructor(props: {}) {
    super(props);
    this.state = {
      subjects: ["Toán", "Văn", "Anh", "Hóa", "Sinh"],
    };
  }

  render() {
    return (
      <div className="subject-container">
        <h2 className="title"> Danh sách môn học</h2>
        <div className="subject-list">
          {this.state.subjects.map((subject, index) => (
            <div key={index} className="subject-item">
              {subject}
            </div>
          ))}
        </div>
      </div>
    );
  }
}
