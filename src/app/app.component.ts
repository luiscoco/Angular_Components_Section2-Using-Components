
import { Component } from '@angular/core';
import { TeamListComponent } from './team-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TeamListComponent],
  template: `
    <div class="page">
      <header class="topbar">
        <h1>Section 2 - Using Components</h1>
        <p>Demonstrates importing a child component and showing it in the template.</p>
      </header>

      <main class="content">
        <section class="section">
          <h2>2.1 Imports in the decorator</h2>
          <p>The TeamListComponent imports and uses UserBadgeComponent.</p>
          <app-team-list></app-team-list>
        </section>

        <section class="section">
          <h2>2.2 Showing components in a template</h2>
          <p>The root component displays TeamListComponent using its selector.</p>
          <pre>
&lt;app-team-list&gt;&lt;/app-team-list&gt;
          </pre>
        </section>
      </main>
    </div>
  `,
  styles: [`
    .page {
      min-height: 100vh;
      background: #f3f4f6;
    }

    .topbar {
      padding: 1rem 1.5rem;
      background: #111827;
      color: #f9fafb;
    }

    .content {
      padding: 1.5rem;
      max-width: 900px;
      margin: 0 auto;
    }

    .section {
      background: #ffffff;
      border-radius: 0.75rem;
      padding: 1.25rem 1.5rem;
      margin-bottom: 1.25rem;
      box-shadow: 0 1px 3px rgba(0,0,0,0.08);
    }

    pre {
      background: #111827;
      color: #e5e7eb;
      padding: 0.75rem;
      border-radius: 0.5rem;
      overflow-x: auto;
      font-size: 0.85rem;
    }
  `]
})
export class AppComponent {}
