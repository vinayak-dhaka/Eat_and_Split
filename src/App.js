import FriendList from "./FriendList";
import { useState } from "react";
import Button from "./Button";
import FormAddFriend from "./FormAddFriend";
import FormSplitBill from "./FormSplitBill";

const initialFriends = [
  {
    id: 118836,
    name: "Clark",
    image: "https://i.pravatar.cc/48?u=118836",
    balance: -7,
  },
  {
    id: 933372,
    name: "Sarah",
    image: "https://i.pravatar.cc/48?u=933372",
    balance: 20,
  },
  {
    id: 499476,
    name: "Anthony",
    image: "https://i.pravatar.cc/48?u=499476",
    balance: 0,
  },
];

export default function App() {
  const [showfriend, setshowfriend] = useState(false);
  const [friendlist, setfriendlist] = useState(initialFriends);
  const [selectedfriend, setselectedfriend] = useState();
  const [btnstate, setbtnstate] = useState(false);
  const [showformsplitbill, selectshowformsplitbill] = useState(false);

  const handlesetshowfriend = () => {
    setshowfriend(!showfriend);
  };
  const handlefriendlist = (value) => {
    setfriendlist([...friendlist, value]);
    handlesetshowfriend();
  };
  const handleselect = (value) => {
    setselectedfriend(value.name);
    setbtnstate(!btnstate);
    selectshowformsplitbill(!showformsplitbill);
    setshowfriend(false);
  };
  const handlebill = (value) => {
    console.log(value);
    setfriendlist(
      friendlist.map((friend) =>
        friend.name === selectedfriend
          ? { ...friend, balance: friend.balance + value }
          : friend
      )
    );
    selectshowformsplitbill(false);
  };

  return (
    <div className="app">
      <div className="sidebar">
        <FriendList
          initialFriends={friendlist}
          handleselect={handleselect}
          selectedfriend={selectedfriend}
          btnstate={btnstate}
        />

        {showfriend && <FormAddFriend handlefriendlist={handlefriendlist} />}
        <Button onClick={handlesetshowfriend}>
          {showfriend ? "Close" : "Add friend"}
        </Button>
      </div>
      <FormSplitBill
        showformsplitbill={showformsplitbill}
        selectedfriend={selectedfriend}
        handlebill={handlebill}
      />
    </div>
  );
}
