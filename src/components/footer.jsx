import React from "react";

export default function Footer() {
    const quickLinks = ["About", "Skills", "Projects", "Experience", "Contact"];

    const services = [
        "Web Development",
        "Mobile App Development",
        "UI/UX Design",
        "Consulting",
        "DevOps"
    ];

    const socials = [
        { name: "Facebook", icon:  <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9v-2.9h2.5V9.4c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.3.2 2.3.2v2.5h-1.3c-1.3 0-1.7.8-1.7 1.6v1.9h2.9l-.5 2.9h-2.4v7A10 10 0 0 0 22 12z"/></svg>, 
            link: "#" },
        { name: "Twitter", icon: <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
  <path d="M18.9 2H21l-6.6 7.5L22 22h-6.8l-4.3-5.6L5.9 22H3.8l7-8L2 2h6.9l3.9 5.1L18.9 2z"/>
</svg>, link: "#" },
        { name: "LinkedIn", icon: <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
  <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5zM.5 8h4v16h-4V8zM8 8h3.8v2.2h.1c.5-1 1.8-2.2 3.7-2.2 4 0 4.7 2.6 4.7 6v9.8h-4v-8.7c0-2.1 0-4.8-3-4.8s-3.4 2.3-3.4 4.7v8.8h-4V8z"/>
</svg>, link: "https://www.linkedin.com/in/lalithmukku/" },
        { name: "GitHub", icon: <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.4.6.1.8-.3.8-.6v-2.1c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.9 1.3 1.9 1.3 1.1 1.9 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.4-5.5-6a4.7 4.7 0 0 1 1.2-3.2c-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.4 11.4 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8.1 3.1a4.7 4.7 0 0 1 1.2 3.2c0 4.6-2.8 5.7-5.5 6 .4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
</svg>, link: "https://github.com/Smasher-Lab/" }
    ];

    return (
        <footer className="footer">
            <div className="footer-grid">

                {/* Column 1 */}
                <div>
                    <h3>Lalith</h3>
                    <p>
                        Full Stack Developer dedicated to building
                        modern, scalable web applications.
                    </p>
                </div>

                {/* Column 2 */}
                <div>
                    <h4>Quick Links</h4>
                    <ul>
                        {quickLinks.map((item, i) => (
                            <li key={i} ><a href={`#${item}`}>{item}</a></li>
                        ))}
                    </ul>
                </div>

                {/* Column 3 */}
                <div>
                    <h4>Services</h4>
                    <ul>
                        {services.map((service, i) => (
                            <li key={i}>{service}</li>
                        ))}
                    </ul>
                </div>

                {/* Column 4 */}
                <div>
                    <div className="socials">
                        {socials.map((s, i) => (
                            <a key={i} href={s.link} target="_Blank">{s.icon}</a>
                        ))}
                    </div>
                </div>

            </div>

            <div className="footer-bottom">
                <p>© 2025 Lalith. All rights reserved.</p>
            </div>
        </footer>

    )
};