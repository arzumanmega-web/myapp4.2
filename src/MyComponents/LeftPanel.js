import React, { useState } from 'react'
import LeftItemCard from './LeftItemCard'

export default function LeftPanel(
    {
        cars,
        handleIsEdit,
        handleInputUpdate
    }) 
    {

    const [sort, setSort] = useState("default");
    const [search, setSearch] = useState("");

    const handleSortOption = (e) => {
        setSort(e.target.value);
    }

    const filteredCars = cars.filter((car) =>
        car.model.toLowerCase().includes(search.toLowerCase())
    );


    const sortedCars = filteredCars.toSorted((a, b) => {
        if (sort === "high-low") {
            return Number(b.price) - Number(a.price);
        }
        if (sort === "low-high") {
            return Number(a.price) - Number(b.price);
        }
        if (sort === "a-z") {
            return a.model.localeCompare(b.model);
        }
        if (sort === "z-a") {
            return b.model.localeCompare(a.model);
        }
        return 0;
    });

    return (
        <div className="left-panel">
            <div className="controls">
                <select 
                className="sort-select" 
                value={sort} 
                onChange={handleSortOption}>

                    <option value="default">Default</option>
                    <option value="high-low">Higher To Lower</option>
                    <option value="low-high">Lower To Higher</option>
                    <option value="a-z">A-Z</option>
                    <option value="z-a">Z-A</option>
                    
                </select>

                <input
                    type="text"
                    className="search-input"
                    placeholder="Search model..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            <div className="card-list">
                {sortedCars.map((car) => (
                    <LeftItemCard
                        key={car.id}
                        car={car}
                        handleIsEdit={handleIsEdit}
                        handleInputUpdate={handleInputUpdate}
                    />
                ))}
            </div>
        </div>
    )
}
