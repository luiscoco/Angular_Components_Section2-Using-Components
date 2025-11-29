
import { Component } from '@angular/core';
import { UserBadgeComponent } from './user-badge.component';

@Component({
  selector: 'app-team-list',
  standalone: true,
  imports: [UserBadgeComponent],
  template: `
    <h2>Team</h2>

    <div class="team">
      <app-user-badge
        name="Irene"
        role="Team Lead">
      </app-user-badge>

      <app-user-badge
        name="Luis"
        role="Developer">
      </app-user-badge>

      <app-user-badge
        name="Alex"
        role="QA Engineer">
      </app-user-badge>
    </div>
  `,
  styles: [`
    .team {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      margin-top: 0.5rem;
    }
  `]
})
export class TeamListComponent {}
