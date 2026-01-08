import aboutImg from "../assets/images/about.jpg";
import { motion } from "framer-motion";

export default function About() {
  return (
    <motion.section
      className="about"
      initial={{ x: -40 }}
      animate={{ x: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="about-img">
        <img src={aboutImg} alt="About our brand" />
      </div>

      <div className="about-content">
        <h1>About Our Brand</h1>
        <p className="subtitle">
          We build homes that define comfort and trust
        </p>

        <div className="stats">
          <div>
            <h3>10+</h3>
            <span>Years Experience</span>
          </div>
          <div>
            <h3>12+</h3>
            <span>Completed Projects</span>
          </div>
          <div>
            <h3>25+</h3>
            <span>Ongoing Works</span>
          </div>
        </div>

        <p className="desc">
                                 
            We are dedicated to  at quia voluptas hic rerum doloribus 
            delivering premium quality residential and commercial spaces with modern
            design and long-lasting value. Our focus is on customer satisfaction, 
            innovation, and timelyproject delivery. Every project we build reflects
            our passion for excellence and commitment to quality living.
        </p>
      </div>
    </motion.section>
  );
}
