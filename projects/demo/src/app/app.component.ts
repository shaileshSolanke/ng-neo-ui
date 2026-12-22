import { Component, inject } from '@angular/core';
import {
  NeoButtonComponent,
  NeoCardComponent,
  NeoLinkComponent,
  NeoModalComponent,
  NeoThemeService,
} from 'ng-neo-ui';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    NeoButtonComponent,
    NeoCardComponent,
    NeoLinkComponent,
    NeoModalComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'demo';
  cardClicks = 0;
  basicModalOpen = false;
  slotModalOpen = false;
  strictModalOpen = false;
  styleModalOpen = false;
  readonly themeService = inject(NeoThemeService);
}
