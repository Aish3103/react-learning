import PropTypes from "prop-types";

function UserCard(props) {
  return (
    <div>
      <h2>User Name: {props.name}</h2>
      <h3>Age: {props.age}</h3>
    </div>
  );
}

// PropType Validation
UserCard.propTypes = {
  name: PropTypes.string.isRequired,
  age: PropTypes.number.isRequired,
};

export default UserCard;
