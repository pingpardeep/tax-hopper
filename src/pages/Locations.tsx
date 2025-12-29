import React from 'react';
import LocationList from '../components/LocationList';

const Locations: React.FC = () => {
    return (
        <div>
            <h1>Our Locations</h1>
            <p>Find the nearest location to you for our tax services.</p>
            <LocationList />
        </div>
    );
};

export default Locations;