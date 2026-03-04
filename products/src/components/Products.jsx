
import { useEffect, useState } from "react";

const SkeletonCard = () => (
    <div style={styles.skeletonCard}>
        <div style={styles.skeletonImage}></div>
        <div style={styles.skeletonContent}>
            <div style={styles.skeletonTitle}></div>
            <div style={styles.skeletonText}></div>
            <div style={styles.skeletonFooter}>
                <div style={styles.skeletonPrice}></div>
                <div style={styles.skeletonRating}></div>
            </div>
        </div>
    </div>
);

export default function Products() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [hoveredId, setHoveredId] = useState(null);

    useEffect(() => {
        fetch("https://fakestoreapi.com/products")
            .then((res) => res.json())
            .then((data) => {
                setProducts(data);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    if (loading) {
        return (
            <div style={styles.container}>
                <div style={styles.header}>
                    <h1 style={styles.title}>Featured Products</h1>
                    <p style={styles.subtitle}>Discover our exclusive collection</p>
                </div>
                <div style={styles.grid}>
                    {[...Array(12)].map((_, index) => (
                        <SkeletonCard key={index} />
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h1 style={styles.title}>Featured Products</h1>
                <p style={styles.subtitle}>Discover our exclusive collection</p>
            </div>
            <div style={styles.grid}>
                {products.map((product) => (
                    <div
                        key={product.id}
                        style={{
                            ...styles.card,
                            ...(hoveredId === product.id && styles.cardHover),
                        }}
                        onMouseEnter={() => setHoveredId(product.id)}
                        onMouseLeave={() => setHoveredId(null)}
                    >
                        <div style={styles.imageContainer}>
                            <img
                                src={product.image}
                                alt={product.title}
                                style={styles.image}
                            />
                            {hoveredId === product.id && (
                                <div style={styles.overlay}>
                                    <button style={styles.addBtn}>Add to Cart</button>
                                </div>
                            )}
                        </div>
                        <div style={styles.cardContent}>
                            <h4 style={styles.productTitle}>{product.title}</h4>
                            <p style={styles.category}>{product.category}</p>
                            <div style={styles.footer}>
                                <span style={styles.price}>${product.price.toFixed(2)}</span>
                                <div style={styles.rating}>
                                    <span style={styles.stars}>★★★★☆</span>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

const styles = {
    container: {
        padding: "40px 20px",
        backgroundColor: "#f8f9fa",
        minHeight: "100vh",
    },
    header: {
        textAlign: "center",
        marginBottom: "50px",
    },
    title: {
        fontSize: "36px",
        fontWeight: "700",
        color: "#1a1a2e",
        margin: "0 0 10px 0",
        background: "linear-gradient(135deg, #1a1a2e 0%, #4CAF50 100%)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
    },
    subtitle: {
        fontSize: "16px",
        color: "#666",
        margin: "0",
    },
    grid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
        gap: "30px",
        maxWidth: "1400px",
        margin: "0 auto",
    },
    card: {
        backgroundColor: "#fff",
        borderRadius: "12px",
        overflow: "hidden",
        boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
        transition: "all 0.3s ease",
        cursor: "pointer",
        display: "flex",
        flexDirection: "column",
    },
    cardHover: {
        boxShadow: "0 12px 24px rgba(0, 0, 0, 0.15)",
        transform: "translateY(-5px)",
    },
    imageContainer: {
        position: "relative",
        width: "100%",
        height: "250px",
        overflow: "hidden",
        backgroundColor: "#f0f0f0",
    },
    image: {
        width: "100%",
        height: "100%",
        objectFit: "contain",
        padding: "15px",
        transition: "transform 0.3s ease",
    },
    overlay: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        animation: "fadeIn 0.3s ease",
    },
    addBtn: {
        backgroundColor: "#4CAF50",
        color: "#fff",
        border: "none",
        padding: "12px 30px",
        borderRadius: "6px",
        fontSize: "14px",
        fontWeight: "600",
        cursor: "pointer",
        transition: "background-color 0.3s ease",
    },
    cardContent: {
        padding: "20px",
        flex: 1,
        display: "flex",
        flexDirection: "column",
    },
    productTitle: {
        margin: "0 0 8px 0",
        fontSize: "15px",
        fontWeight: "600",
        color: "#1a1a2e",
        display: "-webkit-box",
        WebkitLineClamp: 2,
        WebkitBoxOrient: "vertical",
        overflow: "hidden",
    },
    category: {
        margin: "0 0 12px 0",
        fontSize: "12px",
        color: "#999",
        textTransform: "capitalize",
    },
    footer: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: "auto",
    },
    price: {
        fontSize: "20px",
        fontWeight: "700",
        color: "#4CAF50",
    },
    rating: {
        display: "flex",
        alignItems: "center",
    },
    stars: {
        color: "#FFB800",
        fontSize: "14px",
    },
    skeletonCard: {
        backgroundColor: "#fff",
        borderRadius: "12px",
        overflow: "hidden",
        boxShadow: "0 2px 8px rgba(0, 0, 0, 0.1)",
        display: "flex",
        flexDirection: "column",
    },
    skeletonImage: {
        width: "100%",
        height: "250px",
        backgroundColor: "#e0e0e0",
        animation: "skeleton-loading 1s linear infinite alternate",
    },
    skeletonContent: {
        padding: "20px",
        flex: 1,
        display: "flex",
        flexDirection: "column",
    },
    skeletonTitle: {
        width: "100%",
        height: "16px",
        backgroundColor: "#e0e0e0",
        borderRadius: "4px",
        marginBottom: "12px",
        animation: "skeleton-loading 1s linear infinite alternate",
    },
    skeletonText: {
        width: "60%",
        height: "12px",
        backgroundColor: "#e0e0e0",
        borderRadius: "4px",
        marginBottom: "12px",
        animation: "skeleton-loading 1s linear infinite alternate",
    },
    skeletonFooter: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: "auto",
    },
    skeletonPrice: {
        width: "60px",
        height: "20px",
        backgroundColor: "#e0e0e0",
        borderRadius: "4px",
        animation: "skeleton-loading 1s linear infinite alternate",
    },
    skeletonRating: {
        width: "80px",
        height: "14px",
        backgroundColor: "#e0e0e0",
        borderRadius: "4px",
        animation: "skeleton-loading 1s linear infinite alternate",
    },
};

// Add keyframe animation
if (typeof document !== "undefined") {
    const style = document.createElement("style");
    style.textContent = `
        @keyframes skeleton-loading {
            0% {
                background-color: #e0e0e0;
            }
            100% {
                background-color: #f0f0f0;
            }
        }
    `;
    document.head.appendChild(style);
}