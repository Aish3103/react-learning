function Greet(props) {
  const handleClick = () => {
    alert(`Welcome ${props.user}`);
  };

  return (
    <div>
      <h1>Hello, {props.user}!</h1>
      <button onClick={handleClick}>Click Me</button>
    </div>
  );
}

export default Greet;
