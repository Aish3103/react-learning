import { useState } from "react";

function NameInput() {
  const [name, setName] = useState("");

  const handleChange = (event) => {
    setName(event.target.value); // update state as user types
  };

  const handleSubmit = () => {
    alert(`Hello ${name}`);
  };

  return (
    <div>
      <input 
        type="text" 
        placeholder="Enter your name"
        value={name}
        onChange={handleChange}
      />

      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}

export default NameInput;
