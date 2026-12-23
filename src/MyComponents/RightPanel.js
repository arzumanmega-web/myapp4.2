import React from 'react'

export default function RightPanel(
    { 
        handleInputChange, 
        handleAddCar, 
        handleUpdateCar, 
        isEdit, 
        inputChange, 
        handleDeleteCar 
    }) 
    {

    return (
        <div className="right-panel">
            <form
                className="item-form"
                onSubmit={(e) => { handleAddCar(e, inputChange) }}>

                {isEdit ? (<div className="field"><label>{`id: ${inputChange.id}`}</label></div>) : ""}

                <div className="field">
                    <label>model</label>
                    <input name="model"
                        type="text"
                        placeholder="Enter model"
                        required
                        minLength={2}
                        maxLength={50}
                        value={inputChange.model}
                        onChange={(e) => handleInputChange(e)} />
                </div>

                <div className="field">
                    <label>vendor</label>
                    <input name="vendor"
                        type="text"
                        placeholder="Enter vendor"
                        required
                        minLength={2}
                        maxLength={50}
                        value={inputChange.vendor}
                        onChange={(e) => handleInputChange(e)} />
                </div>

                <div className="field">
                    <label>price</label>
                    <input name="price"
                        type="number"
                        placeholder="Enter price"
                        required
                        min={1}
                        value={inputChange.price}
                        onChange={(e) => handleInputChange(e)} />
                </div>

                <div className="field">
                    <label>imageUrl</label>
                    <input name="image"
                        type="text"
                        placeholder="Enter image URL"
                        required
                        minLength={6}
                        maxLength={100}
                        value={inputChange.image}
                        onChange={(e) => handleInputChange(e)} />
                </div>

                <div className="form-btns">
                    {!isEdit ? (
                        <button
                            type="submit"
                            className="btn add-btn"
                        >ADD
                        </button>
                    ) : ""}

                    {isEdit ? (
                        <button
                            type="button"
                            className="btn update-btn"
                            onClick={() => { handleUpdateCar(inputChange) }}
                        >UPDATE
                        </button>
                    ) : ""}

                    {isEdit ? (
                        <button
                            type="button"
                            className="btn delete-btn"
                            onClick={() => { handleDeleteCar(inputChange.id) }}
                        >DELETE
                        </button>
                    ) : ""}
                </div>
            </form>
        </div>
    )
}
