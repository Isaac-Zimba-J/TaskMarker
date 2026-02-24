import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CdkDragDrop, DragDropModule, moveItemInArray, transferArrayItem } from '@angular/cdk/drag-drop';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatBadgeModule } from '@angular/material/badge';
import { MatTooltipModule } from '@angular/material/tooltip';
import { TaskService } from '../../services/task.service';
import { Task, TaskStatus, CreateTaskDto } from '../../models/task.model';
import { CreateTaskDialogComponent } from '../create-task-dialog/create-task-dialog.component';

@Component({
  selector: 'app-task-board',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    DragDropModule,
    MatToolbarModule,
    MatButtonModule,
    MatCardModule,
    MatChipsModule,
    MatIconModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatSnackBarModule,
    MatBadgeModule,
    MatTooltipModule
  ],
  templateUrl: './task-board.component.html',
  styleUrls: ['./task-board.component.css']
})
export class TaskBoardComponent implements OnInit {
  allTasks: Task[] = [];
  pendingTasks: Task[] = [];
  inProgressTasks: Task[] = [];
  doneTasks: Task[] = [];

  constructor(
    private taskService: TaskService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.taskService.getAllTasks().subscribe({
      next: (tasks) => {
        this.allTasks = tasks;
        this.categorizeTasks();
      },
      error: (error) => {
        console.error('Error loading tasks:', error);
        this.snackBar.open('Error loading tasks', 'Close', { duration: 3000 });
      }
    });
  }

  categorizeTasks(): void {
    this.pendingTasks = this.allTasks.filter(t => t.status === TaskStatus.Pending);
    this.inProgressTasks = this.allTasks.filter(t => t.status === TaskStatus.InProgress);
    this.doneTasks = this.allTasks.filter(t => t.status === TaskStatus.Done);
  }

  drop(event: CdkDragDrop<Task[]>, newStatus: TaskStatus): void {
    if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      const task = event.previousContainer.data[event.previousIndex];
      
      transferArrayItem(
        event.previousContainer.data,
        event.container.data,
        event.previousIndex,
        event.currentIndex
      );

      // Update task status in backend
      this.taskService.updateTaskStatus(task.id, { status: newStatus }).subscribe({
        next: () => {
          task.status = newStatus;
          this.snackBar.open('Task status updated', 'Close', { duration: 2000 });
        },
        error: (error) => {
          console.error('Error updating task status:', error);
          this.snackBar.open('Error updating task', 'Close', { duration: 3000 });
          // Revert the move on error
          transferArrayItem(
            event.container.data,
            event.previousContainer.data,
            event.currentIndex,
            event.previousIndex
          );
        }
      });
    }
  }

  openCreateDialog(): void {
    const dialogRef = this.dialog.open(CreateTaskDialogComponent, {
      width: '500px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.taskService.createTask(result).subscribe({
          next: (task) => {
            this.allTasks.unshift(task);
            this.categorizeTasks();
            this.snackBar.open('Task created successfully', 'Close', { duration: 2000 });
          },
          error: (error) => {
            console.error('Error creating task:', error);
            this.snackBar.open('Error creating task', 'Close', { duration: 3000 });
          }
        });
      }
    });
  }

  deleteTask(task: Task, event: Event): void {
    event.stopPropagation();
    
    this.taskService.deleteTask(task.id).subscribe({
      next: () => {
        this.allTasks = this.allTasks.filter(t => t.id !== task.id);
        this.categorizeTasks();
        this.snackBar.open('Task deleted', 'Close', { duration: 2000 });
      },
      error: (error) => {
        console.error('Error deleting task:', error);
        this.snackBar.open('Error deleting task', 'Close', { duration: 3000 });
      }
    });
  }

  getStatusLabel(status: TaskStatus): string {
    switch (status) {
      case TaskStatus.Pending:
        return 'Pending';
      case TaskStatus.InProgress:
        return 'In Progress';
      case TaskStatus.Done:
        return 'Done';
      default:
        return '';
    }
  }
}