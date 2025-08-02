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
      this.setState((prevState) => ({ time: prevState.time + 1 }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  toggleShow = () => {
    this.setState({ show: !this.state.show });
  };

  render() {
    const { show, person, time } = this.state;
    return (
      <div style={{ textAlign: "center", marginTop: "30px" }}>
        <button onClick={this.toggleShow}>
          {show ? "Hide Profile" : "Show Profile"}
        </button>

        {show && (
          <div style={{ marginTop: "20px" }}>
            <img
              src={person.imgSrc}
              alt={person.fullName}
              style={{ width: "150px", borderRadius: "10px" }}
            />
            <h2>{person.fullName}</h2>
            <p>{person.bio}</p>
            <h4>{person.profession}</h4>
          </div>
        )}

        <p> Time since mount: {time} seconds</p>
      </div>
    );
  }
}

export default App;
