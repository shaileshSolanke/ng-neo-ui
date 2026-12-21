import { Component, inject } from '@angular/core';
import {
  NeoButtonComponent,
  NeoLinkComponent,
  NeoThemeService,
} from 'ng-neo-ui';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NeoButtonComponent, NeoLinkComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'demo';
  readonly themeService = inject(NeoThemeService);
}
