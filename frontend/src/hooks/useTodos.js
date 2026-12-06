import { useEffect, useMemo, useState } from "react";
import * as todoApi from "../api/todos.js";
import { filterTodos } from "../utils/todoHelpers.js";

function useTodos() {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState("all");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isCurrent = true;
    todoApi.getTodos()
      .then((loadedTodos) => {
        if (isCurrent) setTodos(loadedTodos);
      })
      .catch((requestError) => {
        if (isCurrent) setError(requestError.message);
      })
      .finally(() => {
        if (isCurrent) setIsLoading(false);
      });

    return () => {
      isCurrent = false;
    };
  }, []);

  const visibleTodos = useMemo(() => filterTodos(todos, filter), [todos, filter]);
  const counts = useMemo(() => ({
    all: todos.length,
    active: todos.filter((todo) => !todo.completed).length,
    completed: todos.filter((todo) => todo.completed).length,
  }), [todos]);

  async function runMutation(mutation) {
    setError("");
    try {
      await mutation();
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  function addTodo(text) {
    return runMutation(async () => {
      const todo = await todoApi.addTodo(text);
      setTodos((currentTodos) => [...currentTodos, todo]);
    });
  }

  function toggleTodo(id) {
    return runMutation(async () => {
      const currentTodo = todos.find((todo) => todo.id === id);
      if (!currentTodo) return;
      const updatedTodo = await todoApi.updateTodo(id, { completed: !currentTodo.completed });
      setTodos((currentTodos) => currentTodos.map((todo) => (
        todo.id === id ? updatedTodo : todo
      )));
    });
  }

  function deleteTodo(id) {
    return runMutation(async () => {
      await todoApi.deleteTodo(id);
      setTodos((currentTodos) => currentTodos.filter((todo) => todo.id !== id));
    });
  }

  function clearCompleted() {
    return runMutation(async () => {
      await todoApi.clearCompletedTodos();
      setTodos((currentTodos) => currentTodos.filter((todo) => !todo.completed));
    });
  }

  return {
    todos: visibleTodos,
    filter,
    setFilter,
    counts,
    isLoading,
    error,
    addTodo,
    toggleTodo,
    deleteTodo,
    clearCompleted,
  };
}

export default useTodos;