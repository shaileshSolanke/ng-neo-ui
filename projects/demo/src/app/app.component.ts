import { Component, inject } from '@angular/core';
import {
  NeoButtonComponent,
  NeoCardComponent,
  NeoDividerComponent,
  NeoLinkComponent,
  NeoModalComponent,
  NeoTabComponent,
  NeoTabsComponent,
  NeoThemeService,
} from 'ng-neo-ui';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    NeoButtonComponent,
    NeoCardComponent,
    NeoDividerComponent,
    NeoLinkComponent,
    NeoModalComponent,
    NeoTabComponent,
    NeoTabsComponent,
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
  activeTab = 1;
  readonly themeService = inject(NeoThemeService);
}
