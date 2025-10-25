import { ITodo } from '../models/ITodo';

export class TodoStore {
  private todos: Map<string, ITodo> = new Map();

  /**
   * Add a new todo item to the store
   * @param todo The todo item to add
   * @returns The added todo item
   */
  add(todo: ITodo): ITodo {
    this.todos.set(todo.id, todo);
    return todo;
  }

  /**
   * Get a todo item by its ID
   * @param id The ID of the todo item
   * @returns The todo item or undefined if not found
   */
  get(id: string): ITodo | undefined {
    return this.todos.get(id);
  }

  /**
   * Get all todo items
   * @returns An array of all todo items
   */
  getAll(): ITodo[] {
    return Array.from(this.todos.values());
  }

  /**
   * Update an existing todo item
   * @param id The ID of the todo item to update
   * @param updates Partial updates to apply to the todo item
   * @returns The updated todo item or undefined if not found
   */
  update(id: string, updates: Partial<Omit<ITodo, 'id' | 'createdAt'>>): ITodo | undefined {
    const existingTodo = this.todos.get(id);
    if (!existingTodo) return undefined;

    const updatedTodo = {
      ...existingTodo,
      ...updates,
      updatedAt: new Date(),
    };

    this.todos.set(id, updatedTodo);
    return updatedTodo;
  }

  /**
   * Delete a todo item
   * @param id The ID of the todo item to delete
   * @returns True if the item was deleted, false if not found
   */
  delete(id: string): boolean {
    return this.todos.delete(id);
  }

  /**
   * Clear all todo items
   */
  clear(): void {
    this.todos.clear();
  }
}
