import { Component } from '@angular/core';
import { AddTaskComponent } from './components/add-task/add-task';
import { TaskListComponent } from './components/task-list/task-list';
import { Task } from './models/task';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    AddTaskComponent,
    TaskListComponent
  ],
  templateUrl: './app.html'
})
export class App {

  tasks: Task[] = [];

  addTask(title: string) {

    this.tasks.push({
      title,
      completed: false
    });
  }

  toggleTask(index: number) {

    this.tasks[index].completed =
      !this.tasks[index].completed;
  }

  get completedTasks(): number {

    return this.tasks.filter(
      task => task.completed
    ).length;
  }
}