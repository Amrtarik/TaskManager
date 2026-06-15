import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-task',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './add-task.html',
  styleUrl: './add-task.css'
})
export class AddTaskComponent {

  taskTitle = '';

  @Output()
  taskAdded = new EventEmitter<string>();

  saveTask() {

    if (!this.taskTitle.trim()) return;

    this.taskAdded.emit(this.taskTitle);

    this.taskTitle = '';
  }
}