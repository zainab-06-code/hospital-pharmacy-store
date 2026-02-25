import React from 'react';

const MedicineCard = ({ medicine, addToCart }) => {
  return (
    <div className="card h-100 shadow-sm border-0 rounded-3">
      {/* Image Container with fixed height and fallback logic */}
      <div className="p-3 bg-white rounded-top-3">
        <img 
          src={medicine.image} 
          alt={medicine.name} 
          className="card-img-top"
          style={{ 
            height: "180px", 
            objectFit: "contain" 
          }} 
          onError={(e) => { 
            e.target.src = 'https://via.placeholder.com/200?text=Medicine+Image'; 
            console.warn(`Missing image: ${medicine.image}`);
          }}
        />
      </div>

      <div className="card-body d-flex flex-column text-center">
        <h5 className="card-title fw-bold text-dark">{medicine.name}</h5>
        <p className="card-text text-muted small flex-grow-1">
          {medicine.description}
        </p>
        
        <div className="mt-3">
          <p className="fs-5 fw-bold text-success mb-3">
            Rs. {medicine.price}
          </p>
          <button 
            className="btn btn-success w-100 fw-bold py-2 shadow-sm"
            style={{ backgroundColor: '#28a745', border: 'none' }}
            onClick={() => addToCart(medicine)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default MedicineCard;