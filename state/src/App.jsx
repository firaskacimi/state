import React, { Component } from "react";

class App extends Component {
  constructor() {
    super();
    this.state = {
      show: false,
      time: 0,
      person: {
        fullName: "Ada Lovelace",
        bio: "Mathematician and first computer programmer.",
        profession: "Mathematician",
      },
    };
  }

  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState((prevState) => ({
        time: prevState.time + 1,
      }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  toggleShow = () => {
    this.setState((prevState) => ({
      show: !prevState.show,
    }));
  };

  render() {
    const { show, person, time } = this.state;

    return (
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <button onClick={this.toggleShow}>
          {show ? "Hide Profile" : "Show Profile"}
        </button>

        {show && (
          <div style={{ marginTop: "30px" }}>
           
            <h2>{person.fullName}</h2>
            <p>{person.bio}</p>
            <h4>{person.profession}</h4>
          </div>
        )}

        <p style={{ marginTop: "20px" }}> Time since mount: {time} seconds</p>
      </div>
    );
  }
}

export default App;
