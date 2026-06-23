import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { CompleteAllItems, createItem, deleteItem, getItem, getItems, updateItem } from "../api/items";
import { Item } from "../types/item";

interface CreateItemArgs {
  todoListId: number;
  name: string;
}

interface UpdateItemArgs {
  todoListId: number;
  itemId: number;
  name: string;
  done: boolean;
}

interface DeleteItemArgs {
  todoListId: number;
  itemId: number;
}

export function useItems(todoListId: number) {
  return useQuery({
    queryKey: ["items", todoListId],
    queryFn: () => getItems(todoListId),
  });
}

export function useItem(todoListId: number, itemId: number) {
  return useQuery({
    queryKey: ["items", todoListId, itemId],
    queryFn: () => getItem(todoListId, itemId),
    enabled: itemId > 0,
  });
}

export function useCreateItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (variables: CreateItemArgs) => createItem(variables.name, variables.todoListId),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["items", variables.todoListId],
      });
    },
  });
}

export function useUpdateItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ todoListId, itemId, name, done }: UpdateItemArgs) =>
      updateItem(todoListId, itemId, name, done),

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["items", variables.todoListId],
      });

      queryClient.invalidateQueries({
        queryKey: ["items", variables.todoListId, variables.itemId],
      });
    },
  });
}

export function useDeleteTodoItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ todoListId, itemId }: DeleteItemArgs) => deleteItem(todoListId, itemId),

    onSuccess: (_, variables) => {
      if (!variables?.todoListId) {
        console.error("Missing todoListId in mutation variables!", variables);
        return;
      }

      const cleanListId = Number(variables.todoListId);

      console.log(`Successfully deleted item. Invalidating cache for list: ["items", ${cleanListId}]`);

      queryClient.invalidateQueries({
        queryKey: ["items", cleanListId],
        exact: true
      });
    },
  });
}

export function useBulkCompleteItems() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (todoListId: number) => {
      return CompleteAllItems(todoListId);
    },
    // For this case I'm going to use an Optimistic update so after
    // we call the endpoint we try to refresh with the items in done.
    // If it were a larger application or a larger more complicated query
    // that could take more time we can use websocket to send and event when
    // it finishes.
    onMutate: async (todoListId) => {
      await queryClient.cancelQueries({ queryKey: ["items", todoListId] });

      const previousItems = queryClient.getQueryData<Item[]>(["items", todoListId]);

      if (previousItems) {
        queryClient.setQueryData<Item[]>(
          ["items", todoListId],
          previousItems.map((item) => ({ ...item, done: true }))
        );
      }

      return { previousItems };
    },
    onError: (_err, todoListId, context) => {
      if (context?.previousItems) {
        queryClient.setQueryData(["items", todoListId], context.previousItems);
      }
    },
    onSettled: (_data, _error, todoListId) => {
      queryClient.invalidateQueries({ queryKey: ["items", todoListId] });
    },
  });
}
