// ##### IMPORTS #####
// LIB
import { NavLink } from "react-router-dom";


// ##### LIST OF LINKS #####
const linkList = {
    LEFT: [
        {icon: "⌂", name: "Home", path: "/"},                   // Homepage
        {icon: "≡", name: "Species", path: "/species"},         // Species list by family
        {icon: "👁", name: "Identify", path: "/identify"},      // Interactive identification
    ],
    RIGHT: [
        {icon: "🛈", name: "How To Use", path: "/howtouse"},    // How to use this website
    ],
}


// ##### BUTTON STRUCTURE #####
const NavButton = (page) => {
    return (
        <NavLink
            key={page.name}
            to={page.path}
            end
            className={({ isActive }) => isActive ? "nav-btn nav-active" : "nav-btn"}
        >
            <h2><span className="nav-icon">{page.icon}</span> {page.name}</h2>
        </NavLink>
    );
}


// ##### RENDERING #####
export default function Navbar() {
    return (
        <nav className="app-nav" id="nav-container">

            {/* ### LEFT ### */}
            <div id="nav-left">{linkList.LEFT.map((page) => { return NavButton(page); })}</div>
            
            {/* ### RIGHT ### */}
            <div id="nav-right">{linkList.RIGHT.map((page) => { return NavButton(page); })}</div>
        </nav>
    );
}
