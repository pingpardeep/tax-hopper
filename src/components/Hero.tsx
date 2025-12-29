import React from 'react';
import './Hero.css'; // Assuming you will create a Hero.css for styling

const Hero: React.FC = () => {
    return (
        <div className="hero">
            <div className="hero-content">
                <h1>Your Tax Solutions, Simplified</h1>
                <p>Get expert help with your taxes and maximize your refund.</p>
                <a href="/services" className="hero-button">Explore Services</a>
            </div>
        </div>
    );
};

export default Hero;