import React from "react";
import profilePic from "../components/profile.jpeg"; // add your image in src/assets/

function Profile() {
  return (
    <section className="profile">
      <img src={profilePic} alt="Profile" className="profile-pic" />
      <h1>Hello, I'm Avanti Pawar👋</h1>
      <p>
  Welcome to my portfolio! 👋  
  I'm <strong>Avanti Pawar</strong>, a BCA student passionate about coding, problem-solving, 
  and building creative web applications. My journey into the world of technology started 
  with curiosity, and over time I’ve developed skills across different programming 
  languages and frameworks.  

  I enjoy turning ideas into reality through clean and efficient code. From designing 
  responsive websites to developing full-stack applications, I love exploring new tools 
  and continuously improving my skills.  

  This website showcases my projects, blogs about my learning journey, and the skills I 
  have gained so far. 🚀 Let’s connect and build something amazing together!
</p>

      <h3>Skills:</h3>
      <ul>
        <li>HTML, CSS, JavaScript</li>
        <li>React.js</li>
        <li>PHP & MySQL</li>
        <li>Java & Python</li>
      </ul>
    </section>
  );
}

export default Profile;
