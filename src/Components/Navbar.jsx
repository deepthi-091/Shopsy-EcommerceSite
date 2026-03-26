import {NavLink} from "react-router-dom";
import styles from "../Styles/Navbar.module.css";


export default function Navbar(){
    return(
        <nav className={styles.navcontainer}>
            <NavLink to="/" className={({isActive})=> (isActive ? styles.active : "")}>Home</NavLink>
            <NavLink to="/products" className={({isActive})=> (isActive ? styles.active : "")}>Products</NavLink>
            
        </nav>
    )
}