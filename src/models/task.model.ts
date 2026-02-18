export enum TaskStatus {
  Pending = 0,
  InProgress = 1,
  Done = 2
}

export interface Task {
  id: number;
  title: string;
  assignedUser: string;
  category: string;
  categoryColor: string;
  status: TaskStatus;
  createdAt: Date;
  updatedAt?: Date;
}

export interface CreateTaskDto {
  title: string;
  assignedUser: string;
  category: string;
  categoryColor: string;
}

export interface UpdateTaskStatusDto {
  status: number;
}
