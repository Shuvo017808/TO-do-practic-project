import { useState } from "react";
import Formdata from "./formdata";

export default function Form() {
  const [input, setInput] = useState("");
  const [data, setData] = useState([]);

  function eventfire(e) {
    setInput(e.target.value);
  }

  function handlesubmit(e) {
    e.preventDefault();

    if (!input.trim()) return;

    setData(prev => [
      ...prev,
      {
        id: crypto.randomUUID(), // unique id
        text: input,
        completed: false
      }
    ]);

    setInput("");
  }

  function handledelete(id) {
    setData(prev =>
      prev.filter(item => item.id !== id)
    );
  }
  function handleToggle(id){
    setData(x => x.map(item =>  item.id === id ?{...item,completed: !item.completed}: item ))
  }

  return (
    <>
      <form onSubmit={handlesubmit}>
        <input
          type="text"
          value={input}
          onChange={eventfire}
        />
        <button>Add</button>
      </form>

      <Formdata value={data} handledelete={handledelete} handleToggle={handleToggle} />
    </>
  );
}