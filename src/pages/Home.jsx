import hero from "../assets/images/hero.jpg";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <motion.div
      className="hero"
      style={{ backgroundImage: `url(${hero})` }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <h1>
        Explore homes <br /> that fit your dreams
      </h1>
    </motion.div>
  );
}
