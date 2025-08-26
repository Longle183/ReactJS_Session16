import React, { Component } from "react";
import "./Ex06.css";

type State = {
  isDarkMode: boolean;
};

export default class ThemeSwitcher extends Component<{}, State> {
  state: State = {
    isDarkMode: false,
  };

  componentDidUpdate(_: {}, prevState: State) {
    if (prevState.isDarkMode !== this.state.isDarkMode) {
      document.body.className = this.state.isDarkMode ? "dark-theme" : "light-theme";
    }
  }

  componentDidMount() {
    document.body.className = this.state.isDarkMode ? "dark-theme" : "light-theme";
  }

  toggleTheme = () => {
    this.setState((prevState) => ({ isDarkMode: !prevState.isDarkMode }));
  };

  render() {
    const { isDarkMode } = this.state;

    return (
      <div className="theme-container">
        <h2>{isDarkMode ? "🌙 Chế độ Tối đang bật" : "🌞 Chế độ Sáng đang bật"}</h2>
        <button onClick={this.toggleTheme}>Chuyển theme</button>
      </div>
    );
  }
}
