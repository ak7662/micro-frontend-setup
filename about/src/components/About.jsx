export default function About() {
    const teamMembers = [
        { name: "Sarah Anderson", role: "CEO & Founder", expertise: "Strategic Leadership" },
        { name: "John Mitchell", role: "CTO", expertise: "Technology Innovation" },
        { name: "Emma Thompson", role: "Head of Design", expertise: "UX/UI Design" },
        { name: "Michael Chen", role: "CFO", expertise: "Financial Strategy" },
    ];

    const stats = [
        { number: "500K+", label: "Happy Customers" },
        { number: "50+", label: "Countries Served" },
        { number: "99.9%", label: "Uptime" },
        { number: "24/7", label: "Customer Support" },
    ];

    const values = [
        { icon: "🎯", title: "Excellence", description: "We strive for excellence in every aspect of our business and customer interactions." },
        { icon: "🤝", title: "Integrity", description: "Honesty and transparency guide our decisions and relationships with stakeholders." },
        { icon: "🚀", title: "Innovation", description: "Continuous innovation drives us to create cutting-edge solutions for modern challenges." },
        { icon: "🌍", title: "Sustainability", description: "We're committed to building a sustainable future for generations to come." },
        { icon: "💡", title: "Creativity", description: "Creative thinking and bold ideas shape our approach to problem-solving." },
    ];

    return (
        <div style={styles.container}>
            {/* Hero Section */}
            <section style={styles.heroSection}>
                <div style={styles.heroContent}>
                    <h1 style={styles.heroTitle}>About MyStore</h1>
                    <p style={styles.heroSubtitle}>
                        Revolutionizing the way people shop online with cutting-edge technology and exceptional customer service.
                    </p>
                    <button style={styles.ctaButton}>Learn Our Story</button>
                </div>
                <div style={styles.heroDecoration}></div>
            </section>

            {/* Company Overview Section */}
            <section style={styles.overviewSection}>
                <div style={styles.overviewContent}>
                    <h2 style={styles.sectionTitle}>Who We Are</h2>
                    <p style={styles.sectionDescription}>
                        Founded in 2018, MyStore has grown to become a leading e-commerce platform trusted by millions of customers worldwide.
                        Our mission is to make online shopping accessible, affordable, and enjoyable for everyone.
                    </p>
                    <div style={styles.highlightBox}>
                        <p style={styles.highlight}>
                            🏆 We're committed to delivering exceptional value through innovative products,
                            competitive pricing, and world-class customer service.
                        </p>
                    </div>
                </div>
            </section>

            {/* Statistics Section */}
            <section style={styles.statsSection}>
                <h2 style={styles.sectionTitle}>Our Impact</h2>
                <div style={styles.statsGrid}>
                    {stats.map((stat, index) => (
                        <div key={index} style={styles.statCard}>
                            <div style={styles.statNumber}>{stat.number}</div>
                            <div style={styles.statLabel}>{stat.label}</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Team Section */}
            <section style={styles.teamSection}>
                <h2 style={styles.sectionTitle}>Leadership Team</h2>
                <p style={styles.sectionDescription}>Meet the visionary leaders driving MyStore's success</p>
                <div style={styles.teamGrid}>
                    {teamMembers.map((member, index) => (
                        <div key={index} style={styles.teamCard}>
                            <div style={styles.avatarCircle}>{member.name.charAt(0)}</div>
                            <h3 style={styles.teamName}>{member.name}</h3>
                            <p style={styles.teamRole}>{member.role}</p>
                            <p style={styles.teamExpertise}>{member.expertise}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Values Section */}
            <section style={styles.valuesSection}>
                <h2 style={styles.sectionTitle}>Our Core Values</h2>
                <p style={styles.sectionDescription}>These principles guide everything we do</p>
                <div style={styles.valuesGrid}>
                    {values.map((value, index) => (
                        <div key={index} style={styles.valueCard}>
                            <div style={styles.valueIcon}>{value.icon}</div>
                            <h3 style={styles.valueTitle}>{value.title}</h3>
                            <p style={styles.valueDescription}>{value.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA Section */}
            <section style={styles.ctaSection}>
                <h2 style={styles.ctaSectionTitle}>Ready to Join Us?</h2>
                <p style={styles.ctaSectionDescription}>
                    Become part of a community millions strong and experience the difference.
                </p>
                <button style={styles.primaryButton}>Start Shopping Now</button>
            </section>
        </div>
    );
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
    overviewSection: {
        padding: "80px 20px",
        maxWidth: "1000px",
        margin: "0 auto",
    },
    overviewContent: {
        textAlign: "center",
    },
    sectionTitle: {
        fontSize: "42px",
        fontWeight: "700",
        color: "#1a1a2e",
        margin: "0 0 20px 0",
        background: "linear-gradient(135deg, #1a1a2e 0%, #4CAF50 100%)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
    },
    sectionDescription: {
        fontSize: "18px",
        color: "#555",
        lineHeight: 1.8,
        margin: "0 0 30px 0",
    },
    highlightBox: {
        backgroundColor: "#fff",
        border: "2px solid #4CAF50",
        borderRadius: "12px",
        padding: "30px",
        marginTop: "30px",
        boxShadow: "0 8px 20px rgba(0, 0, 0, 0.08)",
    },
    highlight: {
        fontSize: "18px",
        color: "#1a1a2e",
        margin: "0",
        fontWeight: "500",
    },
    statsSection: {
        padding: "80px 20px",
        backgroundColor: "#fff",
    },
    statsGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "30px",
        maxWidth: "1200px",
        margin: "50px auto 0 auto",
    },
    statCard: {
        backgroundColor: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)",
        padding: "40px 20px",
        borderRadius: "12px",
        textAlign: "center",
        boxShadow: "0 8px 20px rgba(0, 0, 0, 0.1)",
        transition: "transform 0.3s ease",
    },
    statNumber: {
        fontSize: "48px",
        fontWeight: "800",
        background: "linear-gradient(135deg, #4CAF50, #81C784)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        margin: "0 0 10px 0",
    },
    statLabel: {
        fontSize: "16px",
        color: "#fff",
        fontWeight: "600",
    },
    teamSection: {
        padding: "80px 20px",
        maxWidth: "1200px",
        margin: "0 auto",
        textAlign: "center",
    },
    teamGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        gap: "40px",
        marginTop: "50px",
    },
    teamCard: {
        backgroundColor: "#fff",
        padding: "40px 20px",
        borderRadius: "12px",
        boxShadow: "0 4px 15px rgba(0, 0, 0, 0.08)",
        transition: "all 0.3s ease",
        textAlign: "center",
    },
    avatarCircle: {
        width: "100px",
        height: "100px",
        borderRadius: "50%",
        background: "linear-gradient(135deg, #4CAF50, #81C784)",
        color: "#fff",
        fontSize: "48px",
        fontWeight: "700",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        margin: "0 auto 20px auto",
    },
    teamName: {
        fontSize: "20px",
        fontWeight: "700",
        color: "#1a1a2e",
        margin: "0 0 8px 0",
    },
    teamRole: {
        fontSize: "16px",
        color: "#4CAF50",
        fontWeight: "600",
        margin: "0 0 8px 0",
    },
    teamExpertise: {
        fontSize: "14px",
        color: "#777",
        margin: "0",
    },
    valuesSection: {
        padding: "80px 20px",
        backgroundColor: "#fff",
        textAlign: "center",
    },
    valuesGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        gap: "30px",
        maxWidth: "1200px",
        margin: "50px auto 0 auto",
    },
    valueCard: {
        backgroundColor: "#f8f9fa",
        padding: "40px 20px",
        borderRadius: "12px",
        border: "2px solid #f0f0f0",
        transition: "all 0.3s ease",
    },
    valueIcon: {
        fontSize: "48px",
        marginBottom: "15px",
    },
    valueTitle: {
        fontSize: "20px",
        fontWeight: "700",
        color: "#1a1a2e",
        margin: "0 0 10px 0",
    },
    valueDescription: {
        fontSize: "14px",
        color: "#666",
        lineHeight: 1.6,
        margin: "0",
    },
    ctaSection: {
        padding: "80px 20px",
        background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)",
        color: "#fff",
        textAlign: "center",
        maxWidth: "900px",
        margin: "0 auto",
        borderRadius: "12px",
    },
    ctaSectionTitle: {
        fontSize: "42px",
        fontWeight: "700",
        margin: "0 0 20px 0",
    },
    ctaSectionDescription: {
        fontSize: "18px",
        margin: "0 0 30px 0",
        opacity: 0.9,
    },
    primaryButton: {
        backgroundColor: "#4CAF50",
        color: "#fff",
        border: "none",
        padding: "16px 50px",
        fontSize: "16px",
        fontWeight: "700",
        borderRadius: "8px",
        cursor: "pointer",
        transition: "all 0.3s ease",
        boxShadow: "0 6px 20px rgba(76, 175, 80, 0.4)",
    },
};