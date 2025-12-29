import React from 'react';

interface ServiceCardProps {
    title: string;
    description: string;
    link: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ title, description, link }) => {
    return (
        <div className="service-card">
            <h3>{title}</h3>
            <p>{description}</p>
            <a href={link} className="service-card-link">Learn More</a>
        </div>
    );
};

export default ServiceCard;