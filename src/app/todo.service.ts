import { Injectable, signal } from '@angular/core';
import { Todo } from './todo.model';


@Injectable({
  providedIn: 'root'
})
export class TodoService {
  // Create a signal for managing todos state
  private todosSignal = signal<Todo[]>([
    { id: 1, title: 'Learn Angular', completed: false },
    { id: 2, title: 'Build a To-Do App', completed: false }
  ]);
  constructor() { }

  // Read
  getTodos() {
    return this.todosSignal();
  }

  // create
  addTodo(title: string) {
    const newTodo: Todo = {
      id: this.todosSignal().length + 1,
      title,
      completed: false
    };
    this.todosSignal.update(todos => [...todos, newTodo]);
  }

  toggleComplete(id: number) {
    this.todosSignal.update(todos =>
      todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }

  deleteTodo(id: number) {
    this.todosSignal.update(todos => todos.filter(todo => todo.id !== id));
  }
}