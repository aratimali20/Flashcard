import "./App.css";

function Card({ item, isSelected, onClick }) {
  return (
    <div
      className={isSelected ? "cardAns" : "card"}
      onClick={onClick}
    >
      <p className="card-question">
        {isSelected ? item.ans : item.qn}
      </p>
    </div>
  );
}

export default Card;