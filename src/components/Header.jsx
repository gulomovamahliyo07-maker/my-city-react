import { Link } from "react-router-dom";

export function Header() {
    return (
        <header style={{ backgroundColor: "#967FF0", color: "white", padding: "15px" }}>
            <h1 style={{color:"white"}}>Mening shahrim</h1>

            <nav style={{ marginTop: "10px" }}>
                <Link to="/" style={{ color: "white", marginRight: "15px" }}>
                    Home
                </Link>

                <Link to="/about" style={{ color: "white" }}>
                    About
                </Link>
            </nav>
        </header>
    );
}
