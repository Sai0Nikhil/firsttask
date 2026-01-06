import React, { Component } from 'react';
import './App.css';

class App extends Component {
  constructor() {
    super();
    this.state = {
      data: {
        Name: "V.Sai Nikhil",
        Role: "Student-Researcher",
        Bio: "Shaping the Future with Data | AI Enthusiast | Fresher @ IIT Madras | Fresher @ KL University | Techno-Optimist",
        Status: [
          { label: "posts", value: "7" },
          { label: "Connections", value: "612" },
          { label: "followers", value: "325" }
        ]
      }
    };
  }

  render() {
    const { data } = this.state;
    const BASEURL = import.meta.env.BASE_URL;

    return (
      <div className='app'>
        <div className='profile'>
          <img src={BASEURL + "profile.png"} alt='Profile' />
          <div className='info'>
            <legend className='Name'> {data.Name} </legend>
            <legend className='Role'> {data.Role} </legend>
            <legend className='Bio'> {data.Bio} </legend>
            <button className='Follow'>Follow</button>
            <button className='Message'>Message</button>
          </div>
        </div>

        <div className='status'>
          {data.Status.map((d) => (
            <div className='info'>
              <legend>{d.value}</legend>
              <legend>{d.label}</legend>
            </div>
          ))}
        </div>
      </div>
    );
  }
}

export default App;