import React from 'react'

export default function LeftItemCard(
    {
        car,
        handleIsEdit,
        handleInputUpdate
    }) {

    return (
        <div className="item-card">
            <div className="item-img">
                <img
                    src={car.image}
                    alt={car.model} />
            </div>

            <div
                className="item-info">

                <h4>Model: {car.model}</h4>
                <p>Vendor: {car.vendor}</p>
                <p>Price: ${car.price}</p>
                
                <button
                    onClick={() => {
                        handleIsEdit(true);
                        handleInputUpdate(car);
                    }}
                >edit
                </button>
            </div>
        </div>
    )
}
