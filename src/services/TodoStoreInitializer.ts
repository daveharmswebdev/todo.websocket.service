import { TodoStore } from './TodoStore';
import { TodoFactory } from '../models/ITodo';

export class TodoStoreInitializer {
  /**
   * Initializes the TodoStore with a set of predefined todos
   * @param todoStore The TodoStore to initialize
   */
  static initialize(todoStore: TodoStore): void {
    const initialTodos = [
      TodoFactory.create('Complete project setup', 'Finish initial configuration', 'North America'),
      TodoFactory.create('Design database schema', 'Plan out data models and relationships', 'Europe'),
      TodoFactory.create('Implement authentication', 'Add user login and registration', 'Asia'),
      TodoFactory.create('Write unit tests', 'Ensure code coverage for critical paths', 'South America'),
      TodoFactory.create('Set up CI/CD pipeline', 'Configure GitHub Actions for automated testing', 'Australia'),
      TodoFactory.create('Optimize database queries', 'Review and improve query performance', 'North America'),
      TodoFactory.create('Implement error logging', 'Add comprehensive error tracking', 'Europe'),
      TodoFactory.create('Create user dashboard', 'Design and implement main user interface', 'Asia'),
      TodoFactory.create('Security audit', 'Conduct thorough security review', 'South America'),
      TodoFactory.create('Performance testing', 'Run load and stress tests', 'Australia')
    ];

    initialTodos.forEach(todo => todoStore.add(todo));
  }
}
