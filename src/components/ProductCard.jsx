import React from "react";

const ProductCard = ({ name, price, isAvailable, onBuy }) => {
  const formatHarga = (harga) => {
    return "Rp. " + harga.toLocaleString("id-ID");
  };

  return (
    <>
      <div className="product-card">
        <h3>{name}</h3>
        {isAvailable ? (
          <>
            <p style={{ color: "green" }}>{formatHarga(price)}</p>
            <button onClick={onBuy}>Beli</button>
          </>
        ) : (
          <p style={{ color: "gray" }}>Stok Habis</p>
        )}
      </div>
    </>
  );
};

export default ProductCard;
