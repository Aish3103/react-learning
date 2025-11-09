import { useRef } from "react";

function NameInputRef() {
  const nameRef = useRef(null); // reference to the input

  const handleSubmit = () => {
    const name = nameRef.current.value; // get input value directly
    alert(`Hello ${name}`);
  };

  return (
    <div>
      <input type="text" placeholder="Enter your name" ref={nameRef} />
      <button onClick={handleSubmit}>Submit</button>
    </div>
  );
}

export default NameInputRef;
