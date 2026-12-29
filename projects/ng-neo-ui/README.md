# ng-neo-ui

Neo-brutalist Angular UI component library. It has standalone components and SCSS design tokens.

Built for Angular 18.

## Install

```bash
npm install ng-neo-ui
```

## Styles

Add the library styles to your global `styles.scss`:

```scss
@use "ng-neo-ui/styles/neo";
```

If Sass cannot find the package, add `node_modules` to the style load paths in `angular.json`:

```json
"stylePreprocessorOptions": {
  "includePaths": ["node_modules"]
}
```

## Components

| Component | Import |
| --- | --- |
| Accordion | `NeoAccordionComponent`, `NeoAccordionItemComponent` |
| Button | `NeoButtonComponent` |
| Card | `NeoCardComponent` |
| Carousel | `NeoCarouselComponent`, `NeoCarouselSlideComponent` |
| Divider | `NeoDividerComponent` |
| Input | `NeoInputComponent` |
| Link | `NeoLinkComponent` |
| Loader | `NeoLoaderComponent`, `NeoLoaderService` |
| Modal | `NeoModalComponent` |
| Scroll to top | `NeoScrolltopComponent` |
| Search | `NeoSearchComponent`, `NeoSearchSuggestionComponent`, `NeoSearchEmptyComponent`, `NeoSearchSkeletonComponent`, `NeoSearchPlaceholderComponent`, `NeoSearchPlaceholderRollComponent`, `NeoSearchDropdownComponent` |
| Slider | `NeoSliderComponent` |
| Tabs | `NeoTabsComponent`, `NeoTabComponent` |
| Tooltip | `NeoTooltipDirective` |
| Theme | `NeoThemeService` |

All components are standalone. Import the component you need into your own component or module.

## Example

```ts
import { Component } from '@angular/core';
import { NeoButtonComponent, NeoTooltipDirective } from 'ng-neo-ui';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [NeoButtonComponent, NeoTooltipDirective],
  template: `
    <button neoButton neoTooltip="Hello">Click me</button>
  `,
})
export class ExampleComponent {}
```

## Theme

`NeoThemeService` switches between the `light` and `dark` themes.

## License

MIT
