import React, { useRef, useState } from 'react'
import LeftPanel from './MyComponents/LeftPanel'
import RightPanel from './MyComponents/RightPanel'
import { useImmer } from 'use-immer';


export default function App() {
  
  const [cars, setCars] = useImmer([]);

  const nextId = useRef(1);

  const [isEdit, setIsEdit] = useState(false);

  const defaultInput = {
    id: "",
    model: "",
    vendor: "",
    price: "",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcu1L82hGFaoBM3yVV9-cS9jTjsn-IgeUA6kEMAW7-AA&s=10"
  }

  const [inputChange, setInputChange] = useImmer(defaultInput);

  const handleIsEdit = (bool) => {
    setIsEdit(bool);
  }


  const handleInputChange = (e) => {
    setInputChange((draft) => {
      draft[e.target.name] = e.target.value;
    });
  };


  const handleInputUpdate = (car) => {
    setInputChange((draft) => {
      draft.id = car.id;
      draft.model = car.model;
      draft.vendor = car.vendor;
      draft.price = car.price;
      draft.image = car.image;
    });
  };


  const handleAddCar = (e, car) => {
    e.preventDefault();
    setCars((draft) => {
      draft.push(
        {
          id: nextId.current++,
          model: car.model,
          vendor: car.vendor,
          price: car.price,
          image: car.image
        }
      )
    });
    setInputChange(defaultInput);
  };


  const handleDeleteCar = (id) => {
    console.log(id);
    setCars((draft) => draft.filter((car) => car.id !== id));
    setIsEdit(false);
    setInputChange(defaultInput);
  };

  const handleUpdateCar = (Acar) => {
    setCars((draft) => {
      const car = draft.find((item) => item.id === Acar.id);
      if (car) {
        car.model = Acar.model;
        car.vendor = Acar.vendor;
        car.price = Acar.price;
        car.image = Acar.image;
      }
    });
    setIsEdit(false);
    setInputChange(defaultInput);
  };


  return (
    <div className="page">

      <LeftPanel
        cars={cars}
        handleIsEdit={handleIsEdit}
        handleInputUpdate={handleInputUpdate} />

      <div
        className="divider"
      ></div>

      <RightPanel
        handleInputChange={handleInputChange}
        handleAddCar={handleAddCar}
        handleUpdateCar={handleUpdateCar}
        isEdit={isEdit}
        inputChange={inputChange}
        handleDeleteCar={handleDeleteCar} />

    </div>
  )
}
