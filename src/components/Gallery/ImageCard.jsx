import React from 'react';
import './ImageCard.css';

const ImageCard = ({ imageUrl }) => {
    return (
        <div className="image-card">
            <img src={imageUrl} alt="Gallery" />
        </div>
    );
};

export default ImageCard;
