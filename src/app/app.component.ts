import { Todo } from './todo.model';
import { Component, computed, OnInit, signal, OnDestroy, NgModule } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TodoService } from './todo.service';
import { from, Observable, Subject, takeUntil } from 'rxjs';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ReactiveFormsModule, FormsModule, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})

export class AppComponent {
  title = 'toDo';

  tasks: Todo[] = [];
  newTaskTitle = '';
  private _destroy$ = new Subject<void>();


  // ngOnInit(private todoService: TodoService) {


  // }

  todoDos_local: any;

  constructor(private todoService: TodoService) {
    // Subscribe to the signal
    this.tasks = this.todoService.getTodos()
  }


  addTask() {
    if (this.newTaskTitle.trim()) {
      this.todoService.addTodo(this.newTaskTitle.trim());

      this.newTaskTitle = '';  // Clear input field
    }
  }

  toggleTaskCompletion(id: number) {
    this.todoService.toggleComplete(id);
  }

  deleteTask(id: number) {
    this.todoService.deleteTodo(id);
  }



  _ngOnDestroy() {
    this._destroy$.next();
  }

}