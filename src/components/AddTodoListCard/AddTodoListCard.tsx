import "./AddTodoListCard.scss";

interface AddListCardProps {
  onClick: () => void;
}

export function AddTodoListCard({ onClick }: AddListCardProps) {
  return (
    <button className="add-list-card" onClick={onClick} type="button">
      <span className="plus-icon">+</span>
      <span className="label-text">Add a to-do list</span>
    </button>
  );
}
