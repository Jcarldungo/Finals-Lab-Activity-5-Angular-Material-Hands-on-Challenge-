import { Component } from '@angular/core';
import { RegisterComponent } from './register/register.component';

// ── RouterOutlet removed — not used in the template ──
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RegisterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Angular-Material-Demo';
}
