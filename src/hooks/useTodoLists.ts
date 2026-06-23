import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import {
  createTodoList,
  deleteTodoList,
  getTodoList,
  getTodoLists,
  updateTodoList,
} from "../api/todoList";

export function useTodoLists() {
  return useQuery({
    queryKey: ["todoLists"],
    queryFn: getTodoLists,
  });
}

export function useTodoList(id: number) {
  return useQuery({
    queryKey: ["todoLists", id],
    queryFn: () => getTodoList(id),
    enabled: id > 0,
  });
}

export function useCreateTodoList() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createTodoList,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["todoLists"],
      });
    },
  });
}

export function useUpdateTodoList() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      title,
    }: {
      id: number;
      title: string;
    }) => updateTodoList(id, title),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["todoLists"],
      });

      queryClient.invalidateQueries({
        queryKey: ["todoLists", variables.id],
      });
    },
  });
}

export function useDeleteTodoList() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteTodoList,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["todoLists"],
      });
    },
  });
}
