import { useState } from "react";

export default function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
    });

    const contactMethods = [
        { icon: "📧", title: "Email", value: "support@mystore.com", description: "Response within 24 hours" },
        { icon: "📞", title: "Phone", value: "+1 (800) 123-4567", description: "Mon-Fri, 9AM-6PM EST" },
        { icon: "💬", title: "Live Chat", value: "Available Now", description: "Instant support 24/7" },
        { icon: "📍", title: "Address", value: "123 Commerce St, NY 10001", description: "Visit our headquarters" },
    ];

    const faqItems = [
        {
            question: "What is your return policy?",
            answer: "We offer a 30-day return policy on all items. Products must be in original condition with all packaging included."
        },
        {
            question: "How long does shipping take?",
            answer: "Standard shipping takes 5-7 business days. Express shipping (2-3 days) is available for an additional fee."
        },
        {
            question: "Do you offer international shipping?",
            answer: "Yes, we ship to over 50 countries worldwide. International shipping rates vary by location."
        },
        {
            question: "How can I track my order?",
            answer: "You'll receive a tracking number via email once your order ships. You can track it in your account dashboard."
        },
        {
            question: "What payment methods do you accept?",
            answer: "We accept all major credit cards, PayPal, Apple Pay, Google Pay, and bank transfers."
        },
        {
            question: "Is my personal data secure?",
            answer: "Yes, we use industry-standard SSL encryption and comply with all data protection regulations."
        },
    ];

    const supportTeam = [
        { name: "Jessica Chen", role: "Customer Support Manager", avatar: "J", experience: "5+ years" },
        { name: "Marcus Williams", role: "Technical Support Lead", avatar: "M", experience: "7+ years" },
        { name: "Priya Patel", role: "Account Manager", avatar: "P", experience: "4+ years" },
        { name: "Robert Anderson", role: "Support Specialist", avatar: "R", experience: "3+ years" },
    ];

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Thank you for your message! We'll get back to you soon.");
        setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
    };

    const [expandedFaq, setExpandedFaq] = useState(0);

    return (
        <div style={styles.container}>
            {/* Hero Section */}
            <section style={styles.heroSection}>
                <div style={styles.heroContent}>
                    <h1 style={styles.heroTitle}>Get in Touch</h1>
                    <p style={styles.heroSubtitle}>
                        We'd love to hear from you. Let us know how we can help and we'll respond as soon as possible.
                    </p>
                </div>
                <div style={styles.heroDecoration}></div>
            </section>

            {/* Contact Methods Section */}
            <section style={styles.methodsSection}>
                <h2 style={styles.sectionTitle}>How to Reach Us</h2>
                <div style={styles.methodsGrid}>
                    {contactMethods.map((method, index) => (
                        <div key={index} style={styles.methodCard}>
                            <div style={styles.methodIcon}>{method.icon}</div>
                            <h3 style={styles.methodTitle}>{method.title}</h3>
                            <p style={styles.methodValue}>{method.value}</p>
                            <p style={styles.methodDesc}>{method.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Contact Form Section */}
            <section style={styles.formSection}>
                <div style={styles.formContainer}>
                    <h2 style={styles.sectionTitle}>Send us a Message</h2>
                    <form onSubmit={handleSubmit} style={styles.form}>
                        <div style={styles.formRow}>
                            <div style={styles.formGroup}>
                                <label style={styles.label}>Full Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="John Doe"
                                    style={styles.input}
                                    required
                                />
                            </div>
                            <div style={styles.formGroup}>
                                <label style={styles.label}>Email Address</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="john@example.com"
                                    style={styles.input}
                                    required
                                />
                            </div>
                        </div>

                        <div style={styles.formRow}>
                            <div style={styles.formGroup}>
                                <label style={styles.label}>Phone Number</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    placeholder="+1 (800) 123-4567"
                                    style={styles.input}
                                />
                            </div>
                            <div style={styles.formGroup}>
                                <label style={styles.label}>Subject</label>
                                <input
                                    type="text"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    placeholder="How can we help?"
                                    style={styles.input}
                                    required
                                />
                            </div>
                        </div>

                        <div style={styles.formGroup}>
                            <label style={styles.label}>Message</label>
                            <textarea
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                placeholder="Tell us your concern or question..."
                                style={styles.textarea}
                                rows="6"
                                required
                            ></textarea>
                        </div>

                        <button type="submit" style={styles.submitButton}>Send Message</button>
                    </form>
                </div>
            </section>

            {/* FAQ Section */}
            <section style={styles.faqSection}>
                <h2 style={styles.sectionTitle}>Frequently Asked Questions</h2>
                <div style={styles.faqContainer}>
                    {faqItems.map((item, index) => (
                        <div key={index} style={styles.faqItem}>
                            <button
                                style={styles.faqQuestion}
                                onClick={() => setExpandedFaq(expandedFaq === index ? -1 : index)}
                            >
                                <span>{item.question}</span>
                                <span style={styles.faqToggle}>
                                    {expandedFaq === index ? "−" : "+"}
                                </span>
                            </button>
                            {expandedFaq === index && (
                                <div style={styles.faqAnswer}>
                                    <p>{item.answer}</p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </section>

            {/* Support Team Section */}
            <section style={styles.teamSection}>
                <h2 style={styles.sectionTitle}>Our Support Team</h2>
                <p style={styles.sectionSubtitle}>Meet the dedicated professionals ready to assist you</p>
                <div style={styles.teamGrid}>
                    {supportTeam.map((member, index) => (
                        <div key={index} style={styles.teamCard}>
                            <div style={styles.teamAvatar}>{member.avatar}</div>
                            <h3 style={styles.teamName}>{member.name}</h3>
                            <p style={styles.teamRole}>{member.role}</p>
                            <p style={styles.teamExperience}>{member.experience} experience</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Closing CTA Section */}
            <section style={styles.ctaSection}>
                <h2>Still Have Questions?</h2>
                <p>Our support team is here to help. Don't hesitate to reach out!</p>
                <button style={styles.primaryButton}>Contact Support Now</button>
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
        margin: "0",
        opacity: 0.9,
        lineHeight: 1.6,
    },
    methodsSection: {
        padding: "80px 20px",
        backgroundColor: "#fff",
    },
    methodsGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
        gap: "30px",
        maxWidth: "1200px",
        margin: "50px auto 0 auto",
    },
    methodCard: {
        textAlign: "center",
        padding: "40px 30px",
        borderRadius: "12px",
        backgroundColor: "#f8f9fa",
        border: "2px solid #e9ecef",
        transition: "all 0.3s ease",
    },
    methodIcon: {
        fontSize: "48px",
        marginBottom: "15px",
    },
    methodTitle: {
        fontSize: "20px",
        fontWeight: "700",
        color: "#1a1a2e",
        margin: "0 0 10px 0",
    },
    methodValue: {
        fontSize: "16px",
        fontWeight: "600",
        color: "#4CAF50",
        margin: "0 0 8px 0",
    },
    methodDesc: {
        fontSize: "14px",
        color: "#666",
        margin: "0",
    },
    formSection: {
        padding: "80px 20px",
    },
    formContainer: {
        maxWidth: "700px",
        margin: "0 auto",
        backgroundColor: "#fff",
        padding: "50px",
        borderRadius: "12px",
        boxShadow: "0 8px 25px rgba(0, 0, 0, 0.1)",
    },
    sectionTitle: {
        fontSize: "42px",
        fontWeight: "700",
        color: "#1a1a2e",
        margin: "0 0 30px 0",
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
    form: {
        display: "flex",
        flexDirection: "column",
    },
    formRow: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "20px",
        marginBottom: "20px",
    },
    formGroup: {
        display: "flex",
        flexDirection: "column",
    },
    label: {
        fontSize: "14px",
        fontWeight: "600",
        color: "#1a1a2e",
        marginBottom: "8px",
    },
    input: {
        padding: "12px 15px",
        border: "2px solid #e9ecef",
        borderRadius: "8px",
        fontSize: "14px",
        fontFamily: "inherit",
        transition: "border-color 0.3s ease",
        outline: "none",
    },
    textarea: {
        padding: "12px 15px",
        border: "2px solid #e9ecef",
        borderRadius: "8px",
        fontSize: "14px",
        fontFamily: "inherit",
        resize: "vertical",
        transition: "border-color 0.3s ease",
        outline: "none",
        marginBottom: "20px",
    },
    submitButton: {
        backgroundColor: "#4CAF50",
        color: "#fff",
        border: "none",
        padding: "14px 40px",
        fontSize: "16px",
        fontWeight: "700",
        borderRadius: "8px",
        cursor: "pointer",
        transition: "all 0.3s ease",
        boxShadow: "0 4px 15px rgba(76, 175, 80, 0.3)",
    },
    faqSection: {
        padding: "80px 20px",
        backgroundColor: "#fff",
    },
    faqContainer: {
        maxWidth: "900px",
        margin: "50px auto 0 auto",
    },
    faqItem: {
        marginBottom: "15px",
        borderRadius: "12px",
        overflow: "hidden",
        border: "2px solid #e9ecef",
        backgroundColor: "#f8f9fa",
    },
    faqQuestion: {
        width: "100%",
        padding: "20px",
        backgroundColor: "#f8f9fa",
        border: "none",
        fontSize: "16px",
        fontWeight: "600",
        color: "#1a1a2e",
        cursor: "pointer",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        transition: "all 0.3s ease",
        textAlign: "left",
    },
    faqToggle: {
        fontSize: "24px",
        fontWeight: "700",
        color: "#4CAF50",
    },
    faqAnswer: {
        padding: "20px",
        backgroundColor: "#fff",
        borderTop: "2px solid #e9ecef",
    },
    teamSection: {
        padding: "80px 20px",
    },
    teamGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
        gap: "30px",
        maxWidth: "1000px",
        margin: "50px auto 0 auto",
    },
    teamCard: {
        backgroundColor: "#fff",
        padding: "40px 20px",
        borderRadius: "12px",
        textAlign: "center",
        boxShadow: "0 4px 15px rgba(0, 0, 0, 0.08)",
        transition: "all 0.3s ease",
    },
    teamAvatar: {
        width: "80px",
        height: "80px",
        borderRadius: "50%",
        background: "linear-gradient(135deg, #4CAF50, #81C784)",
        color: "#fff",
        fontSize: "36px",
        fontWeight: "700",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        margin: "0 auto 15px auto",
    },
    teamName: {
        fontSize: "18px",
        fontWeight: "700",
        color: "#1a1a2e",
        margin: "0 0 5px 0",
    },
    teamRole: {
        fontSize: "14px",
        color: "#4CAF50",
        fontWeight: "600",
        margin: "0 0 8px 0",
    },
    teamExperience: {
        fontSize: "12px",
        color: "#999",
        margin: "0",
    },
    ctaSection: {
        padding: "80px 20px",
        background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)",
        color: "#fff",
        textAlign: "center",
        borderRadius: "12px",
        maxWidth: "900px",
        margin: "0 auto",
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
        marginTop: "20px",
    },
};