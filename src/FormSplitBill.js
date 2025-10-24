import { useState } from "react";
import Button from "./Button";
export default function FormSplitBill({
  showformsplitbill,
  selectedfriend,
  handlebill,
}) {
  const [bill, setbill] = useState("");
  const [paidbyuser, setpaidbyuser] = useState("");
  const [whoispaying, setwhoispaying] = useState(" ");
  const calc = whoispaying === "user" ? bill - paidbyuser : -paidbyuser;

  const handlebillsubmit = (e) => {
    e.preventDefault();
    if (!bill) return 0;

    handlebill(calc);
    setbill("");
    setpaidbyuser("");
    setwhoispaying("user");
  };

  return (
    showformsplitbill && (
      <form className="form-split-bill" onSubmit={handlebillsubmit}>
        <h2>Split the bill with {selectedfriend}</h2>
        <label> 💰 Bill value</label>
        <input
          type="text"
          value={bill}
          onChange={(e) => {
            setbill(Number(e.target.value));
          }}
        />

        <label> 🙋🏻‍♂️ Your expense </label>
        <input
          type="text"
          value={paidbyuser}
          onChange={(e) => {
            setpaidbyuser(Number(e.target.value));
          }}
        />

        <label> 🙋🏿‍♂️ {selectedfriend} expense</label>
        <input type="text" disabled value={bill - paidbyuser} />

        <label> 🤑 Who is paying the bill </label>
        <select
          value={whoispaying}
          onChange={(e) => setwhoispaying(e.target.value)}
        >
          <option value="user">You</option>
          <option value="friend">{selectedfriend}</option>
        </select>
        <Button>Split bill</Button>
      </form>
    )
  );
}
