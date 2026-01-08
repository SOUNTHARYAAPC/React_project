import p1 from "../assets/images/p1.jpg";
import p2 from "../assets/images/p2.jpg";
import p3 from "../assets/images/p3.jpg";
import p4 from "../assets/images/p4.jpg";
import p5 from "../assets/images/p5.jpg";
import p6 from "../assets/images/p6.jpg";
import p7 from "../assets/images/p7.jpg";
import p8 from "../assets/images/p8.jpg";
import p9 from "../assets/images/p9.jpg";
import p10 from "../assets/images/p10.jpg";
import p11 from "../assets/images/p11.jpg";
import p12 from "../assets/images/p12.jpg";

export default function Projects() {
  return (
    <section className="projects">
      <div className="projects-title">
        <h2>Projects <span>Completed</span></h2>
        <p>Crafting Spaces, Building Legacies</p>
      </div>

      <div className="projects-grid">
        <div className="project-card"><img src={p1} /><p>$2,50,000 | California</p></div>
        <div className="project-card"><img src={p2} /><p>$2,50,000 | San Francisco</p></div>
        <div className="project-card"><img src={p3} /><p>$2,50,000 | Chicago</p></div>
        <div className="project-card"><img src={p4} /><p>$2,50,000 | Los Angeles</p></div>
        <div className="project-card"><img src={p5} /><p>$3,10,000 | New York</p></div>
        <div className="project-card"><img src={p6} /><p>$2,80,000 | Seattle</p></div>
        <div className="project-card"><img src={p7} /><p>$2,40,000 | Texas</p></div>
        <div className="project-card"><img src={p8} /><p>$2,90,000 | Florida</p></div>
        <div className="project-card"><img src={p9} /><p>$3,20,000 | Boston</p></div>
        <div className="project-card"><img src={p10} /><p>$2,70,000 | Denver</p></div>
        <div className="project-card"><img src={p11} /><p>$3,50,000 | Washington</p></div>
        <div className="project-card"><img src={p12} /><p>$2,60,000 | Atlanta</p></div>
      </div>
    </section>
  );
}
