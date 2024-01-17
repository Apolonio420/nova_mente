import React, { useState } from 'react';

function ShirtSelectionPage({ processedImageUrl }) {
  const [shirtType, setShirtType] = useState('normal');
  const [imageSize, setImageSize] = useState('medium');
  const [shirtColor, setShirtColor] = useState('white');

  const handleShirtTypeChange = (event) => {
    setShirtType(event.target.value);
  };

  const handleImageSizeChange = (event) => {
    setImageSize(event.target.value);
  };

  const handleShirtColorChange = (event) => {
    setShirtColor(event.target.value);
  };

  const handleBuy = () => {
    // Implementa la lógica de compra aquí
  };

  return (
    <div className="shirt-selection-page">
      <div className="shirt-image">
        <img src={processedImageUrl} alt="Remera" />
      </div>
      <div className="shirt-options">
        <h2>Elige tu Remera</h2>
        <select value={shirtType} onChange={handleShirtTypeChange}>
          {/* Opciones de tipo de remera */}
        </select>
        <select value={imageSize} onChange={handleImageSizeChange}>
          {/* Opciones de tamaño de imagen */}
        </select>
        <select value={shirtColor} onChange={handleShirtColorChange}>
          {/* Opciones de color de remera */}
        </select>
        <button onClick={handleBuy}>Comprar</button>
      </div>
    </div>
  );
}

export default ShirtSelectionPage;
