import { Link } from "react-router-dom";
import styles from "./Hero.module.css";

const Hero = () => {
  return (
  <div className={styles.hero}>
      <h1>Welcome to HanaBeny Hotel</h1>
      <p>
        Experience luxury and comfort like never before. Book your stay with us today!
      </p>
      <Link to="/our-services" style={{ color: "white" }}>
        Our Services
      </Link>
    </div>
  );
};

export default Hero;
