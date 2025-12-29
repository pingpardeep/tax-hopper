import React from 'react';

const Contact: React.FC = () => {
    return (
        <div className="contact-page">
            <h1>Contact Us</h1>
            <p>If you have any questions or need assistance, please reach out to us using the form below or through our contact information.</p>
            <form>
                <div>
                    <label htmlFor="name">Name:</label>
                    <input type="text" id="name" name="name" required />
                </div>
                <div>
                    <label htmlFor="email">Email:</label>
                    <input type="email" id="email" name="email" required />
                </div>
                <div>
                    <label htmlFor="message">Message:</label>
                    <textarea id="message" name="message" required></textarea>
                </div>
                <button type="submit">Submit</button>
            </form>
            <div className="contact-info">
                <h2>Customer Service</h2>
                <p>Email: support@mytaxsite.com</p>
                <p>Phone: 1-800-555-0199</p>
            </div>
        </div>
    );
};

export default Contact;