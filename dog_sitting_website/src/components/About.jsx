import React from "react";
import "../styles/About.css"

/* Original way of writing jsx program. function About() {
Here the new way of writing program is used. */
const About = () => {
  const one = (
    <p>
      We are a couple who is really passionate about animals of all forms and sizes from our childhood. 
      
    </p>
  );
  const two = (
    <p>We are engineers who like to dog sit whenever possible. Malavika is a system engineer who works with KBC and Jishnu is an Application engineer who works with Siemens.</p> 
  );
    return (
    <div id="about">
      <div className="section-header ">
          <span className="section-title">/ about me</span>
        </div>
      <div className="about-content">
        <div className="about-description">
          {one} 
          {two}
        </div>
        <div className="about-image">
          <img alt="us_onam" src={"/assets/us_onam.jpg"}></img>
        </div>
      </div>
    </div>
  );
}
export default About;
    