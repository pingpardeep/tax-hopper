import React from 'react';
import Hero from '../components/Hero';
import ServiceCard from '../components/ServiceCard';
import { services } from '../data/services'; // Assuming you have a data file for services

const Home: React.FC = () => {
    return (
        <div>
            <Hero />
            <section className="services">
                <h2>Our Services</h2>
                <div className="service-cards">
                    {services.map(service => (
                        <ServiceCard key={service.id} service={service} />
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;