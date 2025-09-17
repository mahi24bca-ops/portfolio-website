import React from "react";
import "./Blog.css"; // new CSS for blog

function Blog() {
  return (
    <section className="blog">
      {/* Banner */}
      <div className="blog-banner">
        <h1>My Learning Journey</h1>
      </div>

      {/* Content */}
      <div className="blog-content">
        <p>
          Hello! I'm <strong>Avanti Pawar</strong>, a passionate BCA student and aspiring software developer. 
          My journey into coding started with curiosity during my early academic years, and since then it 
          has grown into a deep interest in solving real-world problems through technology. 
        </p>

        <p>
          Over the course of my studies, I have explored a wide range of programming languages and tools — 
          from building interactive websites with <strong>HTML, CSS, and JavaScript</strong>, to developing 
          dynamic applications using <strong>React</strong>, and working with databases through 
          <strong> PHP & MySQL</strong>. I also have experience in <strong>Java</strong> and <strong>Python</strong>, 
          which has helped me strengthen my logical thinking and problem-solving skills. 
        </p>

        <p>
          Beyond academics, I enjoy experimenting with new frameworks, learning about 
          full-stack development, and creating projects that not only sharpen my skills 
          but also reflect my creativity and dedication. My long-term goal is to become a 
          full-stack developer and contribute to impactful projects that make a difference 
          in people's lives. 
        </p>

        <p>
          I strongly believe in continuous learning, teamwork, and the power of technology 
          to shape the future. This portfolio is a reflection of my journey so far, my projects, 
          and the skills I’ve developed along the way. I’m always excited to learn, build, and grow.
        </p>
      </div>
    </section>
  );
}

export default Blog;
