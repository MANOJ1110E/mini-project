import * as todoService from "../services/todoService.js";

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function sendError(next, error) {
  next(error);
}

function ensureValidId(id) {
  if (!UUID_PATTERN.test(id)) {
    const error = new Error("Todo ID must be a valid UUID");
    error.status = 400;
    throw error;
  }
}

export async function getTodos(_request, response, next) {
  try {
    response.json({ data: await todoService.getTodos() });
  } catch (error) {
    sendError(next, error);
  }
}

export async function createTodo(request, response, next) {
  try {
    const text = request.body?.text;
    if (typeof text !== "string" || !text.trim() || text.trim().length > 160) {
      const error = new Error("Todo text must be between 1 and 160 characters");
      error.status = 400;
      throw error;
    }

    const todo = await todoService.createTodo(text);
    response.status(201).json({ data: todo });
  } catch (error) {
    sendError(next, error);
  }
}

export async function updateTodo(request, response, next) {
  try {
    ensureValidId(request.params.id);
    const { completed } = request.body ?? {};
    if (typeof completed !== "boolean") {
      const error = new Error("The completed field must be a boolean");
      error.status = 400;
      throw error;
    }

    const todo = await todoService.updateTodo(request.params.id, { completed });
    if (!todo) {
      const error = new Error("Todo not found");
      error.status = 404;
      throw error;
    }
    response.json({ data: todo });
  } catch (error) {
    sendError(next, error);
  }
}

export async function deleteTodo(request, response, next) {
  try {
    ensureValidId(request.params.id);
    const deleted = await todoService.deleteTodo(request.params.id);
    if (!deleted) {
      const error = new Error("Todo not found");
      error.status = 404;
      throw error;
    }
    response.status(204).end();
  } catch (error) {
    sendError(next, error);
  }
}

export async function clearCompletedTodos(_request, response, next) {
  try {
    const deletedCount = await todoService.clearCompletedTodos();
    response.json({ data: { deletedCount } });
  } catch (error) {
    sendError(next, error);
  }
}