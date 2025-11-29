
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-user-badge',
  standalone: true,
  template: `
    <div class="badge">
      <span class="name">{{ name }}</span>
      <span class="role">{{ role }}</span>
    </div>
  `,
  styles: [`
    .badge {
      display: inline-flex;
      flex-direction: column;
      padding: 0.5rem 0.75rem;
      border-radius: 999px;
      background: #e3f2fd;
    }

    .name {
      font-weight: 600;
    }

    .role {
      font-size: 0.8rem;
      opacity: 0.8;
    }
  `]
})
export class UserBadgeComponent {
  @Input() name = '';
  @Input() role = '';
}
