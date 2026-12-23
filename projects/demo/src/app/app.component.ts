import { Component, inject } from '@angular/core';
import {
  NeoAccordionComponent,
  NeoAccordionItemComponent,
  NeoButtonComponent,
  NeoCardComponent,
  NeoCarouselComponent,
  NeoCarouselSlideComponent,
  NeoDividerComponent,
  NeoLinkComponent,
  NeoModalComponent,
  NeoSliderComponent,
  NeoTabComponent,
  NeoTabsComponent,
  NeoTextComponent,
  NeoThemeService,
} from 'ng-neo-ui';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    NeoAccordionComponent,
    NeoAccordionItemComponent,
    NeoButtonComponent,
    NeoCardComponent,
    NeoCarouselComponent,
    NeoCarouselSlideComponent,
    NeoDividerComponent,
    NeoLinkComponent,
    NeoModalComponent,
    NeoSliderComponent,
    NeoTabComponent,
    NeoTabsComponent,
    NeoTextComponent,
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
  activeSlide = 0;
  sliderValue = 50;
  readonly themeService = inject(NeoThemeService);
}
