// LocationForm.js
import { useState } from "react";

const LocationForm = ({ addLocation }) => {
  const [name, setName] = useState("");
  const [x, setX] = useState("");
  const [y, setY] = useState("");

  const handleAdd = () => {
    if (!name || x === "" || y === "") {
      alert("Please fill all fields");
      return;
    }

    addLocation({
      name,
      x: Number(x),
      y: Number(y),
    });

    setName("");
    setX("");
    setY("");
  };

  return (
    <div>
      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="number"
        placeholder="X"
        value={x}
        onChange={(e) => setX(e.target.value)}
      />

      <input
        type="number"
        placeholder="Y"
        value={y}
        onChange={(e) => setY(e.target.value)}
      />
      <button onClick={handleAdd}>Add Location</button>
    </div>
  );
};

export default LocationForm;
