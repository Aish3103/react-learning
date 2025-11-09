import Greet from "./Greet";
import Counter from "./counter";
import NameInput from "./NameInput";
import NameInputRef  from "./NameInputRef";
//import UserCard from "./UserCard";
function App() {
  return (
    <div>
      <Greet user="Alex" />
      <Counter />
      <NameInput />
      <NameInputRef />
      {/*<UserCard name="Aishwarya" age={22} />*/}
    </div>
  );
}

export default App;
