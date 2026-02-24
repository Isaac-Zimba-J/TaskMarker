# TaskMark - Task Management Application

A modern, full-stack task management application with drag-and-drop functionality, built with ASP.NET Core and Angular.

## Features

- ✨ **Drag & Drop Kanban Board** - Move tasks between Pending, In Progress, and Done columns
- 📋 **Backlog View** - See all tasks in one place with status indicators
- 🎨 **Color-Coded Categories** - Visual categorization with predefined color schemes
- 👥 **User Assignment** - Assign tasks to team members
- 🔄 **Real-time Updates** - Backend updates instantly when tasks are moved
- 📱 **Responsive Design** - Works on desktop and mobile devices
- 🎯 **Material Design UI** - Modern, polished interface using Angular Material

## Tech Stack

### Backend
- ASP.NET Core 8.0
- Entity Framework Core
- SQLite Database
- RESTful API

### Frontend
- Angular 18
- Angular Material (Material Design Components)
- Angular CDK (Drag & Drop)
- TypeScript
- Material Icons
- Roboto Font

## Project Structure

```
TaskMark/
├── Backend/
│   ├── Controllers/
│   │   └── TasksController.cs
│   ├── Data/
│   │   └── TaskMarkDbContext.cs
│   ├── DTOs/
│   │   └── TaskDtos.cs
│   ├── Models/
│   │   └── Task.cs
│   ├── Program.cs
│   ├── appsettings.json
│   └── TaskMark.csproj
└── Frontend/
    ├── src/
    │   ├── app/
    │   │   ├── components/
    │   │   │   └── task-board/
    │   │   ├── models/
    │   │   │   └── task.model.ts
    │   │   ├── services/
    │   │   │   └── task.service.ts
    │   │   ├── app.component.ts
    │   │   └── app.config.ts
    │   ├── index.html
    │   ├── main.ts
    │   └── styles.css
    ├── angular.json
    ├── package.json
    └── tsconfig.json
```

## Getting Started

### Prerequisites

- .NET 8.0 SDK
- Node.js (v18 or higher)
- Angular CLI (`npm install -g @angular/cli`)

### Backend Setup

1. Navigate to the Backend directory:
   ```bash
   cd TaskMark/Backend
   ```

2. Restore dependencies:
   ```bash
   dotnet restore
   ```

3. Run the backend:
   ```bash
   dotnet run
   ```

   The API will start at `http://localhost:5000`

### Frontend Setup

1. Navigate to the Frontend directory:
   ```bash
   cd TaskMark/Frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

   The app will open at `http://localhost:4200`

## API Endpoints

### Tasks

- `GET /api/tasks` - Get all tasks
- `GET /api/tasks/{id}` - Get a specific task
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/{id}` - Update a task
- `PATCH /api/tasks/{id}/status` - Update task status
- `DELETE /api/tasks/{id}` - Delete a task

### Request Examples

**Create Task:**
```json
POST /api/tasks
{
  "title": "Implement user authentication",
  "assignedUser": "John Doe",
  "category": "Development",
  "categoryColor": "#3B82F6"
}
```

**Update Task Status:**
```json
PATCH /api/tasks/1/status
{
  "status": 1
}
```
Status values: 0 = Pending, 1 = In Progress, 2 = Done

## Features in Detail

### Backlog View
- Displays all tasks regardless of status
- Shows category badges with custom colors
- Displays current status of each task
- Assigned user information

### Kanban Board
- Three columns: Pending, In Progress, Done
- Drag tasks between columns
- Automatic backend updates on drop
- Task count per column
- Delete tasks with confirmation

### Create Task Modal
- Material Design dialog
- Form fields with validation
- Select from predefined categories:
  - Development (Blue)
  - Design (Pink)
  - Testing (Green)
  - Documentation (Orange)
  - Marketing (Purple)
  - Bug Fix (Red)
- Visual feedback with snackbar notifications

## Database

The application uses SQLite for data persistence. The database file (`taskmark.db`) is created automatically on first run with seed data.

### Seed Data
- 3 sample tasks across different categories and statuses
- Pre-configured to demonstrate all features

## Customization

### Adding New Categories

Edit the `predefinedCategories` array in `task-board.component.ts`:

```typescript
predefinedCategories = [
  { name: 'Your Category', color: '#HEXCOLOR' },
  // ... more categories
];
```

### Changing API URL

Update the `apiUrl` in `task.service.ts`:

```typescript
private apiUrl = 'http://your-backend-url/api/tasks';
```

### Styling

Main styles are in:
- `Frontend/src/styles.css` - Global styles
- `Frontend/src/app/components/task-board/task-board.component.css` - Component styles

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- [ ] User authentication
- [ ] Task filtering and search
- [ ] Due dates and reminders
- [ ] Task priority levels
- [ ] Comments and attachments
- [ ] Activity history
- [ ] Dark mode
- [ ] Export to CSV/PDF

## License

MIT License

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## Support

For support, email support@taskmark.com or open an issue in the repository.