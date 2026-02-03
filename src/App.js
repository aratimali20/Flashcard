import { useState } from "react";
import "./App.css";
import Card from "./Card";

const itemsArray = [
  {
    id: 1,
    qn: "What is react?",
    ans: "It is library for single page application.",
  },
  {
    id: 2,
    qn: "what is state?",
    ans: "Variable upon channging it rerender the UI",
  },
  {
    id: 3,
    qn: "What is prop?",
    ans: "Read only varaible passed to child component",
  },
  { id: 4, qn: "What is redux?", 
    ans: "It is state management library" },
{
    id: 5,
    qn: "what is inheritance?",
    ans: "It is a mechanism in OOP where a class inherits properties and methods from another class.",
  },


];

function App() {
  const [selectedId, setSelectedId] = useState(null);

  function handleClick(id) {
    setSelectedId(id);
  }

  return (
    <div className="App">
      <div className="card-container">
        {itemsArray.map((item) => (
          <Card
            key={item.id}
            item={item}
            isSelected={item.id === selectedId}
            onClick={() => handleClick(item.id)}
          />
        ))}
      </div>
    </div>
  );
}

export default App;