import {Link} from "react-router-dom";
import styles from "./Navbar.module.css";

const Navbar = ()=>{
    return (   
    <nav className={styles.navbar}>
    <h2 className={styles.logo}>HanaBeny</h2>
        <ul className={styles.menu}>
            <li><Link to="/home">Home</Link></li>
            <li><Link to="/contacts">Contacts</Link></li>
            <li><Link to="/faq">FAQ</Link></li>
            <li><Link to="/about">About Us</Link></li>
        </ul>
    </nav>
    )
}
export default Navbar;