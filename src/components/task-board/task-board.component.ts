import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CdkDragDrop, DragDropModule, moveItemInArray, transferArrayItem } from '@angular/cdk/drag-drop';
import { TaskService } from '../../services/task.service';
import { Task, TaskStatus, CreateTaskDto } from '../../models/task.model';

@Component({
  selector: 'app-task-board',
  standalone: true,
  imports: [CommonModule, FormsModule, DragDropModule],
  templateUrl: './task-board.component.html',
  styleUrls: ['./task-board.component.css']
})
export class TaskBoardComponent implements OnInit {
  allTasks: Task[] = [];
  pendingTasks: Task[] = [];
  inProgressTasks: Task[] = [];
  doneTasks: Task[] = [];

  showCreateModal = false;
  newTask: CreateTaskDto = {
    title: '',
    assignedUser: '',
    category: '',
    categoryColor: '#3B82F6'
  };

  predefinedCategories = [
    { name: 'Development', color: '#3B82F6' },
    { name: 'Design', color: '#EC4899' },
    { name: 'Testing', color: '#10B981' },
    { name: 'Documentation', color: '#F59E0B' },
    { name: 'Marketing', color: '#8B5CF6' },
    { name: 'Bug Fix', color: '#EF4444' }
  ];

  constructor(private taskService: TaskService) {}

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
          console.log('Task status updated successfully');
        },
        error: (error) => {
          console.error('Error updating task status:', error);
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

  openCreateModal(): void {
    this.showCreateModal = true;
    this.resetNewTask();
  }

  closeCreateModal(): void {
    this.showCreateModal = false;
    this.resetNewTask();
  }

  resetNewTask(): void {
    this.newTask = {
      title: '',
      assignedUser: '',
      category: '',
      categoryColor: '#3B82F6'
    };
  }

  selectCategory(category: { name: string; color: string }): void {
    this.newTask.category = category.name;
    this.newTask.categoryColor = category.color;
  }

  createTask(): void {
    if (this.newTask.title && this.newTask.assignedUser && this.newTask.category) {
      this.taskService.createTask(this.newTask).subscribe({
        next: (task) => {
          this.allTasks.unshift(task);
          this.categorizeTasks();
          this.closeCreateModal();
        },
        error: (error) => {
          console.error('Error creating task:', error);
        }
      });
    }
  }

  deleteTask(task: Task): void {
    if (confirm(`Are you sure you want to delete "${task.title}"?`)) {
      this.taskService.deleteTask(task.id).subscribe({
        next: () => {
          this.allTasks = this.allTasks.filter(t => t.id !== task.id);
          this.categorizeTasks();
        },
        error: (error) => {
          console.error('Error deleting task:', error);
        }
      });
    }
  }

  getTasksByStatus(status: TaskStatus): Task[] {
    switch (status) {
      case TaskStatus.Pending:
        return this.pendingTasks;
      case TaskStatus.InProgress:
        return this.inProgressTasks;
      case TaskStatus.Done:
        return this.doneTasks;
      default:
        return [];
    }
  }
}