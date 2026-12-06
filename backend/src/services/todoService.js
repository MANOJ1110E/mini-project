import * as todoRepository from "../repositories/todoRepository.js";

export function getTodos() {
  return todoRepository.findAll();
}

export function createTodo(text) {
  return todoRepository.insert(text.trim());
}

export function updateTodo(id, updates) {
  return todoRepository.updateById(id, updates);
}

export function deleteTodo(id) {
  return todoRepository.removeById(id);
}

export function clearCompletedTodos() {
  return todoRepository.removeCompleted();
}