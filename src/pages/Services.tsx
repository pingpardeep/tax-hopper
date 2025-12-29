import React from 'react';
import ServiceCard from '../components/ServiceCard';

const services = [
    {
        title: 'Tax Preparation',
        description: 'Get expert assistance with your tax preparation to maximize your refund.',
        link: '/services/tax-preparation'
    },
    {
        title: 'Tax Planning',
        description: 'Plan ahead to minimize your tax liabilities and optimize your financial situation.',
        link: '/services/tax-planning'
    },
    {
        title: 'Audit Support',
        description: 'Receive professional support and guidance in case of an audit.',
        link: '/services/audit-support'
    },
    {
        title: 'Bookkeeping',
        description: 'Keep your financial records organized and up-to-date with our bookkeeping services.',
        link: '/services/bookkeeping'
    },
    {
        title: 'Business Tax Services',
        description: 'Specialized tax services for small businesses to ensure compliance and savings.',
        link: '/services/business-tax'
    }
];

const Services = () => {
    return (
        <div className="services-container">
            <h1>Our Tax Services</h1>
            <div className="services-list">
                {services.map((service, index) => (
                    <ServiceCard 
                        key={index} 
                        title={service.title} 
                        description={service.description} 
                        link={service.link} 
                    />
                ))}
            </div>
        </div>
    );
};

export default Services;