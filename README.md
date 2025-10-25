# Todo Websocket Service

This service exists as a learning project.  Ultimately it will serve a VUE client.  

It will not interact with a db.  At least not during this interation.  It will create 100 Todos in memory.

```typescript
export interface Todo {
  id: number;
  title: string;
  region: string;
  description: string;
  status: 'pending' | 'in-progress' | 'completed';
  priority: 'low' | 'medium' | 'high';
  dueDate: string;
  createdAt: string;
}
```

The ids will be fixed, as well as the region.  There will be 5 regions and the todos will be initially randomly distributed into those regions.  CreatedAt will also be fixed.

Because this is a websocket app and I want to see instant updates.  I want the todo app to randomly update the non-fixed attributes.
