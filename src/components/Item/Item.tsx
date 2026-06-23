import { useState } from "react";
import { useUpdateItem, useDeleteTodoItem } from "../../hooks/useItems";
import { ConfirmModal } from "../ConfirmModal/ConfirmModal";
import "./Item.scss";

interface TodoItemProps {
  todoListId: number;
  item: {
    id: number;
    name: string;
    done: boolean;
  };
}

export function Item({ todoListId, item }: TodoItemProps) {
  const updateItemMutation = useUpdateItem();
  const deleteItemMutation = useDeleteTodoItem();

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const handleToggleCheck = () => {
    updateItemMutation.mutate({
      todoListId,
      itemId: item.id,
      name: item.name,
      done: !item.done,
    });
  };

  const handleDeleteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsDeleteOpen(true);
  };

  const handleExecuteDelete = () => {
    deleteItemMutation.mutate({
      todoListId,
      itemId: item.id,
    }, {
      onSuccess: () => {
        setIsDeleteOpen(false);
      }
    });
  };

  return (
    <div className={`todo-item-row ${item.done ? "is-completed" : ""}`}>
      <label className="item-left-content" htmlFor={`todo-check-${item.id}`}>
        <input
          type="checkbox"
          id={`todo-check-${item.id}`}
          className="todo-checkbox"
          checked={item.done}
          onChange={handleToggleCheck}
          disabled={updateItemMutation.isPending}
        />
        <span className="todo-text">{item.name}</span>
      </label>

      <button
        className="delete-item-btn"
        onClick={handleDeleteClick}
        disabled={deleteItemMutation.isPending}
        title="Delete item"
      >
        &times;
      </button>

      <ConfirmModal
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={handleExecuteDelete}
        title="Delete Task"
        message={`Are you sure you want to remove "${item.name}" from this list?`}
        isLoading={deleteItemMutation.isPending}
      />
    </div>
  );
}
