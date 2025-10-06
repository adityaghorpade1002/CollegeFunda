import React from 'react';

const PlaceholderPage = ({ title }) => (
    <div>
        <h1 className="page-title">{title}</h1>
        <div className="page-content-container" style={{textAlign: 'center'}}>
            <p>This section is under construction. Functionality for managing {title.split(' ')[1].toLowerCase()} will be implemented here.</p>
        </div>
    </div>
);

export default PlaceholderPage;
