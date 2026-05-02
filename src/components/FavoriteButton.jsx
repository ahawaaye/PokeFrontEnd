import React, { useState } from 'react';
import { FaHeart, FaRegHeart } from 'react-icons/fa';

const FavouriteButton = ({ isFavourite = false, onToggle }) => {
  const [favourite, setFavourite] = useState(isFavourite);

  const handleClick = () => {
    const newValue = !favourite;
    setFavourite(newValue);
    if (onToggle) onToggle(newValue);
  };

  return (
    <button
      onClick={handleClick}
      style={{
        background: 'transparent',
        border: 'none',
        cursor: 'pointer',
        fontSize: '20px',
        color: favourite ? 'red' : 'gray',
      }}
    >
      {favourite ? <FaHeart /> : <FaRegHeart />}
    </button>
  );
};

export default FavouriteButton;
