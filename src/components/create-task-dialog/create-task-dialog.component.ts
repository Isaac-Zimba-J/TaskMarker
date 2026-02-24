import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { CreateTaskDto } from '../../models/task.model';

@Component({
  selector: 'app-create-task-dialog',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatChipsModule,
    MatIconModule
  ],
  templateUrl: './create-task-dialog.component.html',
  styleUrls: ['./create-task-dialog.component.css']
})
export class CreateTaskDialogComponent {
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

  constructor(public dialogRef: MatDialogRef<CreateTaskDialogComponent>) {}

  selectCategory(category: { name: string; color: string }): void {
    this.newTask.category = category.name;
    this.newTask.categoryColor = category.color;
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  onSubmit(): void {
    if (this.newTask.title && this.newTask.assignedUser && this.newTask.category) {
      this.dialogRef.close(this.newTask);
    }
  }

  isValid(): boolean {
    return !!(this.newTask.title && this.newTask.assignedUser && this.newTask.category);
  }
}