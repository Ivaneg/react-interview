import React, { useState } from "react";
import { BaseModal } from "../BaseModal/BaseModal";
import { useCreateTodoList } from "../../hooks/useTodoLists";

import './AddTodoListModal.scss'

interface AddTodoListModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AddTodoListModal: React.FC<AddTodoListModalProps> = ({ isOpen, onClose }) => {
  const [title, setTitle] = useState("");
  const { mutate: createTodoList, isPending } = useCreateTodoList();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    createTodoList(
      title.trim(),
      {
        onSuccess: () => {
          setTitle("");
          onClose();
        },
      }
    );
  };

  return (
    <BaseModal isOpen={isOpen} onClose={onClose} title="Create New Todo List">
      <form onSubmit={handleSubmit} className="modal-form">
        <div className="label-div">
          <label htmlFor="list-title">List Title</label>
          <input
            id="list-title"
            type="text"
            placeholder="e.g., Shopping List, Work Projects..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            autoFocus
            disabled={isPending}

          />
        </div>

        <div className="btns-div">
          <button
            type="button"
            className="cancel-btn"
            onClick={onClose}
            disabled={isPending}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="add-btn"
            disabled={!title.trim() || isPending}
          >
            {isPending ? "Creating..." : "Create List"}
          </button>
        </div>
      </form>
    </BaseModal>
  );
};
