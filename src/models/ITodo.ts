import { v4 as uuidv4 } from 'uuid';

export interface ITodo {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  createdAt: Date;
  updatedAt: Date;
  region?: string;
  status?: string;
}

export class TodoFactory {
  /**
   * Creates a new todo item
   * @param title The title of the todo item
   * @param description Optional description of the todo item
   * @param region Optional region of the todo item
   * @param status Optional status of the todo item
   * @returns A new todo item
   */
  static create(title: string, description?: string, region?: string, status: string = 'pending'): ITodo {
    const now = new Date();
    return {
      id: uuidv4(),
      title,
      description: description || '',
      completed: false,
      createdAt: now,
      updatedAt: now,
      region,
      status,
    };
  }

  /**
   * Updates an existing todo item
   * @param todo The existing todo item to update
   * @param updates Partial updates to apply to the todo item
   * @returns The updated todo item
   */
  static update(todo: ITodo, updates: Partial<Omit<ITodo, 'id' | 'createdAt'>>): ITodo {
    return {
      ...todo,
      ...updates,
      updatedAt: new Date(),
    };
  }
}
