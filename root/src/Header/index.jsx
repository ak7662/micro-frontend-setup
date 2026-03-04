import { Link } from "react-router-dom";
import { useState } from "react";

export default function Header() {
    const [activeLink, setActiveLink] = useState("/");

    return (
        <header style={styles.header}>
            <div style={styles.logo}>
                <h2 style={styles.title}>MyStore</h2>
            </div>
            <nav style={styles.nav}>
                {[
                    { to: "/", label: "Dashboard" },
                    { to: "/products", label: "Products" },
                    { to: "/about", label: "About" },
                    { to: "/contact", label: "Contact" },
                ].map((item) => (
                    <Link
                        key={item.to}
                        to={item.to}
                        style={{
                            ...styles.link,
                            ...(activeLink === item.to ? styles.linkActive : styles.linkHover),
                        }}
                        onClick={() => setActiveLink(item.to)}
                        onMouseEnter={(e) => {
                            if (activeLink !== item.to) {
                                e.target.style.color = "#4CAF50";
                            }
                        }}
                        onMouseLeave={(e) => {
                            if (activeLink !== item.to) {
                                e.target.style.color = "#fff";
                            }
                        }}
                    >
                        {item.label}
                    </Link>
                ))}
            </nav>
        </header>
    );
}

const styles = {
    header: {
        padding: "20px 30px",
        background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)",
        color: "#fff",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
    },
    logo: {
        display: "flex",
        alignItems: "center",
    },
    title: {
        margin: 0,
        fontSize: "28px",
        fontWeight: "700",
        letterSpacing: "1px",
        background: "linear-gradient(135deg, #4CAF50, #81C784)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
    },
    nav: {
        display: "flex",
        gap: "30px",
        alignItems: "center",
    },
    link: {
        textDecoration: "none",
        color: "#fff",
        fontSize: "16px",
        fontWeight: "500",
        transition: "all 0.3s ease",
        cursor: "pointer",
        padding: "8px 12px",
        borderRadius: "4px",
    },
    linkActive: {
        color: "#4CAF50",
        borderBottom: "2px solid #4CAF50",
    },
    linkHover: {
        color: "#fff",
    },
};