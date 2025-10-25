import WebSocket, { WebSocketServer } from 'ws';
import { ITodo } from './models/ITodo';
import { TodoFactory } from './models/ITodo';
import { TodoStore } from './services/TodoStore';
import { TodoStoreInitializer } from './services/TodoStoreInitializer';

// Possible status values
const STATUSES = ['pending', 'in-progress', 'completed', 'on-hold', 'cancelled'];

interface TodoMessage {
  type: 'create' | 'update' | 'delete' | 'get';
  payload: Partial<ITodo>;
}

export class TodoWebSocketServer {
  private wss: WebSocketServer;
  private todoStore: TodoStore;
  private clients: Set<WebSocket>;

  constructor(port: number = 8080) {
    this.todoStore = new TodoStore();
    TodoStoreInitializer.initialize(this.todoStore);
    this.clients = new Set();
    
    this.wss = new WebSocketServer({ port }, () => {
      console.log(`WebSocket server started on port ${port}`);
    });

    this.wss.on('connection', (ws: WebSocket) => {
      this.handleConnection(ws);
    });
  }

  private handleConnection(ws: WebSocket): void {
    this.clients.add(ws);
    console.log('New client connected');

    // Send initial todo list to the new client
    this.sendInitialTodos(ws);

    ws.on('message', (message: string) => {
      this.handleMessage(ws, message);
    });

    ws.on('close', () => {
      this.clients.delete(ws);
      console.log('Client disconnected');
    });
  }

  private sendInitialTodos(ws: WebSocket): void {
    const todos = this.todoStore.getAll();
    ws.send(JSON.stringify({
      type: 'initial',
      payload: todos
    }));
  }

  private handleMessage(ws: WebSocket, messageStr: string): void {
    try {
      const message: TodoMessage = JSON.parse(messageStr);
      
      switch (message.type) {
        case 'create':
          this.handleCreate(message.payload);
          break;
        case 'update':
          this.handleUpdate(message.payload);
          break;
        case 'delete':
          this.handleDelete(message.payload);
          break;
        case 'get':
          this.handleGet(ws, message.payload);
          break;
        default:
          this.sendError(ws, 'Invalid message type');
      }
    } catch (error) {
      this.sendError(ws, 'Invalid message format');
    }
  }

  private handleCreate(payload: Partial<ITodo>): void {
    if (!payload.title) {
      return;
    }
    
    const newTodo = TodoFactory.create(payload.title, payload.description);
    this.todoStore.add(newTodo);
    this.broadcastMessage({
      type: 'create',
      payload: newTodo
    });
  }

  private handleUpdate(payload: Partial<ITodo>): void {
    if (!payload.id) {
      return;
    }
    
    const updatedTodo = this.todoStore.update(payload.id, payload);
    if (updatedTodo) {
      this.broadcastMessage({
        type: 'update',
        payload: updatedTodo
      });
    }
  }

  private handleDelete(payload: Partial<ITodo>): void {
    if (!payload.id) {
      return;
    }
    
    const deleted = this.todoStore.delete(payload.id);
    if (deleted) {
      this.broadcastMessage({
        type: 'delete',
        payload: { id: payload.id }
      });
    }
  }

  private handleGet(ws: WebSocket, payload: Partial<ITodo>): void {
    if (payload.id) {
      const todo = this.todoStore.get(payload.id);
      if (todo) {
        ws.send(JSON.stringify({
          type: 'get',
          payload: todo
        }));
      }
    } else {
      const todos = this.todoStore.getAll();
      ws.send(JSON.stringify({
        type: 'get',
        payload: todos
      }));
    }
  }

  private sendError(ws: WebSocket, message: string): void {
    ws.send(JSON.stringify({
      type: 'error',
      payload: { message }
    }));
  }

  private broadcastMessage(message: { type: string, payload: any }): void {
    const messageStr = JSON.stringify(message);
    this.clients.forEach(client => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(messageStr);
      }
    });
  }

  public close(): void {
    this.wss.close();
  }
}

// Start the server if this file is run directly
if (require.main === module) {
  new TodoWebSocketServer();
}
