import { useState } from "react";
import { useTodoLists, useDeleteTodoList } from "../../hooks/useTodoLists";
import { TodoListCard } from "../TodoListCard/TodoListCard";
import { AddTodoListCard } from "../AddTodoListCard/AddTodoListCard";
import { AddTodoListModal } from "../AddTodoListModal/AddTodoListModal";
import { ConfirmModal } from "../ConfirmModal/ConfirmModal";
import "./TodoListGrid.scss";

export function TodoListGrid() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [listIdToDelete, setListIdToDelete] = useState<number | null>(null);

  const { data: lists, isLoading, isError } = useTodoLists();
  const deleteListMutation = useDeleteTodoList();

  const handleDeleteList = (id: number) => {
    setListIdToDelete(id);
  };

  const handleExecuteDelete = () => {
    if (listIdToDelete !== null) {
      deleteListMutation.mutate(listIdToDelete, {
        onSuccess: () => {
          setListIdToDelete(null);
        },
      });
    }
  };

  if (isLoading) return <div className="grid-message">Loading dashboard layouts...</div>;
  if (isError) return <div className="grid-message">Failed to link data arrays to server.</div>;

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">To-Do Lists</h1>

      <div className="dashboard-grid">
        <AddTodoListCard onClick={() => setIsModalOpen(true)} />

        {lists?.map((list) => (
          <TodoListCard
            key={list.id}
            todoListId={list.id}
            title={list.name}
            onDeleteList={handleDeleteList}
          />
        ))}
      </div>

      <AddTodoListModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

      <ConfirmModal
        isOpen={listIdToDelete !== null}
        onClose={() => setListIdToDelete(null)}
        onConfirm={handleExecuteDelete}
        title="Delete Todo List"
        message="Are you sure you want to delete this entire todo list? This will remove all associated tasks permanently."
        isLoading={deleteListMutation.isPending}
      />
    </div>
  );
}
