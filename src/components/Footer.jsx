import {Link} from 'react-router-dom'
import styles from "./Footer.module.css";

const Footer = ( )=>{

        return(
            <div className={styles.footer}>
                 <p>&copy; 2026 HanaBeny. All rights reserved.</p>
                <ul className={styles.footerMenu}>
                    <li><Link to="/home">Home</Link></li>
                    <li><Link to="/contacts">Contacts</Link></li>
                    <li><Link to="/faq">FAQ</Link></li>
                    <li><Link to="/about">About Us</Link></li>
                </ul>
            </div>
        )
}
export default Footer;