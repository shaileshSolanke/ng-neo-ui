import { Component, inject } from '@angular/core';
import {
  NeoAccordionComponent,
  NeoAccordionItemComponent,
  NeoButtonComponent,
  NeoCardComponent,
  NeoCarouselComponent,
  NeoCarouselSlideComponent,
  NeoLinkComponent,
  NeoModalComponent,
  NeoSearchComponent,
  NeoSearchEmptyComponent,
  NeoSearchPlaceholderRollComponent,
  NeoSearchSkeletonComponent,
  NeoSearchSuggestionComponent,
  NeoSliderComponent,
  NeoTabComponent,
  NeoTabsComponent,
  NeoInputComponent,
  NeoLoaderComponent,
  NeoLoaderService,
  NeoScrolltopComponent,
  NeoThemeService,
  NeoTooltipDirective,
} from 'ng-neo-ui';
import type { NeoModalPosition } from 'ng-neo-ui';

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
      NeoLinkComponent,
    NeoModalComponent,
    NeoSearchComponent,
    NeoSearchEmptyComponent,
    NeoSearchPlaceholderRollComponent,
    NeoSearchSkeletonComponent,
    NeoSearchSuggestionComponent,
    NeoSliderComponent,
    NeoTabComponent,
    NeoTabsComponent,
    NeoInputComponent,
    NeoLoaderComponent,
    NeoScrolltopComponent,
    NeoTooltipDirective,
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
  positionModalOpen = false;
  positionModalPosition: NeoModalPosition = 'center';
  activeTab = 1;
  activeSlide = 0;
  sliderValue = 50;
  searchValue = '';
  searchSuggestions: readonly string[] = [];
  skeletonValue = '';
  skeletonSuggestions: readonly string[] = [];
  searchLoading = false;
  readonly pokemon = ['abcdef', 'abcdefg', 'abcdefgh', 'abc', 'abcd', 'abcde'];
  readonly scrollItems = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
  readonly themeService = inject(NeoThemeService);
  readonly loader = inject(NeoLoaderService);
  readonly loaderImage =
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%237d6bb3' stroke-width='2'%3E%3Cpath d='M12 3a9 9 0 1 0 9 9' stroke-linecap='round'/%3E%3C/svg%3E";
  readonly otherLoaderImage =
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23b05a9b' stroke-width='2'%3E%3Ccircle cx='12' cy='12' r='9'/%3E%3C/svg%3E";

  onSearch(value: string): void {
    this.searchSuggestions = value
      ? this.pokemon.filter((item) => item.startsWith(value))
      : [];
  }

  onSuggestionSelect(value: unknown): void {
    this.searchValue = String(value);
    this.searchSuggestions = [];
  }

  onSkeletonSearch(value: string): void {
    this.skeletonSuggestions = value
      ? this.pokemon.filter((item) => item.startsWith(value))
      : [];
  }

  onSkeletonSelect(value: unknown): void {
    this.skeletonValue = String(value);
    this.skeletonSuggestions = [];
  }
}
