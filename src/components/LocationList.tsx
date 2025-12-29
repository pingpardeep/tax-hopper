import React from 'react';

const LocationList: React.FC = () => {
    const locations = [
        { id: 1, name: 'Location 1', address: '123 Main St, City, Province' },
        { id: 2, name: 'Location 2', address: '456 Elm St, City, Province' },
        { id: 3, name: 'Location 3', address: '789 Oak St, City, Province' },
        // Add more locations as needed
    ];

    return (
        <div className="location-list">
            <h2>Our Locations</h2>
            <ul>
                {locations.map(location => (
                    <li key={location.id}>
                        <h3>{location.name}</h3>
                        <p>{location.address}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default LocationList;