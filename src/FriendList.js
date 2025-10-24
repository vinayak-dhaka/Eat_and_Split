import Friend from "./Friend";
export default function FriendList({
  initialFriends,
  handleselect,
  selectedfriend,
  btnstate,
}) {
  return (
    <ul className="sidebar">
      {initialFriends.map((friend) => (
        <Friend
          friend={friend}
          key={friend.id}
          handleselect={handleselect}
          selectedfriend={selectedfriend}
          btnstate={btnstate}
        />
      ))}
    </ul>
  );
}
