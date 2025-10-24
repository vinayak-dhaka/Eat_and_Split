import { useState } from "react";
import Button from "./Button";
export default function FormAddFriend({ handlefriendlist }) {
  const [friendname, setfriendname] = useState("");
  const [image, setimageurl] = useState("https://i.pravatar.cc/48/");
  const handlesubmit = (e) => {
    e.preventDefault();
    if (!friendname || !image) {
      return;
    }
    const id = Date.now();
    let newFriend = {
      id,
      name: friendname,
      image: `${image}?=${id}`,
      balance: 0,
    };
    handlefriendlist(newFriend);

    setfriendname("");
    setimageurl("https://i.pravatar.cc/48/");
  };
  return (
    <form className="form-add-friend" onSubmit={handlesubmit}>
      <label> ✊ Friend Name </label>
      <input
        type="text"
        value={friendname}
        onChange={(e) => setfriendname(e.target.value)}
      ></input>
      <label> 🌠 Image url</label>
      <input
        type="text"
        value={image}
        onChange={(e) => setimageurl(e.target.value)}
      />
      <Button>Add</Button>
    </form>
  );
}
