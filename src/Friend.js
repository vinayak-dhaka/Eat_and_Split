import Button from "./Button";
export default function Friend({
  friend,
  handleselect,
  selectedfriend,
  btnstate,
}) {
  const handleselectedfriend = (e) => {
    if (selectedfriend === e && btnstate) {
      return "Close";
    } else {
      return "Select";
    }
  };

  const isSelected = selectedfriend === friend.name && btnstate;

  return (
    <li
      style={{
        backgroundColor: isSelected ? "var(--color-lightest)" : "transparent",
      }}
    >
      <img src={friend.image} alt="Friend img" />
      <h3>{friend.name}</h3>
      {friend.balance < 0 && (
        <p className="red">
          {" "}
          You owe {friend.name} ${Math.abs(friend.balance)}
        </p>
      )}
      {friend.balance > 0 && (
        <p className="green">
          {" "}
          {friend.name} owe you ${friend.balance}
        </p>
      )}
      {friend.balance === 0 && <p> You and {friend.name} are even</p>}
      <Button onClick={() => handleselect(friend)}>
        {handleselectedfriend(friend.name)}
      </Button>
    </li>
  );
}
