export default function Dashboard() {
    const featuredProducts = [
        { id: 1, name: "Premium Wireless Headphones", price: "$299", rating: "4.8", category: "Electronics", discount: "20%" },
        { id: 2, name: "Organic Coffee Beans", price: "$24", rating: "4.9", category: "Food", discount: "15%" },
        { id: 3, name: "Luxury Watch Collection", price: "$599", rating: "4.7", category: "Fashion", discount: "25%" },
        { id: 4, name: "Smart Home Hub", price: "$149", rating: "4.6", category: "Tech", discount: "10%" },
    ];

    const recentOrders = [
        { id: "ORD001", product: "Wireless Headphones", amount: "$299", status: "Delivered", date: "Mar 2, 2026" },
        { id: "ORD002", product: "Coffee Beans", amount: "$24", status: "Processing", date: "Mar 3, 2026" },
        { id: "ORD003", product: "Luxury Watch", amount: "$599", status: "Shipped", date: "Mar 3, 2026" },
        { id: "ORD004", product: "Smart Home Hub", amount: "$149", status: "Pending", date: "Mar 4, 2026" },
    ];

    const offers = [
        { title: "Spring Sale", discount: "Up to 50% OFF", image: "🌸", code: "SPRING50" },
        { title: "Free Shipping", discount: "On orders over $50", image: "📦", code: "FREESHIP" },
        { title: "Loyalty Rewards", discount: "Earn 2x points", image: "🎁", code: "LOYALTY" },
    ];

    const reviews = [
        { name: "Sarah Johnson", rating: 5, comment: "Excellent quality products and fast delivery!" },
        { name: "Michael Brown", rating: 4.5, comment: "Great selection and competitive prices." },
        { name: "Emma Wilson", rating: 5, comment: "Amazing customer service, highly recommended!" },
        { name: "David Lee", rating: 4, comment: "Good experience overall, very satisfied." },
    ];

    const stats = [
        { label: "Total Orders", value: "1,234", icon: "📦", trend: "+12%" },
        { label: "Revenue", value: "$45,890", icon: "💰", trend: "+8%" },
        { label: "Active Users", value: "8,392", icon: "👥", trend: "+15%" },
        { label: "Avg Rating", value: "4.8/5", icon: "⭐", trend: "+2%" },
    ];

    return (
        <div style={styles.container}>
            {/* Welcome Hero Section */}
            <section style={styles.heroSection}>
                <div style={styles.heroContent}>
                    <h1 style={styles.heroTitle}>Welcome Back to MyStore! 👋</h1>
                    <p style={styles.heroSubtitle}>
                        Discover amazing products, track your orders, and enjoy exclusive deals today.
                    </p>
                    <button style={styles.ctaButton}>Start Exploring</button>
                </div>
                <div style={styles.heroDecoration}></div>
            </section>

            {/* Key Statistics Section */}
            <section style={styles.statsSection}>
                <h2 style={styles.sectionTitle}>Dashboard Statistics</h2>
                <div style={styles.statsGrid}>
                    {stats.map((stat, index) => (
                        <div key={index} style={styles.statCard}>
                            <div style={styles.statIcon}>{stat.icon}</div>
                            <div style={styles.statContent}>
                                <div style={styles.statLabel}>{stat.label}</div>
                                <div style={styles.statValue}>{stat.value}</div>
                                <div style={styles.statTrend}>{stat.trend}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Featured Products Section */}
            <section style={styles.featuredSection}>
                <h2 style={styles.sectionTitle}>Featured Products</h2>
                <p style={styles.sectionSubtitle}>Check out our best-selling items</p>
                <div style={styles.productGrid}>
                    {featuredProducts.map((product) => (
                        <div key={product.id} style={styles.productCard}>
                            <div style={styles.productBadge}>{product.discount}</div>
                            <div style={styles.productImageContainer}>
                                <div style={styles.productImage}>🛍️</div>
                            </div>
                            <div style={styles.productContent}>
                                <p style={styles.productCategory}>{product.category}</p>
                                <h3 style={styles.productName}>{product.name}</h3>
                                <div style={styles.productFooter}>
                                    <span style={styles.productPrice}>{product.price}</span>
                                    <span style={styles.productRating}>⭐ {product.rating}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Recent Orders Section */}
            <section style={styles.ordersSection}>
                <h2 style={styles.sectionTitle}>Recent Orders</h2>
                <div style={styles.ordersTable}>
                    <div style={styles.tableHeader}>
                        <div style={styles.tableCol}>Order ID</div>
                        <div style={styles.tableCol}>Product</div>
                        <div style={styles.tableCol}>Amount</div>
                        <div style={styles.tableCol}>Status</div>
                        <div style={styles.tableCol}>Date</div>
                    </div>
                    {recentOrders.map((order, index) => (
                        <div key={index} style={styles.tableRow}>
                            <div style={styles.tableCol}>{order.id}</div>
                            <div style={styles.tableCol}>{order.product}</div>
                            <div style={styles.tableCol}>{order.amount}</div>
                            <div style={styles.tableCol}>
                                <span style={{ ...styles.statusBadge, ...getStatusStyle(order.status) }}>
                                    {order.status}
                                </span>
                            </div>
                            <div style={styles.tableCol}>{order.date}</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Special Offers Section */}
            <section style={styles.offersSection}>
                <h2 style={styles.sectionTitle}>Special Offers & Promotions</h2>
                <div style={styles.offersGrid}>
                    {offers.map((offer, index) => (
                        <div key={index} style={styles.offerCard}>
                            <div style={styles.offerIcon}>{offer.image}</div>
                            <h3 style={styles.offerTitle}>{offer.title}</h3>
                            <p style={styles.offerDiscount}>{offer.discount}</p>
                            <code style={styles.promoCode}>{offer.code}</code>
                            <button style={styles.offerButton}>Use Now</button>
                        </div>
                    ))}
                </div>
            </section>

            {/* Customer Reviews Section */}
            <section style={styles.reviewsSection}>
                <h2 style={styles.sectionTitle}>Customer Reviews</h2>
                <p style={styles.sectionSubtitle}>What our customers are saying</p>
                <div style={styles.reviewsGrid}>
                    {reviews.map((review, index) => (
                        <div key={index} style={styles.reviewCard}>
                            <div style={styles.reviewHeader}>
                                <div style={styles.reviewAvatar}>{review.name.charAt(0)}</div>
                                <div style={styles.reviewInfo}>
                                    <h4 style={styles.reviewName}>{review.name}</h4>
                                    <div style={styles.reviewRating}>
                                        {'⭐'.repeat(Math.floor(review.rating))} {review.rating}
                                    </div>
                                </div>
                            </div>
                            <p style={styles.reviewComment}>"{review.comment}"</p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}

function getStatusStyle(status) {
    const statusStyles = {
        "Delivered": { backgroundColor: "#d4edda", color: "#155724" },
        "Shipped": { backgroundColor: "#cce5ff", color: "#004085" },
        "Processing": { backgroundColor: "#fff3cd", color: "#856404" },
        "Pending": { backgroundColor: "#f8d7da", color: "#721c24" },
    };
    return statusStyles[status] || {};
}

const styles = {
    container: {
        minHeight: "100vh",
        backgroundColor: "#f8f9fa",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    },
    heroSection: {
        background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
        color: "#fff",
        padding: "100px 20px",
        position: "relative",
        overflow: "hidden",
        textAlign: "center",
    },
    heroDecoration: {
        position: "absolute",
        top: "-50%",
        right: "-10%",
        width: "600px",
        height: "600px",
        borderRadius: "50%",
        background: "rgba(76, 175, 80, 0.1)",
        zIndex: 0,
    },
    heroContent: {
        position: "relative",
        zIndex: 1,
        maxWidth: "800px",
        margin: "0 auto",
    },
    heroTitle: {
        fontSize: "56px",
        fontWeight: "800",
        margin: "0 0 20px 0",
        background: "linear-gradient(135deg, #fff 0%, #4CAF50 100%)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
    },
    heroSubtitle: {
        fontSize: "20px",
        margin: "0 0 30px 0",
        opacity: 0.9,
        lineHeight: 1.6,
    },
    ctaButton: {
        backgroundColor: "#4CAF50",
        color: "#fff",
        border: "none",
        padding: "14px 40px",
        fontSize: "16px",
        fontWeight: "600",
        borderRadius: "8px",
        cursor: "pointer",
        transition: "all 0.3s ease",
        boxShadow: "0 4px 15px rgba(76, 175, 80, 0.3)",
    },
    statsSection: {
        padding: "80px 20px",
        backgroundColor: "#fff",
    },
    sectionTitle: {
        fontSize: "42px",
        fontWeight: "700",
        color: "#1a1a2e",
        margin: "0 0 20px 0",
        textAlign: "center",
        background: "linear-gradient(135deg, #1a1a2e 0%, #4CAF50 100%)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
    },
    sectionSubtitle: {
        fontSize: "16px",
        color: "#666",
        textAlign: "center",
        margin: "20px 0 40px 0",
    },
    statsGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        gap: "30px",
        maxWidth: "1200px",
        margin: "0 auto",
    },
    statCard: {
        backgroundColor: "#f8f9fa",
        padding: "30px",
        borderRadius: "12px",
        border: "2px solid #e9ecef",
        display: "flex",
        alignItems: "center",
        gap: "20px",
        transition: "all 0.3s ease",
    },
    statIcon: {
        fontSize: "48px",
    },
    statContent: {
        flex: 1,
    },
    statLabel: {
        fontSize: "14px",
        color: "#999",
        fontWeight: "500",
        margin: "0 0 5px 0",
    },
    statValue: {
        fontSize: "28px",
        fontWeight: "700",
        color: "#1a1a2e",
        margin: "0 0 5px 0",
    },
    statTrend: {
        fontSize: "14px",
        color: "#4CAF50",
        fontWeight: "600",
    },
    featuredSection: {
        padding: "80px 20px",
    },
    productGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
        gap: "30px",
        maxWidth: "1200px",
        margin: "0 auto",
    },
    productCard: {
        backgroundColor: "#fff",
        borderRadius: "12px",
        overflow: "hidden",
        boxShadow: "0 4px 15px rgba(0, 0, 0, 0.08)",
        transition: "all 0.3s ease",
        position: "relative",
    },
    productBadge: {
        position: "absolute",
        top: "15px",
        right: "15px",
        backgroundColor: "#ff6b6b",
        color: "#fff",
        padding: "8px 15px",
        borderRadius: "8px",
        fontSize: "12px",
        fontWeight: "700",
        zIndex: 10,
    },
    productImageContainer: {
        height: "200px",
        backgroundColor: "#f0f0f0",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
    },
    productImage: {
        fontSize: "80px",
    },
    productContent: {
        padding: "20px",
    },
    productCategory: {
        fontSize: "12px",
        color: "#4CAF50",
        fontWeight: "600",
        textTransform: "uppercase",
        margin: "0 0 8px 0",
    },
    productName: {
        fontSize: "16px",
        fontWeight: "600",
        color: "#1a1a2e",
        margin: "0 0 12px 0",
    },
    productFooter: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
    },
    productPrice: {
        fontSize: "20px",
        fontWeight: "700",
        color: "#4CAF50",
    },
    productRating: {
        fontSize: "14px",
        color: "#FFB800",
    },
    ordersSection: {
        padding: "80px 20px",
        backgroundColor: "#fff",
    },
    ordersTable: {
        maxWidth: "1200px",
        margin: "0 auto",
        backgroundColor: "#f8f9fa",
        borderRadius: "12px",
        overflow: "hidden",
        boxShadow: "0 4px 15px rgba(0, 0, 0, 0.08)",
    },
    tableHeader: {
        display: "grid",
        gridTemplateColumns: "1fr 1.5fr 1fr 1.5fr 1.5fr",
        backgroundColor: "#1a1a2e",
        color: "#fff",
        padding: "20px",
        fontWeight: "700",
        fontSize: "14px",
    },
    tableRow: {
        display: "grid",
        gridTemplateColumns: "1fr 1.5fr 1fr 1.5fr 1.5fr",
        padding: "20px",
        borderBottom: "1px solid #e9ecef",
        alignItems: "center",
    },
    tableCol: {
        fontSize: "14px",
        color: "#333",
    },
    statusBadge: {
        display: "inline-block",
        padding: "6px 12px",
        borderRadius: "6px",
        fontSize: "12px",
        fontWeight: "600",
    },
    offersSection: {
        padding: "80px 20px",
    },
    offersGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
        gap: "30px",
        maxWidth: "1200px",
        margin: "50px auto 0 auto",
    },
    offerCard: {
        backgroundColor: "linear-gradient(135deg, #4CAF50 0%, #81C784 100%)",
        color: "#fff",
        padding: "40px 30px",
        borderRadius: "12px",
        textAlign: "center",
        boxShadow: "0 8px 25px rgba(76, 175, 80, 0.3)",
        transition: "all 0.3s ease",
    },
    offerIcon: {
        fontSize: "64px",
        marginBottom: "15px",
    },
    offerTitle: {
        fontSize: "24px",
        fontWeight: "700",
        margin: "0 0 10px 0",
    },
    offerDiscount: {
        fontSize: "18px",
        margin: "0 0 15px 0",
        opacity: 0.9,
    },
    promoCode: {
        backgroundColor: "rgba(255, 255, 255, 0.3)",
        padding: "10px 15px",
        borderRadius: "6px",
        display: "inline-block",
        fontSize: "14px",
        fontWeight: "700",
        margin: "0 0 15px 0",
    },
    offerButton: {
        backgroundColor: "#fff",
        color: "#4CAF50",
        border: "none",
        padding: "12px 30px",
        fontSize: "14px",
        fontWeight: "700",
        borderRadius: "8px",
        cursor: "pointer",
        transition: "all 0.3s ease",
    },
    reviewsSection: {
        padding: "80px 20px",
        backgroundColor: "#fff",
    },
    reviewsGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        gap: "30px",
        maxWidth: "1200px",
        margin: "50px auto 0 auto",
    },
    reviewCard: {
        backgroundColor: "#f8f9fa",
        padding: "30px",
        borderRadius: "12px",
        border: "2px solid #e9ecef",
        transition: "all 0.3s ease",
    },
    reviewHeader: {
        display: "flex",
        gap: "15px",
        marginBottom: "15px",
    },
    reviewAvatar: {
        width: "50px",
        height: "50px",
        borderRadius: "50%",
        background: "linear-gradient(135deg, #4CAF50, #81C784)",
        color: "#fff",
        fontSize: "24px",
        fontWeight: "700",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
    },
    reviewInfo: {
        flex: 1,
    },
    reviewName: {
        fontSize: "16px",
        fontWeight: "700",
        color: "#1a1a2e",
        margin: "0 0 5px 0",
    },
    reviewRating: {
        fontSize: "12px",
        color: "#FFB800",
    },
    reviewComment: {
        fontSize: "14px",
        color: "#666",
        lineHeight: 1.6,
        fontStyle: "italic",
        margin: "0",
    },
};