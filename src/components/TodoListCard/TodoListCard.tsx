import { useState } from "react";
import { useItems, useCreateItem, useBulkCompleteItems } from "../../hooks/useItems";
import { Item } from "../Item/Item";
import { BaseModal } from "../BaseModal/BaseModal";
import "./TodoListCard.scss";

interface TodoListCardProps {
  todoListId: number;
  title: string;
  onDeleteList: (id: number) => void;
}

export function TodoListCard({ todoListId, title, onDeleteList }: TodoListCardProps) {
  const { data: items, isLoading, isError } = useItems(todoListId);
  const createItemMutation = useCreateItem();
  const bulkCompleteMutation = useBulkCompleteItems();

  const [isAddItemOpen, setIsAddItemOpen] = useState(false);
  const [newItemName, setNewItemName] = useState("");

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemName.trim()) return;

    createItemMutation.mutate(
      { todoListId, name: newItemName.trim() },
      {
        onSuccess: () => {
          setNewItemName("");
          setIsAddItemOpen(false);
        },
      }
    );
  };

  const handleCompleteAll = () => {
    bulkCompleteMutation.mutate(todoListId);
  };

  const hasPendingItems = items?.some(item => !item.done) ?? false;

  return (
    <div className="todo-list-card">
      <header className="card-header">
        <h3 className="card-title">{title}</h3>
        <button
          className="delete-list-btn"
          onClick={() => onDeleteList(todoListId)}
          title="Delete list"
        >
          &times;
        </button>
      </header>

      <div className="items-container">
        {isLoading && <div className="empty-state">Loading items...</div>}
        {isError && <div className="empty-state">Error loading tasks.</div>}

        {!isLoading && !isError && items?.length === 0 && (
          <div className="empty-state">- No items yet -</div>
        )}

        {!isLoading && !isError && items?.map((item) => (
          <Item key={item.id} todoListId={todoListId} item={item} />
        ))}
      </div>

      <div className="card-footer-actions">
        <button
          className="add-item-trigger-btn"
          onClick={() => setIsAddItemOpen(true)}
          style={{ flex: 1 }}
        >
          <span>+</span> Add item
        </button>

        {items && items.length > 0 && (
          <button
            className="complete-all-btn"
            onClick={handleCompleteAll}
            disabled={!hasPendingItems || bulkCompleteMutation.isPending}
            title="Complete all tasks"
            style={{
              cursor: hasPendingItems ? "pointer" : "not-allowed",
              opacity: hasPendingItems ? 1 : 0.4,
            }}
          >
            ✓ All Done
          </button>
        )}
      </div>

      <BaseModal isOpen={isAddItemOpen} onClose={() => setIsAddItemOpen(false)} title={`Add Item to ${title}`}>
        <form onSubmit={handleFormSubmit} className="modal-form">
          <div className="label-div">
            <label className="label-item-name" htmlFor="item-name">Task to be done</label>
            <input
              id="item-name"
              className="item-name"
              type="text"
              placeholder="What needs to be done?"
              value={newItemName}
              onChange={(e) => setNewItemName(e.target.value)}
              autoFocus
              disabled={createItemMutation.isPending}
            />
          </div>
          <div className="btns-div">
            <button
              type="button"
              className="cancel-btn"
              onClick={() => setIsAddItemOpen(false)}
              disabled={createItemMutation.isPending}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="add-btn"
              disabled={!newItemName.trim() || createItemMutation.isPending}
            >
              {createItemMutation.isPending ? "Adding..." : "Add Task"}
            </button>
          </div>
        </form>
      </BaseModal>
    </div>
  );
}
