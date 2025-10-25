import { TodoStore } from './TodoStore';
import { TodoFactory } from '../models/ITodo';

describe('TodoStore', () => {
  let todoStore: TodoStore;

  beforeEach(() => {
    todoStore = new TodoStore();
  });

  test('should add a todo item', () => {
    const todo = TodoFactory.create('Test Todo');
    const addedTodo = todoStore.add(todo);
    
    expect(addedTodo).toBe(todo);
    expect(todoStore.get(todo.id)).toBe(todo);
  });

  test('should get a todo item by id', () => {
    const todo = TodoFactory.create('Test Todo');
    todoStore.add(todo);
    
    const retrievedTodo = todoStore.get(todo.id);
    expect(retrievedTodo).toBe(todo);
  });

  test('should get all todo items', () => {
    const todo1 = TodoFactory.create('Todo 1');
    const todo2 = TodoFactory.create('Todo 2');
    
    todoStore.add(todo1);
    todoStore.add(todo2);
    
    const allTodos = todoStore.getAll();
    expect(allTodos).toHaveLength(2);
    expect(allTodos).toContain(todo1);
    expect(allTodos).toContain(todo2);
  });

  test('should update a todo item', () => {
    const todo = TodoFactory.create('Original Todo');
    todoStore.add(todo);
    
    const updatedTodo = todoStore.update(todo.id, { title: 'Updated Todo' });
    
    expect(updatedTodo?.title).toBe('Updated Todo');
    expect(updatedTodo?.id).toBe(todo.id);
    expect(updatedTodo?.updatedAt).not.toBe(todo.updatedAt);
  });

  test('should delete a todo item', () => {
    const todo = TodoFactory.create('Todo to Delete');
    todoStore.add(todo);
    
    const deleted = todoStore.delete(todo.id);
    
    expect(deleted).toBe(true);
    expect(todoStore.get(todo.id)).toBeUndefined();
  });

  test('should clear all todo items', () => {
    const todo1 = TodoFactory.create('Todo 1');
    const todo2 = TodoFactory.create('Todo 2');
    
    todoStore.add(todo1);
    todoStore.add(todo2);
    
    todoStore.clear();
    
    expect(todoStore.getAll()).toHaveLength(0);
  });
});
