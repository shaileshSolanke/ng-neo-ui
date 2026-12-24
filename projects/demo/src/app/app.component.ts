import { Component, inject } from '@angular/core';
import {
  NeoAccordionComponent,
  NeoAccordionItemComponent,
  NeoButtonComponent,
  NeoCardComponent,
  NeoCarouselComponent,
  NeoCarouselSlideComponent,
  NeoDividerComponent,
  NeoEmptyDirective,
  NeoLinkComponent,
  NeoModalComponent,
  NeoRollItemDirective,
  NeoSearchComponent,
  NeoSkeletonDirective,
  NeoSuggestionDirective,
  NeoSliderComponent,
  NeoTabComponent,
  NeoTabsComponent,
  NeoInputComponent,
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
    NeoEmptyDirective,
    NeoLinkComponent,
    NeoModalComponent,
    NeoRollItemDirective,
    NeoSearchComponent,
    NeoSkeletonDirective,
    NeoSuggestionDirective,
    NeoSliderComponent,
    NeoTabComponent,
    NeoTabsComponent,
    NeoInputComponent,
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
  searchValue = '';
  searchSuggestions: readonly string[] = [];
  skeletonValue = '';
  skeletonSuggestions: readonly string[] = [];
  searchLoading = false;
  readonly pokemon = ['abcdef', 'abcdefg', 'abcdefgh', 'abc', 'abcd', 'abcde'];
  readonly themeService = inject(NeoThemeService);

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
