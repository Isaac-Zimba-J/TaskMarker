import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TaskBoardComponent } from '../components/task-board/task-board.component';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TaskBoardComponent],
  template: '<app-task-board></app-task-board>',
  styles: []
})
export class AppComponent {
  title = 'TaskMark-ui';
}
