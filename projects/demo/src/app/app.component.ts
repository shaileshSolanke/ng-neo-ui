import { Component, inject } from '@angular/core';
import {
  NeoButtonComponent,
  NeoCardComponent,
  NeoLinkComponent,
  NeoThemeService,
} from 'ng-neo-ui';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NeoButtonComponent, NeoCardComponent, NeoLinkComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'demo';
  cardClicks = 0;
  readonly themeService = inject(NeoThemeService);
}
