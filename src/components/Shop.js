import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { depositMoney, withdrawMoney } from '../state/action-creators';

const PRODUCTS = [
  { id: 1, name: 'Running Shoes', price: 2500, category: 'Footwear' },
  { id: 2, name: 'Denim Jacket', price: 1800, category: 'Clothes' },
  { id: 3, name: 'Cotton T-Shirt', price: 700, category: 'Clothes' },
  { id: 4, name: 'Leather Wallet', price: 1200, category: 'Accessories' },
];

function Shop() {
  const dispatch = useDispatch();
  const balance = useSelector((state) => state.amount);

  return (
    <div className="container my-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Store Catalog</h2>
        <button
          className="btn btn-outline-success btn-sm"
          onClick={() => dispatch(depositMoney(1000))}
        >
          + Add ₹1,000 to Wallet
        </button>
      </div>

      <div className="row g-4">
        {PRODUCTS.map((item) => {
          const canAfford = balance >= item.price;

          return (
            <div className="col-md-3 col-sm-6" key={item.id}>
              <div className="card h-100 shadow-sm">
                <div className="card-body d-flex flex-column">
                  <span className="badge bg-secondary align-self-start mb-2">
                    {item.category}
                  </span>
                  <h5 className="card-title">{item.name}</h5>
                  <p className="card-text fs-5 fw-bold text-primary mt-auto">
                    ₹{item.price.toLocaleString()}
                  </p>

                  <div className="d-flex gap-2 mt-3">
                    <button
                      className="btn btn-primary flex-grow-1"
                      disabled={!canAfford}
                      onClick={() => dispatch(withdrawMoney(item.price))}
                    >
                      {canAfford ? 'Buy' : 'Low Balance'}
                    </button>
                    <button
                      className="btn btn-outline-danger"
                      onClick={() => dispatch(depositMoney(item.price))}
                    >
                      Return
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Shop;