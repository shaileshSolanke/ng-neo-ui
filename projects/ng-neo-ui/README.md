# ng-neo-ui

Neo-brutalist Angular UI component library. It has standalone components, global SCSS design tokens, a theme service and responsive component sizing.

Built for Angular 18 (`@angular/core` and `@angular/common` `^18.2.0`).

## Table of contents

1. [Install and setup](#install-and-setup)
2. [Quick start example](#quick-start-example)
3. [Package layout and entry points](#package-layout-and-entry-points)
4. [Styles architecture](#styles-architecture)
5. [Fonts](#fonts)
6. [Design tokens](#design-tokens)
7. [Reset and base styles](#reset-and-base-styles)
8. [Attribute styles: size, radius, padding](#attribute-styles-size-radius-padding)
9. [Utilities](#utilities)
10. [Motion and animations](#motion-and-animations)
11. [Global default responsive sizing](#global-default-responsive-sizing)
12. [Theme service](#theme-service)
13. [Common props and exceptions](#common-props-and-exceptions)
14. [Components](#components)
    - [Button (`button[neoButton]`)](#button-buttonneobutton)
    - [Input (`neo-input`)](#input-neo-input)
    - [Search (`neo-search`)](#search-neo-search)
    - [Slider (`neo-slider`)](#slider-neo-slider)
    - [Link (`a[neoLink]`)](#link-aneolink)
    - [Card (`neo-card`)](#card-neo-card)
    - [Modal (`neo-modal`)](#modal-neo-modal)
    - [Accordion (`neo-accordion`)](#accordion-neo-accordion)
    - [Tabs (`neo-tabs`)](#tabs-neo-tabs)
    - [Carousel (`neo-carousel`)](#carousel-neo-carousel)
    - [Loader (`neo-loader`) and `NeoLoaderService`](#loader-neo-loader-and-neoloaderservice)
    - [Scroll top (`neo-scrolltop`)](#scroll-top-neo-scrolltop)
    - [Tooltip (`neoTooltip`)](#tooltip-neotooltip)
    - [Mask (`neo-mask`)](#mask-neo-mask)
15. [Core directives](#core-directives)
16. [Services](#services)
17. [How to override everything](#how-to-override-everything)
18. [Exceptions and known details](#exceptions-and-known-details)
19. [License](#license)

## Install and setup

```bash
npm install ng-neo-ui
```

### Add the global styles

Add the library styles once in your global `styles.scss`:

```scss
@use "ng-neo-ui/styles/neo";
```

If Sass cannot find the package, add `node_modules` to the style load paths in `angular.json`:

```json
"stylePreprocessorOptions": {
  "includePaths": ["node_modules"]
}
```

The global stylesheet contains fonts, tokens, reset, base styles, attribute styles, global keyframes, global component styles and utilities. Components also carry their own encapsulated SCSS.

### Set the page font and colors (recommended)

The library does not style `body`. Add this to your global styles:

```scss
html,
body {
  min-height: 100%;
}

body {
  margin: 0;
  color: var(--neo-color-text);
  background-color: var(--neo-color-background);
  font-family: var(--neo-font-family);
  font-weight: 400;
  -webkit-font-smoothing: antialiased;
}
```

### Standalone components only

Every public directive and component is `standalone: true`. Import what you need into your standalone component or into an `NgModule` imports array.

## Quick start example

```ts
import { Component, inject } from '@angular/core';
import {
  NeoButtonComponent,
  NeoLoaderComponent,
  NeoLoaderService,
  NeoThemeService,
  NeoTooltipDirective,
} from 'ng-neo-ui';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [
    NeoButtonComponent,
    NeoLoaderComponent,
    NeoTooltipDirective,
  ],
  template: `
    <neo-loader />

    <button neoButton neoTooltip="Hello" (click)="loader.show({ text: 'Loading...' })">
      Click me
    </button>

    <button neoButton variant="ghost" (click)="theme.toggle()">
      Toggle theme
    </button>
  `,
})
export class ExampleComponent {
  readonly loader = inject(NeoLoaderService);
  readonly theme = inject(NeoThemeService);
}
```

## Package layout and entry points

### Main entry point

```ts
import { NeoButtonComponent, NeoThemeService, type NeoSize } from 'ng-neo-ui';
```

`ng-neo-ui` re-exports all entry points:

| Entry point | Content |
| --- | --- |
| `ng-neo-ui/core` | Types, directives, config, services |
| `ng-neo-ui/neo-accordion` | Accordion family |
| `ng-neo-ui/neo-button` | Button |
| `ng-neo-ui/neo-card` | Card family |
| `ng-neo-ui/neo-carousel` | Carousel family |
| `ng-neo-ui/neo-input` | Input |
| `ng-neo-ui/neo-link` | Link |
| `ng-neo-ui/neo-loader` | Loader family and loader service re-export |
| `ng-neo-ui/neo-modal` | Modal family |
| `ng-neo-ui/neo-scrolltop` | Scroll top |
| `ng-neo-ui/neo-search` | Search family |
| `ng-neo-ui/neo-slider` | Slider |
| `ng-neo-ui/neo-tabs` | Tabs family |
| `ng-neo-ui/neo-tooltip` | Tooltip directive |
| `ng-neo-ui/shared` | Mask |
| `ng-neo-ui/styles/*` | SCSS files (`neo`, `fonts`, `tokens`, `reset`, `base`, `attributes`, `animations`, `components`, `utilities`, `motion`) |

### Component name aliases

Every component has a short alias without the `Component` or `Directive` suffix:

| Full name | Alias |
| --- | --- |
| `NeoAccordionComponent` | `NeoAccordion` |
| `NeoAccordionItemComponent` | `NeoAccordionItem` |
| `NeoAccordionContentComponent` | `NeoAccordionContent` |
| `NeoButtonComponent` | `NeoButton` |
| `NeoCardComponent` | `NeoCard` |
| `NeoCardHeaderComponent` | `NeoCardHeader` |
| `NeoCardBodyComponent` | `NeoCardBody` |
| `NeoCardFooterComponent` | `NeoCardFooter` |
| `NeoCarouselComponent` | `NeoCarousel` |
| `NeoCarouselSlideComponent` | `NeoCarouselSlide` |
| `NeoCarouselControlsComponent` | `NeoCarouselControls` |
| `NeoCarouselIndicatorComponent` | `NeoCarouselIndicator` |
| `NeoInputComponent` | `NeoInput` |
| `NeoLinkComponent` | `NeoLink` |
| `NeoLoaderComponent` | `NeoLoader` |
| `NeoLoaderContentComponent` | `NeoLoaderContent` |
| `NeoLoaderImgComponent` | `NeoLoaderImg` |
| `NeoLoaderTextComponent` | `NeoLoaderText` |
| `NeoModalComponent` | `NeoModal` |
| `NeoModalHeaderComponent` | `NeoModalHeader` |
| `NeoModalBodyComponent` | `NeoModalBody` |
| `NeoModalFooterComponent` | `NeoModalFooter` |
| `NeoScrolltopComponent` | `NeoScrolltop` |
| `NeoSearchComponent` | `NeoSearch` |
| `NeoSearchDropdownComponent` | `NeoSearchDropdown` |
| `NeoSearchEmptyComponent` | `NeoSearchEmpty` |
| `NeoSearchPlaceholderComponent` | `NeoSearchPlaceholder` |
| `NeoSearchPlaceholderRollComponent` | `NeoSearchPlaceholderRoll` |
| `NeoSearchSkeletonComponent` | `NeoSearchSkeleton` |
| `NeoSearchSuggestionComponent` | `NeoSearchSuggestion` |
| `NeoSliderComponent` | `NeoSlider` |
| `NeoTabsComponent` | `NeoTabs` |
| `NeoTabComponent` | `NeoTab` |
| `NeoTabListComponent` | `NeoTabList` |
| `NeoTabBodyComponent` | `NeoTabBody` |
| `NeoTooltipDirective` | `NeoTooltip` |
| `NeoMaskComponent` | `NeoMask` |

### Core exports

```ts
import {
  // Types
  type NeoBreakpoint,
  type NeoButtonVariant,
  type NeoContainerPadding,
  type NeoFullRadius,
  type NeoLinkVariant,
  type NeoModalPosition,
  type NeoPadding,
  type NeoRadius,
  type NeoResponsiveSizeOptions,
  type NeoScrolltopBehavior,
  type NeoScrolltopPosition,
  type NeoScrolltopTarget,
  type NeoSize,
  type NeoStyle,
  type NeoStyleClass,
  type NeoTheme,
  type NeoTooltipPosition,
  type NeoTooltipTrigger,
  type NeoComponentName,
  // Directives and tokens
  NEO_COMPONENT,
  NeoComponentDirective,
  NeoHostDirective,
  NeoInputBaseDirective,
  // Config
  NEO_BREAKPOINTS,
  NEO_DEFAULT_RESPONSIVE_SIZE_OPTIONS,
  NEO_RESPONSIVE_SIZE_DEFAULTS,
  // Services
  NeoLoaderService,
  type NeoLoaderOptions,
  NeoViewportService,
  NeoThemeService,
} from 'ng-neo-ui/core';
```

Note: `NeoPadding` is exported, but no component input uses it in this version. Container padding inputs use `NeoContainerPadding` (`none | md | lg`).

## Styles architecture

### Import order

`styles/neo.scss` is the public style entry point. The order is fixed because later rules depend on earlier ones:

```scss
@use "fonts";      /* Space Mono @font-face */
@use "tokens";     /* CSS custom properties */
@use "reset";      /* margin and padding reset */
@use "base";       /* .neo-component and shared state styles */
@use "attributes"; /* data-radius, data-size, data-padding */
@use "animations"; /* shared global keyframes */
@use "components"; /* styles for body-level nodes: tooltip, highlight, icon button */
@use "utilities";  /* .neo-flex, .neo-gap-*, text helpers */
```

Do not change this order unless you understand the cascade. Utilities come last so they can override earlier global rules with the same specificity.

### Layers

| Layer | File | Purpose |
| --- | --- | --- |
| Fonts | `styles/_fonts.scss` | Bundles Space Mono `400` and `700` WOFF2, no CDN request |
| Tokens | `styles/_tokens.scss` | All CSS custom properties (`--neo-*`) and theme colors |
| Reset | `styles/_reset.scss` | Sets `* { margin: 0; padding: 0; }` globally |
| Base | `styles/_base.scss` | `.neo-component`, `.neo-border-shadow`, `.neo-clickable`, states, scrollbar |
| Attributes | `styles/_attributes.scss` | Maps `data-radius`, `data-size`, `data-padding` attributes to tokens |
| Animations | `styles/_animations.scss` | Global keyframes for search, input blink, roll, tooltip |
| Components | `styles/_components.scss` | Global node styles: tooltip bubble, icon button media, search highlight |
| Utilities | `styles/_utilities.scss` | Flex, display, spacing, text, width and margin helper classes |
| Motion | `styles/_motion.scss` | SCSS variables and mixins for shared enter/exit animations (not a global rule sheet) |

Every component also has its own SCSS file for layout and state rules that belong to that component.

### Reset warning

`_reset.scss` applies `* { padding: 0; margin: 0; }`. This affects your whole application. If you need different reset behavior, override it in your global styles after the import.

## Fonts

The library bundles **Space Mono** as local WOFF2 files in `styles/fonts/`:

- `space-mono-400.woff2` with `font-weight: 400`
- `space-mono-700.woff2` with `font-weight: 700`

Both `@font-face` rules:

- use `font-family: "Space Mono"`
- use `font-style: normal`
- use `font-display: swap`
- use a Latin Basic + Latin-1 Supplement + some punctuation/symbol `unicode-range` (characters outside that range use the fallback font)

No CDN request is made. The default font stack token is:

```css
--neo-font-family: "Space Mono", monospace;
```

All components inherit the font from `--neo-font-family` (`.neo-component` and component rules use it).

### Font weights

Only two weights are bundled:

- `--neo-font-weight-normal: 400`
- `--neo-font-weight-bold: 700`

The `font-weight: 600` or `800` values are not bundled. If you use them, the browser picks the nearest available weight.

### How to override the font

Option 1: change only the font family. Keep the bundled files, use another family name in the stack:

```scss
@use "ng-neo-ui/styles/neo";

:root {
  --neo-font-family: "Inter", "Space Mono", monospace;
}
```

Option 2: load your own font file and use it everywhere:

```scss
@use "ng-neo-ui/styles/neo";

@font-face {
  font-family: "My Font";
  src: url("./assets/my-font.woff2") format("woff2");
  font-weight: 400;
  font-display: swap;
}

:root {
  --neo-font-family: "My Font", monospace;
}
```

Option 3: change only one scope (for example a subtree):

```scss
.my-scope {
  --neo-font-family: "My Font", monospace;
}
```

The font family token is used by `.neo-component`, the slider host, tooltip bubble, search input and dropdown, and all component rules that inherit from these. If you replace the font, check these components in your app:

- Button, Link, Card, Modal, Accordion, Tabs, Carousel — inherit `.neo-component` font.
- Input and Search — input and dropdown set the font explicitly to `var(--neo-font-family)`.
- Slider — host sets `font-family: var(--neo-font-family)`.
- Tooltip bubble — sets `font-family: var(--neo-font-family)`.

If you want the bundled Space Mono files to use a different family name, copy the `@font-face` rules and change both `font-family` values and the `--neo-font-family` token.

If the font files do not load at runtime (custom output paths, CSS-in-JS pipelines, etc.), copy the two `.woff2` files into your `assets` folder and define your own `@font-face` rules. Or override `--neo-font-family` with a web-safe fallback stack.

## Design tokens

All tokens are CSS custom properties defined in `:root` by `styles/_tokens.scss`. Override them in your global stylesheet after the library import.

### Motion

| Token | Default | Use |
| --- | --- | --- |
| `--neo-transition` | `120ms ease` | Transition for transform and box-shadow in `.neo-component`, inputs, slider thumb |

### Borders

| Token | Default | Use |
| --- | --- | --- |
| `--neo-border-width` | `2px` | Border thickness |
| `--neo-border-style` | `solid` | Border style |
| `--neo-border-color` | `var(--neo-color-border)` | Border color |
| `--neo-border` | `width style color` | Shorthand used by `.neo-border-shadow` and dividers |

### Raw colors

These raw colors are defined in `:root` and are shared by themes:

| Token | Value |
| --- | --- |
| `--caribbean-green` | `#06d6a0` |
| `--arty-click-amber` | `#ffbe0b` |
| `--mandy` | `#ef476f` |
| `--dodger-blue` | `#3a86ff` |

Semantic color tokens map to them (in the light/root block):

| Token | Value |
| --- | --- |
| `--neo-color-success` | `var(--caribbean-green)` |
| `--neo-color-warning` | `var(--arty-click-amber)` |
| `--neo-color-danger` | `var(--mandy)` |
| `--neo-color-info` | `var(--dodger-blue)` |

These semantic colors are set in `:root, [data-neo-theme="light"]`. The dark theme block does not override them, so they stay the same in both themes.

### Radius

| Token | Value |
| --- | --- |
| `--neo-radius-none` | `0px` |
| `--neo-radius-sm` | `4px` |
| `--neo-radius-md` | `8px` |
| `--neo-radius-lg` | `12px` |
| `--neo-radius-xl` | `16px` |
| `--neo-radius-2xl` | `20px` |
| `--neo-radius-full` | `9999px` |

### Shadows

| Token | Default |
| --- | --- |
| `--neo-shadow` | `4px 4px 0px var(--neo-color-shadow)` |
| `--neo-shadow-hover` | `2px 2px 0px var(--neo-color-shadow)` |
| `--neo-shadow-active` | `0px 0px 0px var(--neo-color-shadow)` |

The shadow color uses `--neo-color-shadow`, which is `#313127` in light and `#fafafa` in dark.

### Spacing

The spacing scale is relative to the element font size (`em`), so spacing scales with `size`.

| Token | Value |
| --- | --- |
| `--neo-spacing-0` | `0` |
| `--neo-spacing-1` | `0.25em` |
| `--neo-spacing-2` | `0.5em` |
| `--neo-spacing-3` | `0.75em` |
| `--neo-spacing-4` | `1em` |
| `--neo-spacing-5` | `1.25em` |
| `--neo-spacing-6` | `1.5em` |

Note: `--neo-spacing-5` exists, but there is no `.neo-gap-5` utility class.

### Focus ring

| Token | Default | Use |
| --- | --- | --- |
| `--neo-focus-outline-width` | `2px` | Outline width |
| `--neo-focus-outline-color` | `var(--neo-color-text)` | Outline color |
| `--neo-focus-outline-offset` | `2px` | Outline offset |

The ring shows on `.neo-clickable:focus-visible`. Inputs and search fields use their border and shadow for focus instead and remove the native outline.

### Disabled and press tokens

| Token | Default | Use |
| --- | --- | --- |
| `--neo-disabled-opacity` | `0.5` | Opacity for disabled components |
| `--neo-press-offset-hover` | `1px` | Translate on hover; matched to shadow change |
| `--neo-press-offset-active` | `2px` | Translate on active press |

The loading disabled button uses a fixed opacity of `0.75`, not `--neo-disabled-opacity`.

### Typography

| Token | Default |
| --- | --- |
| `--neo-font-family` | `"Space Mono", monospace` |
| `--neo-component-font-size-xs` | `12px` |
| `--neo-component-font-size-sm` | `14px` |
| `--neo-component-font-size-md` | `16px` |
| `--neo-component-font-size-lg` | `18px` |
| `--neo-component-font-size-xl` | `20px` |
| `--neo-font-weight-normal` | `400` |
| `--neo-font-weight-bold` | `700` |
| `--neo-line-height-normal` | `normal` |

### Scrollbar

| Token | Default | Use |
| --- | --- | --- |
| `--neo-scrollbar-size` | `4px` | Width and height of scrollbars |
| `--neo-scrollbar-track-color` | `var(--neo-color-background)` | Track color |
| `--neo-scrollbar-thumb-color` | `var(--neo-color-text)` | Thumb color |

### Theme color tokens

Light theme is the default on `:root` and on `[data-neo-theme="light"]`.

| Token | Light | Dark | Notes |
| --- | --- | --- | --- |
| `--neo-color-white` | `#ffffff` | `#ffffff` (inherited) | Not overridden in dark |
| `--neo-color-background` | `#ffffff` | `#262626` | Page background |
| `--neo-color-surface` | `#ffffff` | `#262626` | Component surface |
| `--neo-color-surface-secondary` | `#f5f5f5` | `#333333` | Disabled/readonly inputs, suggestion hover |
| `--neo-color-text` | `#313127` | `#fafafa` | Main text |
| `--neo-color-text-muted` | `#919185` | `#a3a3a3` | Placeholder, subheader, muted helper text |
| `--neo-color-varient-text` | `#ffffff` | `#ffffff` (inherited) | Text on success/warning/danger/info buttons. Spelling is `varient` in the source; keep it as is to override. |
| `--neo-color-border` | `#313127` | `#fafafa` | Border color |
| `--neo-color-shadow` | `#313127` | `#fafafa` | Hard shadow color |
| `--neo-color-success` | `#06d6a0` | same | Set in root/light block only |
| `--neo-color-warning` | `#ffbe0b` | same | Set in root/light block only |
| `--neo-color-danger` | `#ef476f` | same | Set in root/light block only |
| `--neo-color-info` | `#3a86ff` | same | Set in root/light block only |

The dark block sets only `background`, `surface`, `surface-secondary`, `text`, `text-muted`, `border` and `shadow`. All other tokens are inherited from `:root`.

### Component-specific local variables

These variables are set by components and can be overridden on the component element or in global CSS:

| Variable | Set by | Default | Purpose |
| --- | --- | --- | --- |
| `--neo-mask-color` | Any mask (used by modal, search, loader) | `rgb(0 0 0 / 0.35)` | Mask background |
| `--neo-slider-radius` | `neo-slider` host from `radius` input | `var(--neo-radius-md)` | Slider track and thumb radius |
| `--neo-slider-progress` | Slider input from `value` | `0%` | Filled part of the track |
| `--neo-scrolltop-offset` | `neo-scrolltop` host from `offset` input | `var(--neo-spacing-6, 1.5em)` | Distance from screen edges |

## Reset and base styles

### Reset

```css
* {
  padding: 0;
  margin: 0;
}
```

### `.neo-component`

Every neo component gets the base class `neo-component` (added by `NeoComponentDirective`), with one exception: the `neo-modal` host does not get it; its inner `.neo-modal-dialog` does.

```css
.neo-component {
  font-family: var(--neo-font-family);
  line-height: var(--neo-line-height-normal);
  -webkit-font-smoothing: antialiased;
  transition:
    transform var(--neo-transition),
    box-shadow var(--neo-transition);
}
```

With `prefers-reduced-motion: reduce`, the transition is removed.

### `.neo-border-shadow`

```css
.neo-border-shadow {
  border: var(--neo-border);
  box-shadow: var(--neo-shadow);
}
```

Used by: button, input, search, slider (inner range input), card, accordion item, modal dialog, loader content panel.

Not used by: link, card parts, modal parts, tabs, tab list, tab body, carousel, carousel parts, accordion, accordion content, loader root, loader text, scrolltop root, tooltip, mask.

### `.neo-clickable`

```css
.neo-clickable {
  cursor: pointer;
}
```

Used by: button, link, clickable card, accordion trigger is a native button, inner tab buttons are buttons, search suggestion buttons get `neo-cursor-pointer` utility.

### Focus ring

```css
.neo-clickable:focus-visible {
  outline: var(--neo-focus-outline-width) solid var(--neo-focus-outline-color);
  outline-offset: var(--neo-focus-outline-offset);
}
```

### Disabled state

```css
.neo-component:disabled,
.neo-component[aria-disabled="true"] {
  opacity: var(--neo-disabled-opacity);
  cursor: not-allowed;
}
```

### Hover and active press

Only elements that have both `.neo-clickable` and `.neo-border-shadow` move. The active state moves more and removes the shadow.

```css
:where(.neo-clickable.neo-border-shadow):hover:not(:disabled):not([aria-disabled="true"]) {
  transform: translate(var(--neo-press-offset-hover), var(--neo-press-offset-hover));
  box-shadow: var(--neo-shadow-hover);
}

:where(.neo-clickable.neo-border-shadow):active:not(:disabled):not([aria-disabled="true"]) {
  transform: translate(var(--neo-press-offset-active), var(--neo-press-offset-active));
  box-shadow: var(--neo-shadow-active);
}
```

Exceptions:

- Ghost button (`variant="ghost"`) cancels the hover and active movement.
- Accordion item moves on hover and active, but it does not have the `.neo-clickable` class in its markup; it has its own `:host(:hover)` and `:host(:active)` rules in its SCSS.
- Inputs and sliders use hover/focus rules, not the clickable press rule.
- Disabled and `aria-disabled="true"` elements do not move.

### Scrollbar

WebKit browsers get a thin 4px scrollbar in every scroll area; Firefox and browsers that do not support `::-webkit-scrollbar` get `scrollbar-width: thin` and the same colors.

## Attribute styles: size, radius, padding

`styles/_attributes.scss` defines global rules that read the `data-*` attributes. Components set these attributes on their host or inner element from their inputs.

### `data-radius`

Only matches elements with the `.neo-component` class (`neo-component` is added by the component directive).

| Attribute | CSS property | Token |
| --- | --- | --- |
| `data-radius="none"` | `border-radius` | `--neo-radius-none` (`0px`) |
| `data-radius="sm"` | `border-radius` | `--neo-radius-sm` (`4px`) |
| `data-radius="md"` | `border-radius` | `--neo-radius-md` (`8px`) |
| `data-radius="lg"` | `border-radius` | `--neo-radius-lg` (`12px`) |
| `data-radius="xl"` | `border-radius` | `--neo-radius-xl` (`16px`) |
| `data-radius="2xl"` | `border-radius` | `--neo-radius-2xl` (`20px`) |
| `data-radius="full"` | `border-radius` | `--neo-radius-full` (`9999px`) |

### `data-size`

| Attribute | `font-size` |
| --- | --- |
| `data-size="xs"` | `var(--neo-component-font-size-xs)` = `12px` |
| `data-size="sm"` | `var(--neo-component-font-size-sm)` = `14px` |
| `data-size="md"` | `var(--neo-component-font-size-md)` = `16px` |
| `data-size="lg"` | `var(--neo-component-font-size-lg)` = `18px` |
| `data-size="xl"` | `var(--neo-component-font-size-xl)` = `20px` |

Most other sizes in components are in `em`, so they scale with `font-size`.

### `data-padding`

Global mapping:

| Attribute | `padding` |
| --- | --- |
| `data-padding="none"` | `var(--neo-spacing-0)` = `0` |
| `data-padding="sm"` | `var(--neo-spacing-2)` = `0.5em` |
| `data-padding="md"` | `var(--neo-spacing-4)` = `1em` |
| `data-padding="lg"` | `var(--neo-spacing-6)` = `1.5em` |

Exception: card and modal inputs use `NeoContainerPadding` (`none | md | lg`), and their own SCSS maps `none`, `md`, `lg`. They do not expose `sm`. The global `data-padding="sm"` rule would still apply if you set the attribute manually on an element with `neo-component`.

Card has its own `:host([data-padding=...])` rules in `neo-card.component.scss`; modal uses the global `data-padding` rule on `.neo-modal-dialog` (which has `neo-component`).

## Utilities

Import is global through `@use "ng-neo-ui/styles/neo"`. All utilities are plain classes you add to your markup.

### Flex containers and modifiers

`.neo-flex` and `.neo-inline-flex` are the containers. Modifiers only work when placed on the same element as one of these two classes (the selectors are compound, e.g. `.neo-flex.neo-gap-4`).

| Class | Result |
| --- | --- |
| `.neo-flex` | `display: flex` |
| `.neo-inline-flex` | `display: inline-flex` |
| `.neo-flex-row` | `flex-direction: row` |
| `.neo-flex-column` | `flex-direction: column` |
| `.neo-flex-wrap` | `flex-wrap: wrap` |
| `.neo-flex-nowrap` | `flex-wrap: nowrap` |
| `.neo-align-start` | `align-items: flex-start` |
| `.neo-align-center` | `align-items: center` |
| `.neo-align-end` | `align-items: flex-end` |
| `.neo-align-stretch` | `align-items: stretch` |
| `.neo-justify-start` | `justify-content: flex-start` |
| `.neo-justify-center` | `justify-content: center` |
| `.neo-justify-end` | `justify-content: flex-end` |
| `.neo-justify-between` | `justify-content: space-between` |
| `.neo-justify-around` | `justify-content: space-around` |
| `.neo-justify-evenly` | `justify-content: space-evenly` |
| `.neo-gap-0` | `gap: var(--neo-spacing-0)` (0) |
| `.neo-gap-1` | `gap: var(--neo-spacing-1)` (0.25em) |
| `.neo-gap-2` | `gap: var(--neo-spacing-2)` (0.5em) |
| `.neo-gap-3` | `gap: var(--neo-spacing-3)` (0.75em) |
| `.neo-gap-4` | `gap: var(--neo-spacing-4)` (1em) |
| `.neo-gap-6` | `gap: var(--neo-spacing-6)` (1.5em) |

Exception: there is no `.neo-gap-5`, even though `--neo-spacing-5` exists.

### Flex item helpers

| Class | Result |
| --- | --- |
| `.neo-flex-1` | `flex: 1` |
| `.neo-flex-none` | `flex: none` |
| `.neo-self-start` | `align-self: flex-start` |
| `.neo-self-center` | `align-self: center` |
| `.neo-self-end` | `align-self: flex-end` |
| `.neo-self-stretch` | `align-self: stretch` |

### Display

| Class | Result |
| --- | --- |
| `.neo-block` | `display: block` |
| `.neo-inline-block` | `display: inline-block` |
| `.neo-grid` | `display: grid` |
| `.neo-hidden` | `display: none` |

### Cursor

| Class | Result |
| --- | --- |
| `.neo-cursor-pointer` | `cursor: pointer` |

### Text color

| Class | Result |
| --- | --- |
| `.neo-text` | `color: var(--neo-color-text)` |
| `.neo-text-muted` | `color: var(--neo-color-text-muted)` |

### Font weight

| Class | Result |
| --- | --- |
| `.neo-font-normal` | `font-weight: var(--neo-font-weight-normal)` |
| `.neo-font-bold` | `font-weight: var(--neo-font-weight-bold)` |

### Overflow and wrapping

| Class | Result |
| --- | --- |
| `.neo-truncate` | `overflow: hidden; text-overflow: ellipsis; white-space: nowrap` |
| `.neo-break-anywhere` | `overflow-wrap: anywhere` |
| `.neo-text-nowrap` | `white-space: nowrap` |

### Text alignment

| Class | Result |
| --- | --- |
| `.neo-text-left` | `text-align: left` |
| `.neo-text-center` | `text-align: center` |
| `.neo-text-right` | `text-align: right` |

### Size and auto margins

| Class | Result |
| --- | --- |
| `.neo-w-full` | `width: 100%` |
| `.neo-h-full` | `height: 100%` |
| `.neo-ml-auto` | `margin-left: auto` |
| `.neo-mr-auto` | `margin-right: auto` |
| `.neo-mx-auto` | `margin-left: auto; margin-right: auto` |

### Responsive utility classes

There are no built-in responsive utility classes (no `neo-md-hidden`, etc.). For responsiveness, use the component `responsiveSizeOptions` input (see [Global default responsive sizing](#global-default-responsive-sizing)), your own media queries, or custom utility classes in your application.

## Motion and animations

`styles/_motion.scss` is a Sass module with shared variables and mixins. It emits no CSS until a component includes one of the mixins. You can import it with:

```scss
@use "ng-neo-ui/styles/motion" as motion;
```

### Variables

| Variable | Value | Purpose |
| --- | --- | --- |
| `$neo-motion-duration` | `300ms` | Default animation duration |
| `$neo-motion-ease` | `cubic-bezier(0.22, 1, 0.36, 1)` | Default enter/leave easing |
| `$neo-motion-shift` | `-0.5rem` | Vertical slide distance |
| `$neo-motion-enter-duration` | `300ms` | Softer enter duration for tabs and carousel |
| `$neo-motion-enter-ease` | `cubic-bezier(0.37, 0, 0.63, 1)` | Softer enter easing for tabs and carousel |

### Mixins

| Mixin | Purpose |
| --- | --- |
| `neo-motion-keyframes($name)` | Emits `#{$name}-in`, `-out`, `-fade-in`, `-fade-out` (slide Y and fade) |
| `neo-motion-keyframes-in($name)` | Emits only `#{$name}-in` |
| `neo-motion-keyframes-out($name)` | Emits only `#{$name}-out` |
| `neo-motion-keyframes-fade-in($name)` | Emits only `#{$name}-fade-in` |
| `neo-motion-keyframes-x($name, $from)` | Emits X-axis slide in/out keyframes |
| `neo-motion-in($name, $duration, $ease)` | Applies `#{$name}-in` animation |
| `neo-motion-out($name)` | Applies `#{$name}-out` animation |
| `neo-motion-fade-in($name)` | Applies `#{$name}-fade-in` animation |
| `neo-motion-fade-out($name)` | Applies `#{$name}-fade-out` animation |

### Global keyframes in `_animations.scss`

- Search suggestions: `neo-search-suggestions-in`, `neo-search-suggestions-out`
- Search mask: `neo-search-mask-fade-in`
- Input blink: `neo-input-blink`, `neo-input-blink-icon`
- Search placeholder roll: `slide-in-out`
- Tooltip: `neo-tooltip-fade-in`

### Component-specific keyframes

- Button loading pulse: `neo-button-loading-pulse` in `neo-button.component.scss`
- Modal: `neo-modal-in/out/fade-in/fade-out`, `neo-modal-right-in/out`, `neo-modal-left-in/out`
- Tabs panel: `neo-tabs-panel-in/out`, `neo-tabs-panel-vertical-*`
- Carousel slides: `neo-carousel-next-*`, `neo-carousel-next-alt-*`, `neo-carousel-previous-*`, `neo-carousel-previous-alt-*`
- Scroll top: `neo-scrolltop-in/out`

### Reduced motion

Every animated component includes a `@media (prefers-reduced-motion: reduce)` block that removes or disables its animation or transition. This includes:

- `.neo-component` transition
- Button loading pulse
- Input blink
- Search mask, dropdown, rolling placeholder, icon/placeholder transitions
- Accordion panel transition
- Modal mask and dialog animations
- Tabs panel animation
- Carousel slide animation
- Slider thumb transition and movement
- Scrolltop enter/exit
- Tooltip bubble animation

### Timing values in TypeScript

Some timings are constants in component code. They must match the SCSS motion duration if you change it:

| Constant | Value | Where |
| --- | --- | --- |
| `PANEL_CLOSE_MS` | `300` | Search dropdown close animation; matches `$neo-motion-duration` |
| `ROLL_INTERVAL_MS` | `3500` | Search placeholder roll interval; matches the `slide-in-out` animation duration in SCSS |
| `SEARCH_DEBOUNCE_MS` | `300` | Delay before `searchChange` emits |
| `MODAL_ANIMATION_MS` | `300` | Modal removal after close animation; matches `$neo-motion-duration` |
| `SCROLLTOP_ANIMATION_MS` | `300` | Scrolltop removal after exit animation; matches `$neo-motion-duration` |

To change a duration, update both the SCSS mixin/variables and the matching TypeScript constant. The TS constants are not configurable through inputs or tokens.

## Global default responsive sizing

Every component with `size` input also has responsive sizing by default. Width is tracked by `NeoViewportService` and each host directive computes an effective `data-size` from the current window width.

### How it works

1. `NeoViewportService` tracks `window.innerWidth` in a read-only signal. It starts at `window.innerWidth` and updates on the window `resize` event (passive listener). On the server (no `window`), width is `0`.
2. `NeoHostDirective` reads:
   - `responsiveSizeOptions` input (if not `null`), otherwise
   - `NEO_RESPONSIVE_SIZE_DEFAULTS` injected value (default options, or `null` to turn sizing off).
3. It computes `responsiveSize()` from the current width.
4. Components set `[attr.data-size]="neoHost.resolveSize(size())"`. `resolveSize` returns the computed responsive size when it is not `null`; otherwise it returns the component `size` input.

So the priority is:

```
responsive size (per-instance options or defaults) > component size input
```

### Breakpoints

`NEO_BREAKPOINTS` (from `ng-neo-ui/core`):

| Key | Min window width (px) |
| --- | --- |
| `base` | below `xs` (width < 420) |
| `xs` | 420 |
| `sm` | 640 |
| `md` | 768 |
| `lg` | 1024 |
| `xl` | 1280 |

A breakpoint key applies from its minimum width and up. Keys are evaluated from smallest to largest; the largest matching key wins.

### Default options

`NEO_DEFAULT_RESPONSIVE_SIZE_OPTIONS`:

```ts
{
  base: 'xs',
  xs: 'sm',
  md: 'md',
  lg: 'lg',
  xl: 'xl',
}
```

There is no `sm` key, so the `xs` size stays active until `md`.

| Window width | Effective default size |
| --- | --- |
| `< 420px` | `xs` (12px) |
| `420px - 767px` | `sm` (14px) |
| `768px - 1023px` | `md` (16px) |
| `1024px - 1279px` | `lg` (18px) |
| `>= 1280px` | `xl` (20px) |

The token `sm: 640` exists in `NEO_BREAKPOINTS`, but the default map has no `sm` key.

Because defaults apply to nearly every component, the `size` input is ignored on wide screens unless you change the defaults or turn responsive sizing off. For example, `<neo-card size="lg">` gets `data-size="xl"` on a 1280px screen if root defaults are active. To make a fixed component size, set `responsiveSizeOptions` to `{}` (see below) or provide `null` defaults.

### Override the defaults globally

Use the `NEO_RESPONSIVE_SIZE_DEFAULTS` injection token at application root:

```ts
import { bootstrapApplication } from '@angular/platform-browser';
import { NEO_RESPONSIVE_SIZE_DEFAULTS } from 'ng-neo-ui/core';
import { AppComponent } from './app/app.component';

bootstrapApplication(AppComponent, {
  providers: [
    {
      provide: NEO_RESPONSIVE_SIZE_DEFAULTS,
      useValue: {
        base: 'sm',
        md: 'md',
        xl: 'lg',
      },
    },
  ],
});
```

With the map above: below 768px is `sm`, 768px to 1279px is `md`, 1280px and up is `lg`. Keys that are missing do not fall back to the built-in defaults; they keep the next smaller size in the map (or `base` if no smaller key is set).

### Turn the defaults off globally

```ts
providers: [
  { provide: NEO_RESPONSIVE_SIZE_DEFAULTS, useValue: null },
]
```

Then every component uses its own `size` input only.

### Override for a subtree or one component

Provide `NEO_RESPONSIVE_SIZE_DEFAULTS` on a component or element injector:

```ts
@Component({
  selector: 'app-section',
  standalone: true,
  providers: [
    { provide: NEO_RESPONSIVE_SIZE_DEFAULTS, useValue: null },
  ],
  template: `<neo-card size="lg">Fixed large card</neo-card>`,
})
export class SectionComponent {}
```

Note: the token is injected by `NeoHostDirective` on each component; an element-level provider on a parent DOM element does not cross into Angular component injectors. Use component `providers` or application/route providers.

### Override per instance: `responsiveSizeOptions`

Every public component that has `size` and exposes host props also has the `responsiveSizeOptions` input:

```html
<neo-card
  header="Responsive card"
  [responsiveSizeOptions]="{ base: 'sm', md: 'md', lg: 'lg' }"
>
  <p>Body</p>
</neo-card>
```

Important behavior:

- Per-instance `responsiveSizeOptions` **replaces** the root defaults; it does not merge with them.
- Any key not in the map is not filled from the defaults. Below the smallest key and with no `base`, `responsiveSize()` returns `null`, and `resolveSize()` falls back to the component `size` input.
- `{}` turns responsive sizing off for that instance (returns `null`, so the `size` input is used).
- The map type is `Partial<Record<'base' | 'xs' | 'sm' | 'md' | 'lg' | 'xl', NeoSize>>`.
- Set a size to `null`? Not allowed by the type. Omit the key or use `{}`.

Example: fixed `size="lg"` regardless of screen:

```html
<neo-card size="lg" [responsiveSizeOptions]="{}">Fixed size</neo-card>
```

### Responsive exceptions

| Component / part | Behavior |
| --- | --- |
| `neo-accordion-item` | Provides `NEO_RESPONSIVE_SIZE_DEFAULTS = null` at its own level. Its default is "no default responsive size". It gets its size from the parent `neo-accordion` (resolved size) unless you set its own `size`, and its own `responsiveSizeOptions` still works if set (because the per-instance input overrides the injected null). |
| `neo-carousel-slide` | Same as accordion item: provides `NEO_RESPONSIVE_SIZE_DEFAULTS = null`; inherits from parent `neo-carousel` unless `size` is set; own `responsiveSizeOptions` still works. |
| Internal child parts | `neo-card-header`, `neo-card-body`, `neo-card-footer`, `neo-modal-header`, `neo-modal-body`, `neo-modal-footer`, `neo-tab-list`, `neo-tab-body`, `neo-carousel-controls`, `neo-carousel-indicator`, `neo-accordion-content`, `neo-loader-content`, `neo-loader-img`, `neo-loader-text` all have `NeoHostDirective` with the root defaults. The parent passes its resolved size to them, but a child with a non-null responsive default computes its own responsive size and that takes priority over the passed size. In normal use both use the same defaults, so the result matches. If you give the parent a custom `responsiveSizeOptions`, internal parts still use the root defaults (unless those parts get defaults `null`), so the parent's custom responsive sizes do not propagate to them. To fully control internal parts, override root defaults or target their tokens/classes. |
| `neo-tab` (`Neo` tab child) | No `NeoHostDirective` and no host props. Size comes from the parent `neo-tabs` when it renders the tab button and panel. |
| `neo-search` family children | `neo-search-suggestion`, `neo-search-empty`, `neo-search-skeleton`, `neo-search-placeholder`, `neo-search-placeholder-roll`, `neo-search-dropdown` do not have `size` inputs; they inherit font size from `neo-search`. |
| `neo-modal` | The host does not have `NeoHostDirective`; `size` is resolved by the component's `neoHost` and passed to the dialog and child parts. Its host props (`style`, `styleClass`, `responsiveSizeOptions`) still exist via `hostDirectives`. The dialog element gets `data-size`. |
| `neo-link` | Has responsive size support but no `radius` or `padding`. |
| `neo-slider` | The outer host does not set `data-size`; the inner range input gets `data-size` from `resolveSize(size())`. `NeoHostDirective` is on the host, so host classes/styles still apply. |
| `neo-scrolltop` | Has `size` but does not set `data-size` on its host; it passes the resolved size to its inner `neoButton`. Host `responsiveSizeOptions` still exists. |

## Theme service

`NeoThemeService` is `providedIn: 'root'`.

### API

```ts
import { inject } from '@angular/core';
import { NeoThemeService } from 'ng-neo-ui';

const theme = inject(NeoThemeService);

theme.theme();      // read-only signal: 'light' | 'dark'
theme.set('dark');  // set and persist
theme.toggle();     // switch light <-> dark
```

| Member | Type | Description |
| --- | --- | --- |
| `theme` | `Signal<'light' \| 'dark'>` | Current theme as a read-only signal |
| `set(theme)` | `(theme: 'light' \| 'dark') => void` | Sets the theme, applies it to `document.documentElement`, saves it |
| `toggle()` | `() => void` | Calls `set` with the opposite theme |

### Initial theme resolution

In the constructor, the service chooses the initial theme:

1. Reads `localStorage.getItem('neo-theme')`.
2. If the value is exactly `'light'` or `'dark'`, uses it.
3. Otherwise uses `window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'`.
4. Applies the theme and saves it to `localStorage` under the key `neo-theme`.

On every `set`/`toggle`, it writes:

- `data-neo-theme="light"` or `data-neo-theme="dark"` on `<html>` (`document.documentElement`)
- `localStorage['neo-theme']` with the same value

Notes:

- The service does not listen for `prefers-color-scheme` changes after startup. It reads the system preference only once, when no saved theme exists.
- The service writes to `localStorage` in the constructor. In SSR (server rendering) where `localStorage` is unavailable, this will fail unless you only run it in the browser or provide a guard. The library's `NeoThemeService` code has no browser check.
- To reset to the system theme, remove `localStorage['neo-theme']` and reload, or call `set` yourself.

### How theme tokens apply

`styles/_tokens.scss` defines light tokens under `:root, [data-neo-theme="light"]` and dark overrides under `[data-neo-theme="dark"]`. Components read the tokens; no component reads the theme signal directly. That means the theme works as long as `data-neo-theme` is on `<html>` (or an ancestor of the component).

You can also set `data-neo-theme="dark"` on a wrapper element without using the service; the dark tokens are scoped to the attribute selector, so they apply to that subtree and override the inherited tokens. The service only sets it on `<html>`.

## Common props and exceptions

### Host props (exposed by `NeoHostDirective` through `hostDirectives`)

These three inputs exist on most components that use `NeoHostDirective` in `hostDirectives` with `inputs: ['style', 'styleClass', 'responsiveSizeOptions']`.

| Prop | Type | Default | What it does | Exceptions |
| --- | --- | --- | --- | --- |
| `style` | `NeoStyle` = `string \| Readonly<Record<string, string \| number>> \| null` | `null` | Inline styles on the host element. String is parsed as `prop: value; prop2: value2`. Object entries are set with `Renderer2.setStyle`. Changing the value replaces only the styles this directive set previously. | Not available on `neo-tab` (no host directive). `neo-modal` host has it, but the visible dialog is the inner `.neo-modal-dialog`; host styles apply to the fixed overlay host, not the dialog. `neo-loader` host has it; use it for the overlay host. |
| `styleClass` | `NeoStyleClass` = `string \| readonly string[] \| null` | `null` | Adds extra CSS classes to the host element. String is split on whitespace; arrays are trimmed and filtered. Removed classes are cleaned up when the input changes. | Not available on `neo-tab`. Classes are added to the host element, so define them in global styles (or use `:host` rules) to affect the host. |
| `responsiveSizeOptions` | `NeoResponsiveSizeOptions \| null` | `null` (means use `NEO_RESPONSIVE_SIZE_DEFAULTS`) | Size per screen width. `{}` turns responsive sizing off for the instance. | Not available on `neo-tab`. `neo-accordion-item` and `neo-carousel-slide` inject `NEO_RESPONSIVE_SIZE_DEFAULTS = null` by default. Internal parts (card/modal/loader/tab/carousel parts) have their own directive defaults, as listed in [Responsive exceptions](#responsive-exceptions). |

### Common visual props

| Prop | Type | Default | Mapped to | Supported by | Exceptions |
| --- | --- | --- | --- | --- | --- |
| `size` | `NeoSize`: `xs \| sm \| md \| lg \| xl` | `md` | `data-size` attribute and `font-size` token via `--neo-component-font-size-*` | button, input, search, slider, link, card, cardHeader, cardBody, cardFooter, modal, modalHeader, modalBody, modalFooter, accordion, accordionItem (defaults to parent), accordionContent, tabs, tabList, tabBody, carousel, carouselControls, carouselIndicator, carouselSlide (defaults to parent), loader, loaderContent, loaderImg, loaderText, scrolltop | `neo-tab` has no `size` input (size comes from `neo-tabs`). `neo-scrolltop` has `size` but does not set `data-size` on its host; it passes the resolved size to the inner button. `neo-slider` sets `data-size` on the inner range input, not on the host. `neo-card-*` parts and `neo-modal-*` parts are rendered by their parent with the parent's resolved size. |
| `radius` | `NeoRadius` = `none \| sm \| md \| lg \| xl \| 2xl`; `NeoFullRadius` = `NeoRadius \| full` | `md` | `data-radius` → `--neo-radius-*` | button (`NeoFullRadius`), input (`NeoFullRadius`), search (`NeoFullRadius`), slider (`NeoRadius`), card (`NeoRadius`), modal (`NeoRadius`, plus `closeButtonRadius: NeoFullRadius`), scrolltop (`NeoRadius`), tabs uses `tabRadius: NeoFullRadius` and `tabBodyRadius: NeoRadius`, carousel controls use `controlsRadius: NeoFullRadius` | `link` has no `radius`. `cardHeader`, `cardBody`, `cardFooter`, `modalHeader`, `modalBody`, `modalFooter`, `accordion`, `accordionItem`, `accordionContent`, `tabList`, `tab`, `tabBody`, `tabBody` card radius is controlled by `tabBodyRadius`, `carousel`, `carouselSlide`, `carouselIndicator`, `loader` family have no radius input. `full` is only allowed for button, input, search, modal close button, tabs tab buttons, carousel controls. Slider, card, modal main radius and scrolltop do not accept `full`. Modal `closeButtonRadius` and tabs `tabRadius` are separate inputs, not the common `radius`. `carousel` has `controlsRadius` instead of `radius`. |
| `padding` | `NeoContainerPadding` = `none \| md \| lg` (container); `NeoPadding` = `none \| sm \| md \| lg` exists in types but is not used by any input | card: `md`; modal: `md`; tab (panel padding): `md`; carousel (slide card padding): `md` | `data-padding` → spacing token (card/modal) or passed to inner `neo-card` (tab/carousel) | card, modal, tab (`neo-tab`), carousel | `sm` is not allowed by the container type and not mapped by card/modal component styles. Global `_attributes.scss` has a `data-padding="sm"` rule for any `.neo-component`. Tabs and carousel pass `padding` to the card in the panel/slide, so it controls inner card padding, not the tabs/carousel outer host. Accorion, button, input, search, link, scrolltop, loader have no `padding` input. |

### Support matrix: host and visual props per component

`✓` = input exists. `—` = not available. Notes give exceptions.

| Component / part | `style` | `styleClass` | `responsiveSizeOptions` | `size` | `radius` | `padding` | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `button[neoButton]` | ✓ | ✓ | ✓ | ✓ | ✓ (`NeoFullRadius`) | — | `variant`, `type`, `label`, `loadingLabel`, `disabled`, `loading`, `icon` |
| `neo-input` | ✓ | ✓ | ✓ | ✓ | ✓ (`NeoFullRadius`) | — | Native input options; inner input is `.neo-input` |
| `neo-search` | ✓ | ✓ | ✓ | ✓ | ✓ (`NeoFullRadius`) | — | No `type`, `readonly`, `pattern`, `inputmode` |
| `neo-slider` | ✓ | ✓ | ✓ | ✓ | ✓ (`NeoRadius`) | — | `data-size` on inner input. Host sets `--neo-slider-radius` |
| `a[neoLink]` | ✓ | ✓ | ✓ | ✓ | — | — | No `radius`, no `label`, no `loading` |
| `neo-card` | ✓ | ✓ | ✓ | ✓ | ✓ (`NeoRadius`) | ✓ | `divider`, `clickable`, `disabled` |
| `neo-card-header` | ✓ | ✓ | ✓ | ✓ | — | — | Title/subheader, no radius |
| `neo-card-body` | ✓ | ✓ | ✓ | ✓ | — | — | |
| `neo-card-footer` | ✓ | ✓ | ✓ | ✓ | — | — | |
| `neo-modal` | ✓ (host overlay) | ✓ (host overlay) | ✓ | ✓ | ✓ (`NeoRadius`) | ✓ | Dialog radius/padding/size are set on inner `.neo-modal-dialog`; `closeButtonRadius` separate |
| `neo-modal-header` | ✓ | ✓ | ✓ | ✓ | — | — | `closeButtonRadius` separate |
| `neo-modal-body` | ✓ | ✓ | ✓ | ✓ | — | — | |
| `neo-modal-footer` | ✓ | ✓ | ✓ | ✓ | — | — | |
| `neo-accordion` | ✓ | ✓ | ✓ | ✓ | — | — | `multiple` |
| `neo-accordion-item` | ✓ | ✓ | ✓ | ✓ | — | — | Defaults token `null`; size inherits parent unless set |
| `neo-accordion-content` | ✓ | ✓ | ✓ | ✓ | — | — | |
| `neo-tabs` | ✓ | ✓ | ✓ | ✓ | — (`tabRadius`, `tabBodyRadius`) | — | Uses separate radius inputs |
| `neo-tab-list` | ✓ | ✓ | ✓ | ✓ | — (`tabRadius`) | — | Rendered by `neo-tabs`; internal required inputs |
| `neo-tab` | — | — | — | — | — | ✓ | Content child; template only. No host directives, no classes applied |
| `neo-tab-body` | ✓ | ✓ | ✓ | ✓ | — (`tabBodyRadius`) | — | Rendered by `neo-tabs` |
| `neo-carousel` | ✓ | ✓ | ✓ | ✓ | — (`controlsRadius`) | ✓ | Slide card padding via `padding` |
| `neo-carousel-controls` | ✓ | ✓ | ✓ | ✓ | — (`controlsRadius`) | — | Rendered by `neo-carousel` |
| `neo-carousel-indicator` | ✓ | ✓ | ✓ | ✓ | — | — | Rendered by `neo-carousel` |
| `neo-carousel-slide` | ✓ | ✓ | ✓ | ✓ | — | — | Hidden host; template only; defaults token `null` |
| `neo-loader` | ✓ | ✓ | ✓ | ✓ | — | — | Overlay host |
| `neo-loader-content` | ✓ | ✓ | ✓ | ✓ | — | — | |
| `neo-loader-img` | ✓ | ✓ | ✓ | ✓ | — | — | `src` |
| `neo-loader-text` | ✓ | ✓ | ✓ | ✓ | — | — | `text` |
| `neo-scrolltop` | ✓ | ✓ | ✓ | ✓ | ✓ (`NeoRadius`) | — | Size/radius passed to inner button |
| `[neoTooltip]` | — | — | — | — | — | — | Directive inputs only |
| `neo-mask` | — | — | — | — | — | — | Used inside overlays |

### Inputs listed in `NEO_COMPONENTS` but not on the component

`core/config/neo-components.config.ts` stores metadata (`classes` and `attributes`) used by `NeoComponentDirective` for class names and by tooling. Some entries differ from the real component API:

- `button.attributes` does not list `loadingLabel`, but `NeoButtonComponent` has it.
- `card.attributes` does not list `divider`, but `NeoCardComponent` has it.
- `search.attributes` does not list `loading`, but `NeoSearchComponent` has it.
- `tab.attributes` lists `style`, `styleClass`, `responsiveSizeOptions`, but `NeoTabComponent` has no host directives and exposes only `label`, `disabled`, `padding`.
- `modal.attributes` lists the modal inputs; the host directive set on the modal is only `NeoHostDirective` (`style`, `styleClass`, `responsiveSizeOptions` exist) and the dialog gets the `neo-component neo-border-shadow neo-modal` classes via `neoComponentBase`.

Do not rely on `NEO_COMPONENTS` as runtime validation; use the component input tables below.

## Components

All components are standalone. Import the component class from the main entry or its own entry point.

### Button `button[neoButton]`

Selector: `button[neoButton]` on a native `<button>` element.

Import:

```ts
import { NeoButtonComponent } from 'ng-neo-ui/neo-button';
```

Classes added to host: `neo-component`, `neo-border-shadow`, `neo-clickable`, `neo-button`, `neo-inline-flex`, `neo-align-center`, `neo-justify-center`, `neo-gap-2`. Conditional classes: `neo-button-loading` (when `loading`), `neo-button-icon` (when `icon`).

Host attributes: `data-variant`, `data-size`, `data-radius`, `type`, `disabled` (empty attribute when disabled or loading), `aria-busy="true"` when loading.

#### Inputs

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `NeoButtonVariant`: `outlined \| success \| warning \| danger \| info \| ghost` | `outlined` | Visual variant |
| `size` | `NeoSize` | `md` | Font size and spacing scale |
| `radius` | `NeoFullRadius` (`none \| sm \| md \| lg \| xl \| 2xl \| full`) | `md` | Corner radius; `full` makes it pill shaped |
| `type` | `'button' \| 'submit' \| 'reset'` | `button` | Native button type |
| `label` | `string` | `''` | Text shown in a `.neo-button-label` span |
| `loadingLabel` | `string` | `''` | Text shown instead of `label` while `loading`. Falls back to `label` when empty. Does not replace projected content |
| `disabled` | `boolean` attribute | `false` | Blocks clicks; sets native `disabled` |
| `loading` | `boolean` attribute | `false` | Also disables the button, sets `aria-busy="true"`, pulses label/content, shows `loadingLabel` |
| `icon` | `boolean` attribute | `false` | Icon mode: equal padding on all sides, projected `img`/`svg` get `width: 1.5em; height: 1.5em; display: block`, content slot side padding removed and centered |

Host props: `style`, `styleClass`, `responsiveSizeOptions`.

#### Host classes, content and styles

- Padding: `var(--neo-spacing-2) var(--neo-spacing-3)`; icon mode: `var(--neo-spacing-2)`.
- Projected content goes in `<span class="neo-button-content neo-font-bold">`. If the slot is empty, it is hidden with `.neo-button-content:empty { display: none }`.
- Label and content have horizontal padding `var(--neo-spacing-1)` and `text-transform: capitalize`.
- `position: relative` so tooltips can anchor if needed.

#### Variants

| Variant | Color | Background | Border/shadow |
| --- | --- | --- | --- |
| `outlined` (default) | `--neo-color-text` | `--neo-color-surface` | border `--neo-color-border`, default shadow |
| `success` | `--neo-color-varient-text` | `--neo-color-success` | default border/shadow |
| `warning` | `--neo-color-varient-text` | `--neo-color-warning` | default border/shadow |
| `danger` | `--neo-color-varient-text` | `--neo-color-danger` | default border/shadow |
| `info` | `--neo-color-varient-text` | `--neo-color-info` | default border/shadow |
| `ghost` | `--neo-color-text` | `--neo-color-surface` | border transparent, `box-shadow: none`; no hover/active movement |

#### Loading state

- `loading` sets native disabled and `aria-busy="true"`.
- `.neo-button-label` and `.neo-button-content` pulse with `neo-button-loading-pulse` (`1.2s ease-in-out infinite`, opacity 1 to 0.5 and back).
- A disabled loading button uses `opacity: 0.75` instead of `--neo-disabled-opacity`.
- `prefers-reduced-motion: reduce` removes the pulse animation.

#### Example

```html
<button neoButton variant="success" size="lg" radius="full" label="Save" loadingLabel="Saving..." [loading]="false"></button>

<button neoButton icon aria-label="Add">
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="..." /></svg>
</button>
```

Note: `label` and projected content are separate slots. If you set `label` and also project content, both are in the template. Use one or the other; the empty content span hides itself automatically.

### Input `neo-input`

Selector: `neo-input`. The component renders a native `<input>` inside a wrapper span.

Import:

```ts
import { NeoInputComponent } from 'ng-neo-ui/neo-input';
```

Extends `NeoInputBaseDirective` (shared with `neo-search`).

Host classes: `neo-component`, `neo-inline-flex`. Host attribute: `data-size`.

Inner input gets `neoComponentBase` → classes `neo-component`, `neo-border-shadow`, `neo-input`, plus `neo-text`; attribute `data-radius`.

#### Inputs

Shared base inputs:

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `radius` | `NeoFullRadius` | `md` | Corner radius; `full` pill |
| `placeholder` | `string` | `''` | Placeholder text; rendered as native placeholder |
| `name` | `string` | `''` | `name` attribute when not empty |
| `value` | `string` | `''` | Input value (one-way binding to `value` attribute; no output) |
| `disabled` | `boolean` attribute | `false` | Native disabled |
| `required` | `boolean` attribute | `false` | Native required |
| `autocomplete` | `string` | `''` | Native autocomplete hint |
| `maxlength` | `string` | `''` | Native max length |
| `minlength` | `string` | `''` | Native min length |

Own inputs:

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `NeoSize` | `md` | Font size |
| `type` | `string` | `text` | Native input type (`text`, `password`, `email`, etc.) |
| `readonly` | `boolean` attribute | `false` | Read-only state |
| `pattern` | `string` | `''` | Validation pattern |
| `inputmode` | `string` | `''` | On-screen keyboard hint |

Host props: `style`, `styleClass`, `responsiveSizeOptions`.

There are no outputs; the component does not emit value changes. Use Angular template reference or Wrap it in a form control as needed.

#### Styles and states

- Input padding: `var(--neo-spacing-3) var(--neo-spacing-4)`; `font-size: 1em`; background `--neo-color-surface`.
- Placeholder color: `--neo-color-text-muted`.
- Hover and focus: moves by `--neo-press-offset-hover` and uses `--neo-shadow-hover`; focus removes the outline.
- Invalid: `.ng-invalid.ng-dirty` on the inner input or on the host gives a `--neo-color-danger` border.
- Disabled/readonly: background `--neo-color-surface-secondary`. Disabled cursor `not-allowed`. Readonly cursor `default` and transparent caret. No hover/focus move in those states.
- Press blink: on each `input` event, the component restarts `.neo-input-blink` on the input, which plays the `neo-input-blink` keyframes for `var(--neo-transition)`. It is skipped when disabled or read-only. `prefers-reduced-motion` removes it.
- Readonly inputs have no blink.

#### Example

```html
<neo-input type="email" placeholder="Email" radius="full" />
<neo-input disabled placeholder="Disabled" />
<neo-input readonly value="Read only" />
<neo-input class="ng-invalid ng-dirty" value="Invalid" />
```

### Search `neo-search`

Selector: `neo-search`. Extends `NeoInputBaseDirective`. Renders a search input with a search icon, an optional custom placeholder with a rolling word list, a suggestion dropdown, skeleton and empty states, and a page mask.

Import:

```ts
import { NeoSearchComponent } from 'ng-neo-ui/neo-search';
```

Host classes: `neo-component`, `neo-inline-flex` (from the host bindings), plus `neo-search-open` while the dropdown is open. Host attribute `data-size`.

The inner `<input>` has `neoComponentBase`, so it gets `neo-component`, `neo-border-shadow`, `neo-input`, `neo-input-search` (the `search` class list from `NEO_COMPONENTS`), plus its own `neo-input neo-input-search neo-w-full neo-text` classes and attribute `data-radius`.

The inner input always has `type="text"`. It has an always-visible search icon in front. The search icon is `aria-hidden="true"`.

#### Inputs

Shared base inputs (`NeoInputBaseDirective`):

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `radius` | `NeoFullRadius` | `md` | Input radius |
| `placeholder` | `string` | `''` | Native placeholder. Used only when no custom placeholder is active |
| `name` | `string` | `''` | Native name |
| `value` | `string` | `''` | Initial/current input value (one-way) |
| `disabled` | `boolean` attribute | `false` | Native disabled |
| `required` | `boolean` attribute | `false` | Native required |
| `autocomplete` | `string` | `'off'` (overridden) | Browser autocomplete hint |
| `maxlength` | `string` | `''` | Native max length |
| `minlength` | `string` | `''` | Native min length |

Own inputs:

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `NeoSize` | `md` | Font size |
| `searchLabel` | `string` | `''` | Fixed label text shown in front of the custom placeholder |
| `suggestions` | `readonly unknown[]` | `[]` | Items shown in the dropdown |
| `loading` | `boolean` | `false` | Shows the skeleton template while the first results load |

Not available on `neo-search`: `type`, `readonly`, `pattern`, `inputmode`.

Outputs:

| Output | Type | Description |
| --- | --- | --- |
| `searchChange` | `string` | Emits after 300ms. Emits the value when it has at least 3 characters and no whitespace (`/^\S{3,}/` equivalent: `value.length >= 3 && !/\s/.test(value)`). Otherwise emits `''` |
| `suggestionSelect` | `unknown` | Emits the clicked suggestion item |

Host props: `style`, `styleClass`, `responsiveSizeOptions`.

#### Content children

Project these components inside `neo-search`:

| Child | Template | When it shows |
| --- | --- | --- |
| `neo-search-suggestion` | One `ng-template` with context `$implicit` (item) and `index` | `suggestions` is non-empty and a suggestion template exists |
| `neo-search-empty` | One `ng-template` | The last valid search term is non-empty, `suggestions` is empty, and an empty template exists |
| `neo-search-skeleton` | One `ng-template` | `loading` is true, `suggestions` is empty, and a skeleton template exists |
| `neo-search-placeholder-roll` | One `ng-template` per roll item (repeat the component) | In the custom placeholder while the input is empty and not focused |

`NeoSearchSuggestionContext` type is exported from `ng-neo-ui/neo-search`:

```ts
interface NeoSearchSuggestionContext {
  $implicit: unknown;
  index: number;
}
```

The suggestion template usage:

```html
<neo-search-suggestion>
  <ng-template let-item let-i="index">
    <strong>{{ item }}</strong>
  </ng-template>
</neo-search-suggestion>
```

#### Custom placeholder and rolling placeholder

The custom placeholder replaces the native placeholder when `searchLabel` is non-empty or at least one `neo-search-placeholder-roll` child exists. The native placeholder becomes a single space (`' '`) so CSS `:placeholder-shown` can detect an empty input.

Structure of the custom placeholder:

- `.neo-input-placeholder` wrapper (absolute, left `calc(3em + var(--neo-border-width))`, hidden by default, shown when the input is empty and not focused, hidden on focus).
- Optional `.neo-input-placeholder-label` for `searchLabel` (muted, bold, `flex: none`).
- Optional `.neo-input-placeholder-roll` with the current roll item (`.neo-input-placeholder-roll-item`), shown when roll items exist. The roll cycles every `3500ms` when there are at least 2 items. With one item it stays static. The roll uses the `slide-in-out` keyframes (3.5s ease-in-out infinite).
- `.neo-input-placeholder-masked` gradient on the right side.

The custom placeholder hides on focus and moves with the input on hover/focus.

#### Dropdown and dropdown states

When the dropdown is open (`panelOpen()`), the template renders:

- `neo-mask.neo-search-mask` behind the dropdown (unless closing); a mask click dismisses the dropdown until the user types again and blurs the input.
- `.neo-search-dropdown-container` (absolute below the input, full width, padding `0.25em`, surface background, border, radius `md`, shadow, enter animation `neo-search-suggestions-in`). While closing, it gets `.neo-search-dropdown-closing`, `pointer-events: none` and `neo-search-suggestions-out` for 300ms (or 0ms with reduced motion).
- `neo-search-dropdown` with `role="listbox"` for suggestions or `role="status"` otherwise; `aria-busy="true"` while showing skeleton.

State rules:

1. If dismissed by mask click or suggestion selection → dropdown closes until the next input event resets dismissal.
2. If `loading` and no suggestions and a skeleton template exists → skeleton.
3. If suggestions non-empty and a suggestion template exists → suggestion buttons.
4. If the last valid highlight term is non-empty and an empty template exists → empty state.
5. Otherwise → closed.

Suggestion buttons: class `neo-search-suggestion`, `role="option"`, hover/focus-visible background `--neo-color-surface-secondary`, no outline. Padding `var(--neo-spacing-2) var(--neo-spacing-4)`. Dropdown list scrolls vertically, max height `12em`.

#### Match highlighting

The component highlights occurrences of the last valid search term inside the rendered suggestion buttons using the CSS Custom Highlight API:

- Highlight name: `neo-search-match`
- Global style in `_components.scss`: `::highlight(neo-search-match) { background-color: var(--neo-color-warning); color: var(--neo-color-text); }`
- Highlight only applies to suggestion buttons, not the input.
- If the browser has no `CSS.highlights` / `Highlight` support, highlights are skipped (no error).

How to override the highlight color:

```scss
::highlight(neo-search-match) {
  background-color: var(--neo-color-info);
  color: #ffffff;
}
```

#### Search input styles

- Input: full width (`neo-w-full`), receives `.neo-input.neo-input-search`; left padding `calc(var(--neo-spacing-6) * 2)` (2 × 1.5em = 3em) for the icon; font-size `1em`; font family `--neo-font-family`.
- Icon: absolute at left `1em`, vertically centered, `1.5em × 1.5em`, current text color, `pointer-events: none`. It moves with the input on hover/focus and during the blink animation.
- Hover/focus movement and shadow, disabled state, invalid border, and blink styles match `neo-input`.
- Host z-index is `1000` while open so the search sits above the page mask; the mask itself is fixed with `z-index: -1` in the open host's stacking context and fades in with `neo-search-mask-fade-in`.

#### Subcomponents

| Selector | Class | Purpose | Inputs / content |
| --- | --- | --- | --- |
| `neo-search-dropdown` | `neo-search-dropdown` | Dropdown scroll wrapper; stays mounted while state changes so open animation plays once | `<ng-content>` |
| `neo-search-suggestion` | `neo-search-suggestions` | Holds one suggestion `ng-template`; exposes `template` contentChild | One `ng-template` |
| `neo-search-empty` | `neo-search-empty` | Holds one empty-state `ng-template`; exposes `template` | One `ng-template` |
| `neo-search-skeleton` | `neo-search-skeleton` | Holds one skeleton `ng-template`; exposes `template` | One `ng-template` |
| `neo-search-placeholder` | `neo-search-placeholder` | Custom placeholder wrapper | `<ng-content>` |
| `neo-search-placeholder-roll` | `neo-search-placeholder-roll` | One roll item; host `display: block`; exposes `template` | One `ng-template` |

#### Example

```html
<neo-search
  placeholder="Search pokemon..."
  [value]="searchValue"
  (searchChange)="onSearch($event)"
  [suggestions]="searchSuggestions"
  [loading]="searchLoading"
  (suggestionSelect)="onSuggestionSelect($event)"
>
  <neo-search-suggestion>
    <ng-template let-item>
      <strong>{{ item }}</strong>
    </ng-template>
  </neo-search-suggestion>
  <neo-search-empty>
    <ng-template>
      <span>No results found.</span>
    </ng-template>
  </neo-search-empty>
  <neo-search-skeleton>
    <ng-template>
      <span>Loading...</span>
    </ng-template>
  </neo-search-skeleton>
</neo-search>
```

Rolling placeholder example:

```html
<neo-search searchLabel="Gotta search">
  <neo-search-placeholder-roll>
    <ng-template><strong>hoopa</strong></ng-template>
  </neo-search-placeholder-roll>
  <neo-search-placeholder-roll>
    <ng-template><strong>clodsire</strong></ng-template>
  </neo-search-placeholder-roll>
</neo-search>
```

### Slider `neo-slider`

Selector: `neo-slider`. Renders a native range input inside a span, with an optional value output.

Import:

```ts
import { NeoSliderComponent } from 'ng-neo-ui/neo-slider';
```

Host: this component does **not** include `NeoComponentDirective` in `hostDirectives`, so the host gets no component classes. Its SCSS sets layout on `:host` (`display: inline-flex; align-items: center; gap: var(--neo-spacing-3); color: var(--neo-color-text); font-family: var(--neo-font-family)`) and sets inline style `--neo-slider-radius: var(--neo-radius-{radius})`.

The inner range `<input>` has `neoComponentBase`, so it gets `neo-component`, `neo-border-shadow`, `neo-slider` classes and `data-radius` and `data-size` attributes.

#### Inputs

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` model | `0` | Current value. Use `[(value)]` |
| `min` | `number` | `0` | Lowest value |
| `max` | `number` | `100` | Highest value |
| `step` | `number` | `1` | Step size |
| `disabled` | `boolean` attribute | `false` | Disables the slider |
| `showValue` | `boolean` attribute | `false` | Shows an `<output class="neo-slider-value">` with the value |
| `radius` | `NeoRadius` | `md` | Corner radius of track and thumb (`full` not allowed) |
| `size` | `NeoSize` | `md` | Font size of the range input |

`min`, `max`, `step` use `numberAttribute`, so string attributes like `max="10"` are converted to numbers.

Host props: `style`, `styleClass`, `responsiveSizeOptions`.

#### Behavior and styles

- `progress` is `((clampedValue - min) / (max - min)) * 100`, and `0` when `max <= min`. It sets `--neo-slider-progress` on the input.
- The track is `width: 10em`, `height: 1em`, with a left-to-right linear gradient: filled part `--neo-color-text-muted` from `0` to `--neo-slider-progress`, rest `--neo-color-surface`.
- Thumb is `1.75em × 1.75em`, uses border `--neo-border`, radius `--neo-slider-radius`, surface background, shadow `--neo-shadow`.
- Hover and keyboard focus move the thumb down/right by `--neo-press-offset-hover` with `--neo-shadow-hover`; active press moves by `--neo-press-offset-active` with `--neo-shadow-active`.
- Disabled: opacity `--neo-disabled-opacity`, cursor `not-allowed`.
- Reduced motion: thumb transition and movement are removed.
- `data-size` and `data-radius` are set on the inner input only. The host does not get `data-size`, so the input's `font-size` comes from the size token on the input and the `em` track scales with it.
- Because the inner input has `neo-component`, the global `data-size` and `data-radius` rules apply. The component also sets `--neo-slider-radius` on the host for track and thumb.

#### Example

```html
<neo-slider [(value)]="sliderValue" showValue [min]="0" [max]="100" [step]="5" />
<neo-slider disabled [value]="30" />
```

### Link `a[neoLink]`

Selector: `a[neoLink]` on a native anchor.

Import:

```ts
import { NeoLinkComponent } from 'ng-neo-ui/neo-link';
```

Host classes: `neo-component`, `neo-clickable`, `neo-link`, `neo-inline-flex`, `neo-align-center`, `neo-justify-center`, `neo-gap-2`, `neo-text`. Host attributes: `data-variant`, `data-size`, `aria-disabled="true"` and `tabindex="-1"` when disabled.

#### Inputs

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `NeoLinkVariant`: `default \| success \| warning \| danger \| info` | `default` | Link color |
| `size` | `NeoSize` | `md` | Font size |
| `disabled` | `boolean` attribute | `false` | Blocks click, sets `aria-disabled`, removes from tab order |

Host props: `style`, `styleClass`, `responsiveSizeOptions`.

No `radius`, `padding`, `label`, or `loading` inputs.

#### Styles and behavior

- Host: padding `calc(var(--neo-spacing-2) + var(--neo-border-width)) calc(var(--neo-spacing-3) + var(--neo-border-width))`, no text decoration, background `--neo-color-surface`, `border: 0`.
- Variant colors: `default` uses `--neo-color-text`; `success`, `warning`, `danger`, `info` use their semantic tokens.
- Projected content is inside `<span class="neo-content neo-font-bold">`, capitalized.
- Underline is a reserved `border-bottom` of border width with transparent color; on hover of a non-disabled link it becomes `currentColor`.
- Disabled click is intercepted in `onClick`: `preventDefault()` and `stopImmediatePropagation()`.
- Disabled link does not get `not-allowed` cursor from the disabled base rule because the base rule targets `:disabled` and `[aria-disabled="true"]` on `.neo-component`; the link has `aria-disabled="true"` and `neo-component`, so it does get `opacity: var(--neo-disabled-opacity); cursor: not-allowed`. Hover underline is disabled via `:not([aria-disabled="true"])`.

#### Example

```html
<a href="https://angular.dev" neoLink>Angular docs</a>
<a href="https://angular.dev" neoLink variant="info" size="lg">Info</a>
<a href="https://angular.dev" neoLink disabled>Disabled link</a>
```

### Card `neo-card`

Selector: `neo-card`. Composed of a header, body and footer.

Import:

```ts
import { NeoCardComponent } from 'ng-neo-ui/neo-card';
```

Host classes: `neo-component`, `neo-border-shadow`, `neo-card`, `neo-flex`, `neo-flex-column`, `neo-text`. Conditional: `neo-card-clickable` and `neo-clickable` when `clickable` is true. Host attributes: `data-padding`, `data-radius`, `data-size`; `role="button"` when clickable; `tabindex="0"` when clickable and not disabled; `aria-disabled="true"` when disabled.

#### Inputs

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `header` | `string` | `''` | Title shown in the card header |
| `subheader` | `string` | `''` | Muted smaller text under the title |
| `clickable` | `boolean` attribute | `false` | Adds pointer styles and makes the card act as a button |
| `divider` | `boolean` attribute | `true` | Shows or hides the header/footer divider borders |
| `disabled` | `boolean` attribute | `false` | Blocks click and keyboard activation; sets `aria-disabled` |
| `padding` | `NeoContainerPadding`: `none \| md \| lg` | `md` | Inner padding: none = 0, md = `--neo-spacing-4`, lg = `--neo-spacing-6` |
| `radius` | `NeoRadius`: `none \| sm \| md \| lg \| xl \| 2xl` | `md` | Corner radius (`full` not allowed) |
| `size` | `NeoSize` | `md` | Base font size; header/body/footer scale from it |

Host props: `style`, `styleClass`, `responsiveSizeOptions`.

#### Content projection

| Slot | Selector | Content |
| --- | --- | --- |
| Header | `[neoCardHeader]` | Extra custom header content, projected into `neo-card-header` |
| Body | default `<ng-content />` | Main content, projected into `neo-card-body` |
| Footer | `[neoCardFooter]` | Footer actions, projected into `neo-card-footer` |

The header shows `header` as `<h2 class="neo-card-header-title neo-font-bold">` (font-size `1.25em`) and `subheader` as `<p class="neo-card-subheader neo-text-muted neo-font-bold">` (`0.75em`). Each part is rendered only when its input is non-empty. The header hides when empty (`:host(:empty)`), and the footer hides when empty.

Header and footer receive `[size]` resolved from the card, and the class `neo-card-no-border` when `divider` is `false`. Header `padding-bottom: var(--neo-spacing-2)` with `border-bottom: var(--neo-border)`; footer `padding-top: var(--neo-spacing-2)` with `border-top: var(--neo-border)`.

#### Clickable behavior

- When `clickable` is true: `role="button"`, `tabindex="0"` (unless disabled), pointer cursor, and Enter/Space keydown triggers a click.
- When `disabled` is true: capture-phase click listener blocks `click` events (`preventDefault` + `stopImmediatePropagation`) before your `(click)` binding runs. `aria-disabled="true"` is set. Keyboard activation is ignored.
- Disabled non-clickable card: `aria-disabled` and opacity/cursor from base rule still apply.
- The hover/active press effect comes from `.neo-clickable.neo-border-shadow` (shared with button).

#### Styles and layout

- Host: `position: relative`, `gap: var(--neo-spacing-3)`, `background-color: var(--neo-color-surface)`, `overflow: hidden`.
- Padding from component SCSS: `data-padding="none"` → `0`, `md` → `--neo-spacing-4` (1em), `lg` → `--neo-spacing-6` (1.5em).
- Size from component SCSS: `:host([data-size="xs|sm|md|lg|xl"])` sets `font-size` to the matching token.
- Radius uses the global `data-radius` rules (the host has `neo-component`).

#### Card parts

| Selector | Import | Inputs | Host classes | Purpose |
| --- | --- | --- | --- | --- |
| `neo-card-header` | `NeoCardHeaderComponent` | `header`, `subheader`, `size` (+ host props) | `neo-component`, `neo-card-header` | Title, subheader, projected header content |
| `neo-card-body` | `NeoCardBodyComponent` | `size` (+ host props) | `neo-component`, `neo-card-body`, `neo-font-normal` | Wraps body content |
| `neo-card-footer` | `NeoCardFooterComponent` | `size` (+ host props) | `neo-component`, `neo-card-footer` | Wraps footer content |

These parts are rendered automatically by `neo-card`; you usually do not use them directly unless you need custom composition.

#### Example

```html
<neo-card header="Card title" subheader="Card subtitle" padding="lg" radius="xl">
  <p>Card body.</p>
  <button neoCardFooter neoButton size="sm">Action</button>
</neo-card>

<neo-card header="Clickable" clickable (click)="onCardClick()">
  <p>Click or press Enter.</p>
</neo-card>
```

### Modal `neo-modal`

Selector: `neo-modal`. Fixed overlay that shows a dialog above a mask.

Import:

```ts
import { NeoModalComponent } from 'ng-neo-ui/neo-modal';
```

Host: `neo-flex neo-align-center neo-justify-center` plus `neo-modal-open` while visible and `neo-modal-closing` during close. Host attributes: `data-position`. The host is `position: fixed; inset: 0; z-index: 1000; padding: var(--neo-spacing-6); box-sizing: border-box`. When not in the open state, the host is `display: none`.

Important exception: the `neo-modal` **host** does not get `neo-component`, `neo-border-shadow` or `neo-modal` classes (its host directives only include `NeoHostDirective`). The inner `.neo-modal-dialog` gets `neoComponentBase`, which adds `neo-component`, `neo-border-shadow`, `neo-modal`; its `data-padding`, `data-radius`, `data-size` are set there. Host `style`/`styleClass` apply to the fixed overlay host, not the dialog.

#### Inputs

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `header` | `string` | `''` | Title in the modal header; also used as `aria-label` on the dialog when non-empty |
| `subheader` | `string` | `''` | Muted text under the title |
| `open` | `boolean` attribute | `false` | Shows the dialog. Use `[(open)]` with `openChange` |
| `closeOnMask` | `boolean` attribute | `true` | Mask click emits `openChange(false)` |
| `closeOnEscape` | `boolean` attribute | `true` | Escape key emits `openChange(false)` |
| `position` | `NeoModalPosition`: `center \| left \| right \| full` | `center` | Screen position and size |
| `padding` | `NeoContainerPadding`: `none \| md \| lg` | `md` | Dialog inner padding |
| `radius` | `NeoRadius` | `md` | Dialog corner radius (`full` not allowed) |
| `closeButtonRadius` | `NeoFullRadius` | `md` | Radius of the header close button |
| `size` | `NeoSize` | `md` | Base font size for the dialog and its parts |

Output:

| Output | Type | Description |
| --- | --- | --- |
| `openChange` | `boolean` | Emits `false` on close request (close button, mask click, Escape). This is not a `model()`; pair it with `[(open)]` |

Host props: `style`, `styleClass`, `responsiveSizeOptions` (on the host overlay).

#### Open/close behavior

- When `open` becomes true: the dialog becomes visible, `closing` is false, and after a tick the `.neo-modal-close` button in the header gets focus (if still open).
- When `open` becomes false while visible: `closing` is true for `300ms`, then the dialog is removed from the DOM. The close animation plays during that time. Component destroy clears the timer.
- Mask click calls `close()` only when `closeOnMask` is true. Escape is listened on `document:keydown.escape` and calls `close()` only when `open` is true and `closeOnEscape` is true.
- `close()` emits `openChange(false)`. The parent must bind `[(open)]` or handle `(openChange)` to actually close it.

#### Slots and structure

```html
<neo-modal header="Title" [(open)]="open">
  <strong neoModalHeader>Custom header</strong> <!-- goes into neo-modal-header -->
  <p>Body content</p>                           <!-- goes into neo-modal-body -->
  <div neoModalFooter>Actions</div>              <!-- goes into neo-modal-footer -->
</neo-modal>
```

- Dialog: `.neo-modal-dialog` with `role="dialog"`, `aria-modal="true"`, `aria-label` from `header`.
- Width: `min(32rem, 100%)`; `max-height: 100%`; `position: relative; z-index: 1`; column flex layout; gap `var(--neo-spacing-3)`; surface background; text color `--neo-color-text`.
- `position="left"`: host aligns to top-left, dialog height auto (up to full height), enters from the left (`neo-modal-left-*`, translateX from `-0.5rem`).
- `position="right"`: host aligns to top-right, dialog height auto, enters from the right (`neo-modal-right-*`, translateX from `+0.5rem`).
- `position="center"` (default): dialog enters with the shared Y slide from `-0.5rem` (starts above and moves down).
- `position="full"`: dialog `width: 100%; height: 100%; max-height: 100%`.
- `position="center"`: centered by host flex.
- Mask: `neo-mask.neo-modal-mask` behind the dialog, fades in with `neo-modal-fade-in`, removed at once during close. Default mask color `rgb(0 0 0 / 0.35)` with blur/grayscale from `neo-mask`.

#### Modal parts

| Selector | Import | Inputs | Outputs | Host classes |
| --- | --- | --- | --- | --- |
| `neo-modal-header` | `NeoModalHeaderComponent` | `header`, `subheader`, `closeButtonRadius`, `size` (+ host props) | `close` | `neo-component`, `neo-modal-header`, `neo-flex`, `neo-flex-column` |
| `neo-modal-body` | `NeoModalBodyComponent` | `size` (+ host props) | — | `neo-component`, `neo-modal-body`, `neo-flex-1` |
| `neo-modal-footer` | `NeoModalFooterComponent` | `size` (+ host props) | — | `neo-component`, `neo-modal-footer` |

Header details:

- Title `.neo-modal-header-title` (`h2`): margin 0, `1.25em`, bold.
- Subheader `.neo-modal-subheader` (`p`): margin 0, `0.75em`, muted, bold.
- Header padding-bottom `--neo-spacing-2`, `border-bottom: var(--neo-border)`.
- Close button: `button[neoButton]` with `icon`, `variant="outlined"`, `size`, `radius=closeButtonRadius`, `aria-label="Close"`, SVG X icon. Positioned absolute `top: -1em; right: -1em`; padding overridden to `--neo-spacing-1`.
- Header hides when empty? The modal header always shows the close button, so it does not hide.

Body details: `min-height: 0; overflow: auto; font-size: 1em; font-weight: 400`. It scrolls when content is taller than the dialog.

Footer details: hides when empty (`:host(:empty)`); padding-top `--neo-spacing-2`, `border-top: var(--neo-border)`.

#### Example

```html
<button neoButton (click)="open = true">Open modal</button>

<neo-modal header="Modal title" subheader="Modal subtitle" [(open)]="open" position="right">
  <p>Modal body.</p>
  <div neoModalFooter>
    <button neoButton variant="ghost" (click)="open = false">Cancel</button>
    <button neoButton (click)="open = false">Save</button>
  </div>
</neo-modal>
```

### Accordion `neo-accordion`

Selector: `neo-accordion`. Holds `neo-accordion-item` children.

Import:

```ts
import { NeoAccordionComponent } from 'ng-neo-ui/neo-accordion';
```

Host classes: `neo-component`, `neo-accordion`, `neo-flex`, `neo-flex-column`, `neo-gap-4`, `neo-text`. Host attribute `data-size`. Background `--neo-color-surface`.

#### Inputs

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `multiple` | `boolean` attribute | `false` | When false, only one item stays open; opening another closes the previous open item |
| `size` | `NeoSize` | `md` | Font size passed to all items (via `accordionSize`) |

Host props: `style`, `styleClass`, `responsiveSizeOptions`.

Behavior: the accordion finds its `NeoAccordionItemComponent` children via `contentChildren`. An effect keeps at most one open when `multiple` is false, keeping the item that newly opened. Another effect passes the resolved size to each item's `accordionSize` signal.

#### Accordion item `neo-accordion-item`

Import `NeoAccordionItemComponent`.

Host classes: `neo-component`, `neo-border-shadow`, `neo-accordion-item`, `neo-block`, `neo-text`. Class `neo-accordion-item-open` when expanded. Host attribute `data-size` (resolved size).

Inputs:

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `''` | Header text |
| `expanded` | `boolean` model | `false` | Open state. Use `[(expanded)]` |
| `size` | `NeoSize \| null` | `null` | Own font size. When null, uses the parent accordion resolved size |

Host props: `style`, `styleClass`, `responsiveSizeOptions`.

Exception: provides `NEO_RESPONSIVE_SIZE_DEFAULTS = null` at component level, so default responsive sizing is off for the item; it inherits the parent accordion size instead.

Item styles and template:

- Host: surface background, radius `--neo-radius-md` (always md; no radius input), shadow `--neo-shadow`, `overflow: hidden`, transition on transform/box-shadow. Hover moves by `--neo-press-offset-hover` with `--neo-shadow-hover`; active uses `--neo-press-offset-active` and `--neo-shadow-active`. Reduced motion removes transition.
- Trigger button: `.neo-accordion-trigger` with utility classes for flex, center alignment, space-between, gap-3, full width, clickable, bold, left text. Native `<button type="button">` with padding `var(--neo-spacing-3) var(--neo-spacing-4)`, transparent background, no border, inherit font. It has `aria-expanded`, `aria-controls`, id `neo-accordion-trigger-N`.
- Trigger focus ring uses `outline-offset: calc(-1 * var(--neo-focus-outline-offset) - 2px)` so the outline is inside the item and not clipped by `overflow: hidden`.
- Icon `.neo-accordion-icon` is `1.5em × 1.5em`, `flex: none` via utility. It is a chevron SVG that rotates with the trigger? The template has no rotation rule in SCSS; the icon is static. (The open state shows content, not an icon rotation.)
- Panel `.neo-accordion-panel` is a grid with `grid-template-rows: 0fr` and hidden visibility when closed, `1fr` and visible when open, animated over `300ms ease` with visibility delayed by 300ms when closing. The panel content wrapper `.neo-accordion-content` clips with `overflow: hidden; min-height: 0`. It has `role="region"`, `aria-labelledby`, id `neo-accordion-panel-N`, and `inert` when closed.
- Because the item registers with the parent accordion, clicking an item in single mode closes the other open items.

#### Accordion content `neo-accordion-content`

Import `NeoAccordionContentComponent`.

Inputs: `size` (`NeoSize`, default `md`) + host props (`style`, `styleClass`, `responsiveSizeOptions`).

Host classes: `neo-component`, `neo-accordion-content`, `neo-font-normal`; host attribute `data-size`. Styles: `display: block; min-height: 0; overflow: hidden; padding: 0 var(--neo-spacing-4)`. When inside an open item (`.neo-accordion-item-open` context), `padding-bottom: var(--neo-spacing-4)`.

#### Example

```html
<neo-accordion multiple>
  <neo-accordion-item label="Is it styled?">
    <p>Yes. Neo-brutalist styling is built in.</p>
  </neo-accordion-item>
  <neo-accordion-item label="Open by default" [expanded]="true">
    <p>This item starts open.</p>
  </neo-accordion-item>
</neo-accordion>
```

### Tabs `neo-tabs`

Selector: `neo-tabs`. Holds `neo-tab` children and renders a tab list and the active tab panel.

Import:

```ts
import { NeoTabsComponent } from 'ng-neo-ui/neo-tabs';
```

Host classes: `neo-component`, `neo-tabs`, `neo-flex`, `neo-flex-column`, `neo-gap-4`, `neo-text`. Conditional: `neo-tabs-vertical` when `orientation === 'vertical'`. Host attribute `data-size`. Background `--neo-color-surface`, color `--neo-color-text`.

#### Inputs

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `active` | `number` model | `0` | Active tab index. Use `[(active)]` |
| `orientation` | `'horizontal' \| 'vertical'` | `horizontal` | Tab list direction. `vertical` puts the list beside the panel |
| `size` | `NeoSize` | `md` | Font size passed to the tab list, buttons and body |
| `tabRadius` | `NeoFullRadius` | `md` | Corner radius of the tab buttons |
| `tabBodyRadius` | `NeoRadius` | `md` | Corner radius of the panel card |

Host props: `style`, `styleClass`, `responsiveSizeOptions`.

Computed `activeIndex` clamps `active` to `0..tabCount-1`, or `-1` when there are no tabs. `select(index)` ignores missing or disabled tabs. Disabled tabs cannot be selected.

Keyboard: `ArrowRight`/`ArrowLeft` (horizontal) or `ArrowDown`/`ArrowUp` (vertical) move to the next/previous enabled tab with wrap-around; `Home` moves to the first enabled tab; `End` moves to the last enabled tab. Focus moves with selection. Disabled tabs are skipped.

#### Tab child `neo-tab`

Import `NeoTabComponent`.

Selector `neo-tab`. Host is `display: none` and its template is only `<ng-template><ng-content /></ng-template>`; the tβ content is rendered by `neo-tab-body` through the template.

Inputs:

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `''` | Tab button text |
| `disabled` | `boolean` attribute | `false` | Blocks selection; skipped by keyboard navigation |
| `padding` | `NeoContainerPadding`: `none \| md \| lg` | `md` | Padding of the panel `neo-card` |

Exception: `neo-tab` has **no host directives** and no host props. It does not accept `style`, `styleClass`, `responsiveSizeOptions`, and it does not get the `neo-component` or `neo-tab` classes at runtime, even though `NEO_COMPONENTS.tab` lists them. Only `label`, `disabled`, `padding` are real inputs.

#### Tab list `neo-tab-list`

Import `NeoTabListComponent`. Rendered internally by `neo-tabs`.

Host classes: `neo-component`, `neo-tabs-list`, `neo-flex`, `neo-flex-wrap`, `neo-gap-2`; `role="tablist"`; `aria-orientation`; class `neo-tabs-list-vertical` when vertical; `data-size`. Host styles: `flex: 0 0 auto; min-width: 0`. Vertical: `flex-direction: column; flex-wrap: nowrap`, buttons `width: 100%`.

Inputs (mostly internal, set by `neo-tabs`):

| Input | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `tabs` | `readonly NeoTabComponent[]` | yes | — | Tab children to render |
| `activeIndex` | `number` | no | `0` | Active index |
| `tabIds` | `readonly { tab: string; panel: string }[]` | yes | — | Id pairs for ARIA linking |
| `orientation` | `'horizontal' \| 'vertical'` | no | `horizontal` | Direction |
| `size` | `NeoSize` | no | `md` | Button size |
| `tabRadius` | `NeoFullRadius` | no | `md` | Button radius |

Outputs: `select` (`number`, clicked tab index), `tabKeydown` (`{ event: KeyboardEvent; index: number }`).

Each tab button is a `button[neoButton]` with `variant="outlined"` when active, `variant="ghost"` otherwise; class `neo-tabs-tab`; class `neo-tabs-tab-active` when active; `role="tab"`; `aria-selected`; `aria-controls`; `tabindex` `0` for the active tab and `-1` for others; `disabled` from the tab. IDs come from `neo-tabs-N-tab-i` / `neo-tabs-N-panel-i` where `N` is a module-level counter.

#### Tab body `neo-tab-body`

Import `NeoTabBodyComponent`. Rendered internally by `neo-tabs`.

Host classes: `neo-component`, `neo-tabs-body`, `neo-flex-1`; `data-size`; `min-width: 0`.

Inputs:

| Input | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `tabs` | `readonly NeoTabComponent[]` | yes | — | Tabs whose panels to render |
| `activeIndex` | `number` | no | `0` | Active index |
| `tabIds` | `readonly { tab: string; panel: string }[]` | yes | — | Id pairs |
| `size` | `NeoSize` | no | `md` | Font size |
| `tabBodyRadius` | `NeoRadius` | no | `md` | Card radius for panels |

Template: one `.neo-tabs-panel` `div` per tab with `role="tabpanel"`, `aria-labelledby`, id, `tabindex="0"` only for the active panel; hidden (`display: none`) unless active. Each panel contains a `neo-card` with `[size]`, `[radius]="tabBodyRadius()"`, `[padding]="tab.padding()"`, and the tab template.

Panel enter animation: horizontal active panel slides down from above (`neo-tabs-panel-in`, translateY from `-0.5rem`, 300ms, `$neo-motion-enter-ease`); vertical active panel slides in from the left (`neo-tabs-panel-vertical-*`, translateX from `-0.5rem`). Reduced motion disables the animation.

#### Example

```html
<neo-tabs [(active)]="activeTab" orientation="vertical">
  <neo-tab label="Overview"><p>Overview panel.</p></neo-tab>
  <neo-tab label="Details" padding="lg"><p>Details panel.</p></neo-tab>
  <neo-tab label="Locked" disabled><p>Locked panel.</p></neo-tab>
</neo-tabs>
```

### Carousel `neo-carousel`

Selector: `neo-carousel`. Holds `neo-carousel-slide` children and shows a sliding window of slides.

Import:

```ts
import { NeoCarouselComponent } from 'ng-neo-ui/neo-carousel';
```

Host class: `neo-text` (plus `neo-component`, `neo-carousel` from `NeoComponentDirective`); `role="region"`, `aria-roledescription="carousel"`; host attribute `data-size`; host `display: block`; keydown handler on the host.

#### Inputs

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `active` | `number` model | `0` | First visible slide index. Use `[(active)]` |
| `loop` | `boolean` attribute | `true` | Wrap next/previous around the ends |
| `showControls` | `boolean` attribute | `true` | Show previous/next buttons |
| `showIndicators` | `boolean` attribute | `true` | Show the slide counter |
| `visible` | `number` (`numberAttribute`) | `1` | Number of slides shown at once; clamped to whole number `1..slideCount` |
| `autoplay` | `boolean` attribute | `false` | Automatically advance to the next slide |
| `interval` | `number` (`numberAttribute`) | `3000` | Milliseconds between autoplay moves; values that are not finite or `<= 0` fall back to `3000` |
| `padding` | `NeoContainerPadding`: `none \| md \| lg` | `md` | Padding of the card inside each slide |
| `size` | `NeoSize` | `md` | Font size passed to slides, controls and indicator |
| `controlsRadius` | `NeoFullRadius` | `md` | Radius of the previous/next buttons |

Host props: `style`, `styleClass`, `responsiveSizeOptions`.

#### Behavior

- `activeIndex`: clamps `active` to `0..maxStart`. `maxStart` is `count - 1` when looping, otherwise `max(count - visibleCount, 0)`.
- `slideCounter`: text like `1/3` or `007/126`, padded so both numbers have the width of the total count. The indicator shows `current/total`, where current is `activeIndex + 1`.
- Total slides = `neo-carousel-slide` children.
- `next()` moves to `activeIndex + 1` up to `maxStart`, or wraps to `0` when `loop`. `previous()` moves down, or wraps to `maxStart` when `loop`. `select(index)` clamps and moves. `moveTo` sets enter direction (`next` or `previous`), toggles `slideAlt` to restart the animation, and updates `active`.
- Autoplay: an effect reads `autoplay`, `interval`, slide count, and `activeIndex`, then restarts a `setInterval` that calls `advance()`; it stops when autoplay is off or there are no slides. The timer resets after every slide change, manual or automatic. Destroy clears it.
- Keyboard on the host: `ArrowRight` → next, `ArrowLeft` → previous, `Home` → first, `End` → last. All call `preventDefault()`.
- Controls: previous is disabled when `!canPrevious()` (`loop || activeIndex > 0`); next disabled when `!canNext()` (`loop || activeIndex < maxStart`).

#### Slides

Each slide renders inside `neo-carousel-controls`'s projected viewport:

```html
<div class="neo-carousel-viewport neo-flex neo-gap-3" aria-live="polite">
  <!-- one per slide -->
  <div class="neo-carousel-slide" role="group" aria-roledescription="slide"
       [class.neo-carousel-slide-active]="isVisible(i)"
       [class.neo-carousel-slide-alt]="..."
       [class.neo-carousel-slide-previous]="..."
       [attr.aria-label]="slide.label() || 'Slide ' + (i + 1) + ' of ' + slides().length"
       [attr.aria-hidden]="isVisible(i) ? null : 'true'">
    <neo-card [padding]="padding()" [size]="resolvedSize">
      <ng-container [ngTemplateOutlet]="slide.template" />
    </neo-card>
  </div>
</div>
```

- Slides are hidden unless in the visible window; active slides enter with `neo-carousel-next-*` or `neo-carousel-next-alt-*` (from the right, `0.5rem`) or `neo-carousel-previous-*` variants (from the left) over 300ms with `$neo-motion-enter-ease`.
- Viewport: `position: relative; flex: 1 1 auto; min-width: 0`.
- Slide: `display: none` default; active `display: block`; `flex: 1 1 0; min-width: 0`; gap `var(--neo-spacing-3)` from utility classes.
- Reduced motion disables slide animations.
- When `visible >= slideCount`, all slides are visible (still wrapped in a card).
- In loop mode, visibility wraps around (modulo arithmetic). The `active` value is the start index and can be any slide index; not limited to `count - visible`.

#### Carousel slide `neo-carousel-slide`

Import `NeoCarouselSlideComponent`.

Selector `neo-carousel-slide`; host `display: none` and template `<ng-template><ng-content /></ng-template>`.

Inputs:

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `''` | Accessible name for the slide (`aria-label`) |
| `size` | `NeoSize \| null` | `null` | Own size; null uses parent carousel resolved size |

Host props: `style`, `styleClass`, `responsiveSizeOptions` exist via host directives, but the host is hidden; the actual rendered slide uses the carousel template.

Exception: provides `NEO_RESPONSIVE_SIZE_DEFAULTS = null`; default responsive sizing is off, size inherits from the parent carousel.

#### Carousel controls `neo-carousel-controls`

Import `NeoCarouselControlsComponent`. Rendered by `neo-carousel`.

Host classes: `neo-component`, `neo-carousel-controls`, `neo-flex`, `neo-align-center`, `neo-gap-3`; `data-size`.

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `show` | `boolean` | `true` | When false, previous/next buttons are not rendered |
| `canPrevious` | `boolean` | `true` | When false, previous button is disabled |
| `canNext` | `boolean` | `true` | When false, next button is disabled |
| `size` | `NeoSize` | `md` | Button size |
| `controlsRadius` | `NeoFullRadius` | `md` | Button radius |

Outputs: `previous`, `next` (`void`).

Buttons are `button[neoButton]` with `icon`, `variant="outlined"`, `radius=controlsRadius`, class `neo-carousel-control`; the inner button gets `neo-flex-none`; padding overridden to `var(--neo-spacing-1)` in `neo-carousel-controls.component.scss` (which is not encapsulated in practice? It is component SCSS; it targets `.neo-carousel-control` inside the controls template, so it applies). Labels: `aria-label="Previous slide"` and `"Next slide"`. Note that the buttons use the default `size` from `neoButton`? They are not passed `[size]` in the template; the template sets `[radius]="controlsRadius()"` but not `[size]`; however the host's `data-size` does not inherit into the button's `size` input... The button's default size `md` applies and its own host responsive defaults will resolve. Wait: `neoButton` has `NeoHostDirective` with root defaults, so the button's effective size follows the root responsive defaults, not the carousel's resolved size, unless the input is passed. The template does not pass `[size]` to the control buttons. Let me verify: template:

```
<button neoButton icon variant="outlined" [radius]="controlsRadius()" class="...">
```

No `[size]`. So controls' inner buttons use default responsive sizing from root, not the carousel's size. That is an exception worth noting: the `size` input on `neo-carousel-controls` sets its host `data-size`, but the inner buttons do not receive it. The visual size of the icon buttons thus follows root defaults (or the button's own default). I should mention this accurately. Similarly, tabs tab list passes `[size]="size()"` to buttons, good. Carousel controls do not.

Wait, does button's `size` affect icon padding? Button default padding is em-based? `padding: var(--neo-spacing-2) var(--neo-spacing-3)` where spacing is em relative to button font-size. Button's font-size from data-size; default responsive root. So yes.

Also `neo-scrolltop` passes `[size]="neoHost.resolveSize(size())"` to inner button, good.

#### Carousel indicator `neo-carousel-indicator`

Import `NeoCarouselIndicatorComponent`.

Inputs: `text` (`string`, default `''`), `size` (`NeoSize`, default `md`) + host props.

Host classes: `neo-component`, `neo-carousel-indicator`, `neo-carousel-counter`, `neo-block`, `neo-text-center`, `neo-font-bold`; `data-size`; text content is `{{ text() }}`; `margin-top: var(--neo-spacing-4)`.

#### Example

```html
<neo-carousel [(active)]="activeSlide" [visible]="2" autoplay [interval]="2000">
  <neo-carousel-slide label="First"><p>First slide.</p></neo-carousel-slide>
  <neo-carousel-slide label="Second"><p>Second slide.</p></neo-carousel-slide>
  <neo-carousel-slide label="Third"><p>Third slide.</p></neo-carousel-slide>
</neo-carousel>
```

### Loader `neo-loader` and `NeoLoaderService`

#### Component

Selector: `neo-loader`. Add it once to your root template. It shows a fixed overlay when `NeoLoaderService.visible()` is true.

Import:

```ts
import { NeoLoaderComponent, NeoLoaderService } from 'ng-neo-ui/neo-loader';
```

Host classes: `neo-component`, `neo-loader`, `neo-flex`, `neo-align-center`, `neo-justify-center`; host attribute `data-size`. Host styles: `position: fixed; inset: 0; z-index: 1100; padding: var(--neo-spacing-4); box-sizing: border-box; pointer-events: none`. The loader layer sits above the modal (`z-index: 1000`).

Inputs:

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `NeoSize` | `md` | Font size passed to content, image and text |

Host props: `style`, `styleClass`, `responsiveSizeOptions`.

Template:

```html
@if (loader.visible()) {
  <neo-mask class="neo-loader-mask" />
  @if (loader.img() || loader.text()) {
    <neo-loader-content role="status" aria-live="polite" [size]="resolved">
      @if (loader.img(); as img) { <neo-loader-img [src]="img" [size]="resolved" /> }
      @if (loader.text()) { <neo-loader-text [text]="loader.text()" [size]="resolved" /> }
    </neo-loader-content>
  }
}
```

Notes:

- If the loader is visible but both `img` and `text` are empty, only the mask shows (dimmed, blurred page) and no content panel renders.
- Loader mask: `--neo-mask-color: rgb(0 0 0 / 0.25)` (lighter than the default 0.35) and `pointer-events: auto`. The host has `pointer-events: none`, so the panel and text do not take pointer events; the mask re-enables events only on itself. The mask has no click handler, so clicking it closes nothing.

Loader part components:

`neo-loader-content` (import `NeoLoaderContentComponent`):

- Inputs: `size` (`NeoSize`, default `md`) + host props.
- Host classes: `neo-component`, `neo-loader-content`, `neo-border-shadow`, `neo-loader-panel`, `neo-flex`, `neo-flex-column`, `neo-align-center`, `neo-gap-2`, `neo-text`; `data-size`.
- Styles: `position: relative; z-index: 1; max-width: min(24rem, 100%); padding: var(--neo-spacing-4); box-sizing: border-box; background-color: var(--neo-color-surface); border-radius: var(--neo-radius-md)`. It has border and shadow from `neo-border-shadow`; radius fixed to md (no radius input).

`neo-loader-img` (import `NeoLoaderImgComponent`):

- Inputs: `src` (`string`, default `''`), `size` (`NeoSize`, default `md`) + host props.
- Host: `data-size`; inner `<img class="neo-loader-img neo-block" [src]="src()" alt="neo-loader-img" />`.
- Style: `.neo-loader-img { min-width: 5em; height: auto; }`. The image alt text is fixed to `neo-loader-img`; the image is decorative? It is announced as "neo-loader-img". If you need custom alt, you cannot change it through inputs. (Exception.)

`neo-loader-text` (import `NeoLoaderTextComponent`):

- Inputs: `text` (`string`, default `''`), `size` (`NeoSize`, default `md`) + host props.
- Host classes: `neo-component`, `neo-loader-text`; `data-size`; inner `<p class="neo-loader-text neo-text-center">{{ text() }}</p>` with `font-size: 1em`.

#### `NeoLoaderService`

`providedIn: 'root'`. Injects `Router` optionally (`inject(Router, { optional: true })`) so it works without the router. It subscribes to `router.events` if a router exists.

```ts
import { inject } from '@angular/core';
import { NeoLoaderService } from 'ng-neo-ui';

const loader = inject(NeoLoaderService);
```

Readonly signals:

| Member | Type | Description |
| --- | --- | --- |
| `visible` | `Signal<boolean>` | True while the loader shows |
| `text` | `Signal<string>` | Current text (empty when hidden) |
| `img` | `Signal<string>` | Current image path (empty when hidden) |

Methods:

| Method | Signature | Description |
| --- | --- | --- |
| `show` | `(options?: NeoLoaderOptions) => void` | Shows the loader. Cancels route-loader flags. Starts auto-hide timer when `seconds > 0` |
| `hide` | `() => void` | Hides the loader, clears timers and route flags |
| `updateText` | `(text: string) => void` | Updates text while visible; no-op when hidden |
| `updateImg` | `(img: string) => void` | Updates image while visible; no-op when hidden |
| `enableRouteLoader` | `(options?: NeoLoaderOptions) => void` | Shows the loader on `NavigationStart` and hides it when navigation ends |
| `disableRouteLoader` | `() => void` | Stops route-driven loading |

`NeoLoaderOptions`:

```ts
interface NeoLoaderOptions {
  text?: string;   // text under the image
  img?: string;    // image path or URL
  seconds?: number; // auto-hide after this many seconds
}
```

Route loader behavior:

- On `NavigationStart`: route loader opens with `text` and `img`. If `seconds > 0`, a minimum timer starts.
- On `NavigationEnd`, `NavigationCancel`, or `NavigationError`: if no minimum timer is active, hides. If a minimum timer is active, hides when it fires, provided navigation is no longer pending.
- `seconds` with the route loader is a minimum visible time, not a maximum.
- Calling `show()` or `hide()` manually cancels route-loader tracking (`routeLoaderActive = false`, `routePending = false`).
- Without `enableRouteLoader`, router events do nothing.
- Timers are cleared in `open()` and `hide()`; the minimum timer is also cleared in `hide()`.
- `seconds <= 0` or `undefined` means no timer.

Important: the service does not have a `DestroyRef` hook to clear timers on app destroy (the component and root service live with the app), so timers live as long as the injector. Route subscription is ended with `takeUntilDestroyed(this.destroyRef)`.

#### Example

```ts
loader.show({ text: 'Loading...', img: 'loader.svg' });
loader.show({ text: 'Saving...', seconds: 3 });
loader.updateText('Almost done...');
loader.updateImg('loader-2.svg');
loader.hide();

loader.enableRouteLoader({ text: 'Loading page...', img: 'loader.svg' });
loader.enableRouteLoader({ text: 'Loading page...', seconds: 1 });
loader.disableRouteLoader();
```

### Scroll top `neo-scrolltop`

Selector: `neo-scrolltop`. Fixed button that appears after scrolling and scrolls back to the top.

Import:

```ts
import { NeoScrolltopComponent } from 'ng-neo-ui/neo-scrolltop';
```

Host classes: `neo-component`, `neo-scrolltop`; conditional `neo-scrolltop-show` (on screen) and `neo-scrolltop-closing` (exit animation). Host attributes: `data-target`, `data-behavior`, `data-position`; host inline style `--neo-scrolltop-offset`. Host styles: `position: fixed; inset-inline-end: var(--neo-scrolltop-offset, var(--neo-spacing-6)); bottom: ...; z-index: 100; display: none`. Shown state: `display: inline-flex`. Closing: `pointer-events: none`.

For `position="bottom-left"`: `inset-inline-end: auto; inset-inline-start: offset`. For `position="bottom-center"`: `inset-inline: 0; margin-inline: auto; width: fit-content`.

Enter/exit animation: `neo-scrolltop-in` on show, `neo-scrolltop-out` on closing, 300ms. Reduced motion removes animations.

#### Inputs

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `target` | `NeoScrolltopTarget`: `window \| parent` | `window` | `window` scrolls the page; `parent` scrolls the nearest scrollable parent |
| `behavior` | `NeoScrolltopBehavior`: `smooth \| auto` | `smooth` | Scroll behavior |
| `threshold` | `number` (`numberAttribute`) | `0.5` | Scroll point from `0` to `1` where the button shows; clamped to `0..1` |
| `label` | `string` | `Back to top` | Screen reader name (`aria-label`); also the button text when `text` is true |
| `position` | `NeoScrolltopPosition`: `bottom-right \| bottom-left \| bottom-center` | `bottom-right` | Screen corner |
| `offset` | `string` | `var(--neo-spacing-6, 1.5em)` | Distance from the screen edge; any CSS length |
| `size` | `NeoSize` | `md` | Button size (passed to inner `neoButton`) |
| `radius` | `NeoRadius` | `md` | Button radius (`full` not allowed) |
| `icon` | `boolean` attribute | `true` | Show the up-arrow SVG |
| `text` | `boolean` attribute | `false` | Show `label` as button text. When true, the inner button is not in icon mode |
| `autoHide` | `boolean` attribute | `false` | Hide the button after `hideAfter` ms without scrolling until the next scroll |
| `hideAfter` | `number` (`numberAttribute`) | `3000` | Auto-hide delay in milliseconds |

Host props: `style`, `styleClass`, `responsiveSizeOptions`.

#### Behavior and accessibility

- Visibility is determined by the scroll target. It shows when `maxScroll > 0`, `scrollTop > 0`, and `scrollTop >= maxScroll * threshold`. For `window`: `scrollTop = window.scrollY`, `maxScroll = document.documentElement.scrollHeight - window.innerHeight`. For `parent`: nearest ancestor with computed `overflow-y` of `auto`, `scroll`, or `overlay`; uses `scrollTop`, `scrollHeight - clientHeight`.
- Scroll listeners are bound after the first render (`afterNextRender`), and re-bound when `target` changes. `ngOnDestroy` unbinds and `DestroyRef` clears timers.
- `show`/`closing` control the enter and exit animations. `closing` lasts `SCROLLTOP_ANIMATION_MS = 300`.
- Auto-hide: when `autoHide` is true and the button becomes visible, a timer of `Math.max(0, hideAfter)` ms sets `autoHidden`; the next scroll clears it. Auto-hide reapplies on each visibility update.
- `scrollToTop()` uses `window.scrollTo({ top: 0, behavior })` or `parent.scrollTo({ top: 0, behavior })`. Does nothing on server (no `window`).
- Inner button is `button[neoButton]` with `type="button"`, `variant="outlined"`, `[icon]="!text()"`, `[size]="resolvedSize"`, `[radius]="radius()"`, `[label]="text() ? label() : ''"`, `aria-label` always `label()`. It renders the up arrow when `icon` is true and always has `aria-label`. The button has class `neo-scrolltop-button` with `padding: var(--neo-spacing-2)` (applied to the inner button host? The SCSS `.neo-scrolltop-button { padding: var(--neo-spacing-2); }` is in the scrolltop component stylesheet; the button is in the scrolltop template, so the scoped attribute applies to it). Because the button is an Angular component with its own host style padding, the component's host style may conflict; the scrolltop style sets `padding: var(--neo-spacing-2)` with the parent scope attribute; specificity of `:host` inside button (0,1,0 + attribute?) vs class... Either way, both are `--neo-spacing-2`-ish (button icon padding is 0.5em). The visible result is equal padding on all sides.
- Note: `size` and `radius` apply to the inner button, and the button's own host responsive defaults can override the passed `size` (same internal-part caveat). The scrolltop passes its resolved size to the button, but the button host directive computes root default responsive size; in normal use it matches the root defaults. With custom scrolltop `responsiveSizeOptions`, the inner button still uses root defaults. See [Responsive exceptions](#responsive-exceptions).

#### Example

```html
<neo-scrolltop />

<neo-scrolltop
  label="Go to top"
  text
  position="bottom-left"
  offset="2rem"
  size="md"
  [threshold]="0.75"
  autoHide
  [hideAfter]="3000"
/>
```

Parent target in a scrollable box:

```html
<div style="overflow-y: auto; height: 12rem">
  <neo-scrolltop target="parent" behavior="auto" />
  <p>Scroll box content...</p>
</div>
```

Inline styles on `neo-scrolltop` override its fixed positioning (for example sticky inside a box).

### Tooltip `neoTooltip`

Directive selector: `[neoTooltip]` on any element. Shows a bubble appended to `document.body` while active. It is not cut off by overflow or scrolling parents because it is fixed to the viewport.

Import:

```ts
import { NeoTooltipDirective } from 'ng-neo-ui/neo-tooltip';
```

#### Inputs

| Input | Type | Default | Description |
| --- | --- | --- | --- |
| `neoTooltip` | `string` | `''` | Tooltip text. Empty or whitespace text does not show |
| `tooltipPosition` | `NeoTooltipPosition`: `top \| bottom \| left \| right` | `top` | Preferred side of the element |
| `tooltipDelay` | `number` (`numberAttribute`) | `150` | Delay in ms before showing; negative values are treated as `0` |
| `tooltipTrigger` | `NeoTooltipTrigger`: `hover \| click` | `hover` | `hover` shows on mouse hover and keyboard focus; `click` shows on click |

No host props (`style`, `styleClass`, `responsiveSizeOptions`) — it is a plain attribute directive on your own element. Style the host as you need.

#### Behavior

- `hover` trigger: `mouseenter` / `focusin` start the show delay (`tooltipDelay`; negative clamps to 0, 0 shows immediately). `mouseleave` / `focusout` cancel the timer and hide. If text is empty/whitespace or already shown, enter does nothing.
- `click` trigger: `click` toggles. When shown, it adds a document click listener that hides on a click outside the host (inside host clicks are ignored). The tooltip also closes on Escape (`keydown.escape` on the host).
- Escape hides in both modes and cancels a pending delay.
- On show: creates or reuses a `div.neo-tooltip-bubble` with `role="tooltip"` and id `neo-tooltip-N` (N is a module-level counter), sets `data-position` to the resolved position, sets `textContent`, appends to `document.body`, links the host with `aria-describedby`, positions the bubble, and listens to `window` scroll (capture, passive) and resize (passive).
- Hiding removes the listeners, clears `aria-describedby`, and removes the bubble from the DOM. Destroy cleans up timers, listeners, bubble.
- Position: preferred side, flipped when it would overflow the viewport: `top`→`bottom`, `bottom`→`top`, `left`→`right`, `right`→`left`. Gap is `8px`; viewport margin is `8px`. Left/top are clamped within the viewport, and the resolved side is written to `data-position`.
- The directive does not create the bubble as an Angular component; there is no animation control beyond CSS. Bubble fades in with `neo-tooltip-fade-in` (300ms).

#### Bubble styles (global `_components.scss`)

```css
.neo-tooltip-bubble {
  position: fixed;
  z-index: 200;
  max-width: 16rem;
  padding: var(--neo-spacing-2) var(--neo-spacing-3);
  font-family: var(--neo-font-family);
  font-size: var(--neo-component-font-size-sm);
  line-height: var(--neo-line-height-normal);
  color: var(--neo-color-background);
  background: var(--neo-color-text);
  border: var(--neo-border);
  pointer-events: none;
  overflow-wrap: anywhere;
  animation: neo-tooltip-fade-in 300ms cubic-bezier(0.22, 1, 0.36, 1) both;
}
```

Reduced motion removes the animation. The bubble is inverted (background is text color, text is background color). It has no border radius (sharp corners) and no arrow. `max-width: 16rem`.

To override the bubble style, add global CSS after the library import:

```scss
.neo-tooltip-bubble {
  background: var(--neo-color-info);
  color: #ffffff;
  font-size: 12px;
}
```

#### Example

```html
<button neoButton neoTooltip="Saves your changes">Hover or focus me</button>
<button neoButton neoTooltip="Shows on click" tooltipTrigger="click">Click</button>
<button neoButton neoTooltip="Bottom" tooltipPosition="bottom" [tooltipDelay]="0">Bottom</button>
```

### Mask `neo-mask`

Selector: `neo-mask`. Shared overlay mask used by modal, search and loader.

Import:

```ts
import { NeoMaskComponent } from 'ng-neo-ui/shared';
```

- Template: empty. Host has `aria-hidden="true"` and `(click)="maskClick.emit()"`.
- Output `maskClick`: `void`.
- Styles: `position: absolute; inset: 0; display: block; background-color: var(--neo-mask-color, rgb(0 0 0 / 0.35)); -webkit-backdrop-filter: blur(4px) grayscale(1); backdrop-filter: blur(4px) grayscale(1);`.
- Components set the mask class and, in loader, `--neo-mask-color: rgb(0 0 0 / 0.25)`.

## Core directives

### `NEO_COMPONENT`

Injection token that holds the component key (`NeoComponentName`) for the current component. Components provide it with `{ provide: NEO_COMPONENT, useValue: '<name>' }`.

### `NeoComponentDirective`

Selector `[neoComponentBase]`, standalone.

Adds `NEO_DEFAULT_CLASS` (`neo-component`) and all classes listed in `NEO_COMPONENTS[name].classes` to the host element in its constructor. It reads `NEO_COMPONENT` from the injector and `ElementRef`. It does not remove classes later (classes are added once).

Used directly in templates: `neo-input` places `neoComponentBase` on the inner `<input>`, `neo-search` on its inner input, `neo-slider` on the range input, and `neo-modal` on `.neo-modal-dialog`. Most components include it in `hostDirectives` so the host element gets the classes.

### `NeoHostDirective`

Selector `[neoHost]`, standalone.

Provides the host inputs (`styleClass`, `style`, `responsiveSizeOptions`) for components that include it in `hostDirectives` with `inputs: ['style', 'styleClass', 'responsiveSizeOptions']`.

- `styleClass`: adds/removes classes with `Renderer2`; tracks the classes it previously added, so it removes only its own classes. String is split on `/\s+/`; array items are trimmed; empty entries are filtered.
- `style`: applies inline styles. With a string, parses `prop: value;` pairs (ignores parts without `:` or with empty prop/value). With an object, uses `Object.entries` and `String(raw)`. It removes the styles it previously set before applying the new ones. It does not remove unrelated inline styles added by your own code.
- `responsiveSizeOptions`: see [Global default responsive sizing](#global-default-responsive-sizing).
- `responsiveSize`: `computed<NeoSize | null>`; the resolved size for the current window width from per-instance options or defaults.
- `resolveSize(size)`: returns `responsiveSize() ?? size`. Overloaded to accept `NeoSize` or `NeoSize | null`.

Injecting `NeoHostDirective` inside a component gives access to `resolveSize` and `responsiveSize`.

### `NeoInputBaseDirective`

Abstract base directive (no selector) with shared inputs for `neo-input` and `neo-search`:

`radius` (`NeoFullRadius`, default `md`), `placeholder` (`''`), `name` (`''`), `value` (`''`), `disabled` (`booleanAttribute`, `false`), `required` (`booleanAttribute`, `false`), `autocomplete` (`''`), `maxlength` (`''`), `minlength` (`''`).

`neo-search` overrides `autocomplete` to `'off'`.

## Services

### `NeoThemeService`

See [Theme service](#theme-service).

### `NeoViewportService`

`providedIn: 'root'`.

| Member | Type | Description |
| --- | --- | --- |
| `width` | `Signal<number>` (readonly) | Current window width in pixels; `0` when `window` is undefined (SSR) |

- Initial value: `window.innerWidth` (or `0` without `window`).
- Constructor adds a passive window `resize` listener that updates the signal.
- The listener is not removed (root singleton, lives with the app).
- The service only tracks width; height is not tracked.
- No debounce/throttle; it updates on every resize event.

### `NeoLoaderService`

See [Loader](#loader-neo-loader-and-neoloaderservice).

## How to override everything

### 1. Override design tokens (colors, spacing, radius, etc.)

Add overrides after the library import in your global `styles.scss`:

```scss
@use "ng-neo-ui/styles/neo";

:root {
  --neo-color-success: #16a34a;
  --neo-border-width: 3px;
  --neo-radius-md: 10px;
  --neo-shadow: 6px 6px 0px var(--neo-color-shadow);
  --neo-spacing-4: 1.25em;
}
```

Because tokens are CSS custom properties, changing a token at runtime updates every component that uses it:

```ts
document.documentElement.style.setProperty('--neo-color-info', '#8b5cf6');
```

Per-subtree override:

```scss
.my-panel {
  --neo-color-surface: #fff8e1;
  --neo-radius-md: 0px;
}
```

Containers with `overflow: hidden` or fixed layouts still use the same tokens. Note that some component styles use fixed values rather than tokens:

- Card header title `1.25em` and subheader `0.75em` are fixed ratios of the card font size.
- Modal width `min(32rem, 100%)` is fixed.
- Loader content `max-width: min(24rem, 100%)`, padding `--neo-spacing-4`, radius `--neo-radius-md` (always md; no radius input).
- Accordion item radius is always `--neo-radius-md` (no radius input).
- Search dropdown radius is always `--neo-radius-md`; max height `12em`; padding `0.25em`.
- Search suggestion padding is `--neo-spacing-2`/`--neo-spacing-4`.
- Slider track width `10em`, height `1em`; thumb `1.75em`.
- Tooltip bubble max-width `16rem` and font size uses the `sm` component size token.
- Scrolltop z-index `100`, modal/search-host z-index `1000`, loader `1100`, tooltip `200`.
- Motion durations `300ms` in SCSS and in TS constants.
- Loading button disabled opacity `0.75`.

Override those with custom CSS (or `--neo-*` tokens where available).

### 2. Override the theme

The theme attributes are `data-neo-theme="light"` and `data-neo-theme="dark"` on `<html>` (or an ancestor). To override theme-specific colors, use selectors at least as specific as the library's, loaded after the import:

```scss
@use "ng-neo-ui/styles/neo";

/* Stronger specificity than [data-neo-theme="dark"] */
:root[data-neo-theme="dark"] {
  --neo-color-surface: #101010;
  --neo-color-text: #f5f5f5;
  --neo-color-border: #f5f5f5;
  --neo-color-shadow: #f5f5f5;
  --neo-color-text-muted: #b0b0b0;
}

:root[data-neo-theme="light"] {
  --neo-color-surface: #fffdf7;
}
```

Why `:root[data-neo-theme=...]`? The library uses `[data-neo-theme="dark"]` (specificity 0,1,0) and `:root, [data-neo-theme="light"]` (both 0,1,0 for the attribute part). `:root[data-neo-theme="dark"]` is 0,2,0, so it wins regardless of load order.

You can add a third custom theme by setting `data-neo-theme="my-theme"` manually (not via `NeoThemeService`, which is typed to `'light' | 'dark'`):

```scss
[data-neo-theme="my-theme"] {
  --neo-color-background: #1a1a2e;
  --neo-color-surface: #1a1a2e;
  --neo-color-text: #eaeaea;
  --neo-color-border: #eaeaea;
  --neo-color-shadow: #eaeaea;
  --neo-color-text-muted: #9a9ab0;
  --neo-color-surface-secondary: #262640;
}
```

But `NeoThemeService.initialTheme()` only recognizes `'light'` and `'dark'` from storage; if you use a custom theme, set the attribute yourself.

To change the storage key or add system-change listening, you need your own service; `NeoThemeService` has no configuration inputs.

### 3. Override fonts

See [How to override the font](#how-to-override-the-font). Quick version:

```scss
@use "ng-neo-ui/styles/neo";

:root {
  --neo-font-family: "My Font", monospace;
}
```

If you need to replace the bundled `@font-face` files, define your own `@font-face` with the same family name before or after the import; later declarations of the same family/weight override earlier ones.

### 4. Override responsive defaults

- Globally: provide `NEO_RESPONSIVE_SIZE_DEFAULTS` with a custom map.
- Turn off globally: provide `null`.
- Subtree/component: provide `NEO_RESPONSIVE_SIZE_DEFAULTS` in the component's `providers`.
- Per instance: `[responsiveSizeOptions]="{ base: 'sm', md: 'lg' }"`.
- Per instance off: `[responsiveSizeOptions]="{}"`.
- Breakpoints are an exported constant (`NEO_BREAKPOINTS`), not an injection token. To change breakpoint widths you must provide a new default map that works with the fixed widths, or patch/replace the config in source. The host directive always reads `NEO_BREAKPOINTS` directly. There is no token to override breakpoint widths in this version.

### 5. Override utility classes

Utilities are global classes. To override one, load a rule after the library import with equal or higher specificity:

```scss
@use "ng-neo-ui/styles/neo";

/* Same specificity (0,2,0) as the library rule, loaded later */
.neo-flex.neo-gap-4 {
  gap: 2rem;
}

/* Or use a more specific selector */
body .neo-text {
  color: #1d4ed8;
}
```

Remember that the compound flex modifiers require the container class on the same element: `.neo-flex.neo-gap-4`. A plain `.neo-gap-4` selector does not exist and will not work.

If you change spacing tokens, gap utilities update automatically because they use the tokens.

### 6. Override base and attribute styles

- Base rules (`.neo-component`, `.neo-border-shadow`, `.neo-clickable`, states, scrollbar) are in the global layer. Override tokens first (`--neo-transition`, `--neo-shadow`, `--neo-focus-outline-*`, etc.). For structural overrides, add rules after the import with equal or higher specificity.
- Attribute rules (`.neo-component[data-size="md"]`, etc.) have specificity 0,2,0. To change `data-size`/`data-radius`/`data-padding` behavior globally, override the same selector:
  ```scss
  .neo-component[data-radius="md"] {
    border-radius: 12px;
  }
  ```
  Or change the tokens (`--neo-radius-md`), which is simpler.
- Per-instance override: use `style` (inline styles beat global rules) or `styleClass` with a global custom class:
  ```html
  <neo-card style="max-width: 20rem" styleClass="my-card">...</neo-card>
  ```
  ```scss
  .my-card {
    border-color: var(--neo-color-info);
  }
  ```
  Because component styles are encapsulated, global rules you write for the host element need enough specificity; the host element is in the light DOM, so global classes apply. Inline `style` always wins for simple properties (it does not beat `!important`). For deeper inner elements (not the host), use tokens, the exposed CSS variables where available, or stronger selectors/`::ng-deep` (not recommended unless needed).

### 7. Override component-specific styles

- Component SCSS overrides are best done through tokens and exposed inputs (`variant`, `size`, `radius`, `padding`, `style`, `styleClass`).
- To change a specific component's host appearance globally, target the host element and class:
  ```scss
  neo-button.neo-button {
    letter-spacing: 0.02em;
  }
  ```
  Check the host class from the per-component docs.
- For component internals (for example the modal title or card header divider), use the exposed class names in global CSS:
  ```scss
  .neo-card-header {
    border-bottom-color: var(--neo-color-info);
  }
  .neo-modal-header-title {
    font-size: 1.5em;
  }
  .neo-input::placeholder {
    color: #555;
  }
  ```
  Specificity may need to be increased or `!important` used if the component's own `:host` / encapsulated rules win. Tokens are the cleanest override path.
- Search mask, card divider off, tooltip, scrollbar, icon button media, and the search highlight are global styles in `_components.scss`; override them after the import.

### 8. Override motion

- Motion variables and mixins are in `styles/_motion.scss` and can be imported with `@use "ng-neo-ui/styles/motion" as motion;` for your own components.
- The library's compiled motion durations are not exposed as CSS custom properties. To change them, override the animation/transition in CSS with higher specificity, or edit the source and rebuild. Keep TS timing constants in sync (see [Timing values in TypeScript](#timing-values-in-typescript)).
- `prefers-reduced-motion: reduce` already disables animations. You do not need to add anything.

### 9. Override z-index layers

The library uses these z-index values:

| Layer | z-index |
| --- | --- |
| Tooltip bubble | `200` |
| Scroll top | `100` |
| Modal host | `1000` |
| Search host when open | `1000` (mask inside is `-1`) |
| Loader host | `1100` |

Override on the host/global class if your app needs a different stacking order, for example:

```scss
neo-loader.neo-loader {
  z-index: 2000;
}
```

## Exceptions and known details

- **`neo-tab` has no host props and no applied classes.** It has no `hostDirectives`; `NEO_COMPONENTS.tab` lists `style`, `styleClass`, `responsiveSizeOptions`, and class `neo-tab`, but the component does not expose or apply them. Only `label`, `disabled`, `padding` work.
- **Modal host does not get `neo-component`.** Its host directives include only `NeoHostDirective`. The `.neo-modal-dialog` gets `neo-component`, `neo-border-shadow`, `neo-modal` via `neoComponentBase`. Host `style`/`styleClass` apply to the fixed overlay, not the dialog.
- **`neo-slider` size belongs to the inner input.** `NeoHostDirective` is on the host (for host props), but `data-size` and `data-radius` are on the inner range input. The host does not get `data-size`.
- **`neo-scrolltop` size and radius apply to the inner button.** The host gets host props and attributes `data-target`, `data-behavior`, `data-position`, but not `data-size` or `data-radius`. Inner `neoButton` also has its own responsive defaults and may use root defaults when rendered (see next item).
- **Internal parts use their own responsive defaults.** Card, modal, tab, carousel, accordion-content and loader internal parts include `NeoHostDirective` with the root `NEO_RESPONSIVE_SIZE_DEFAULTS`. They compute a responsive size from the viewport, which can override the size passed by their parent (normally equal to the same defaults). A parent custom `responsiveSizeOptions` does not propagate into those parts' own responsive calculation. To control them consistently, override root defaults or target those parts with their own inputs/tokens.
- **Accordion items and carousel slides default responsive sizing off.** Both provide `NEO_RESPONSIVE_SIZE_DEFAULTS = null`; they inherit size from their parent (`neo-accordion` / `neo-carousel`) unless `size` is set. Their own `responsiveSizeOptions` input still works when explicitly provided.
- **`neo-carousel-controls` inner buttons do not receive the controls `size`.** The template passes `radius` but not `size` to the inner `button[neoButton]`; those buttons use root responsive defaults or their own default `size`. The controls host does get `data-size` from the `size` input.
- **`neo-search` inherited inputs.** It uses `NeoInputBaseDirective` but has no `type`, `readonly`, `pattern`, or `inputmode` inputs. `autocomplete` defaults to `'off'`. The inner input type is always `text`. It has no value-change output besides `searchChange` (debounced) and `suggestionSelect`.
- **`neo-input` value is one-way.** `[value]` sets the value; there is no `valueChange` output or model.
- **Button `label` and projected content are separate.** Both render if both are provided. Only the label is replaced by `loadingLabel` while loading. The content span hides when empty. `loading` also sets native disabled and `aria-busy`.
- **Button loading opacity.** Disabled loading button uses fixed `opacity: 0.75`; regular disabled uses `--neo-disabled-opacity` (0.5).
- **Button ghost variant.** No border color (transparent), no shadow, no hover/active movement.
- **`--neo-color-varient-text` spelling.** The token name is intentionally spelled `varient` in the source. Use that spelling when overriding. It is defined only in the root/light block, so it stays `#ffffff` in dark theme too.
- **Semantic colors do not change with the theme.** `--neo-color-success`, `--neo-color-warning`, `--neo-color-danger`, `--neo-color-info` and the raw colors are set only in the root/light block. Dark mode keeps the same values.
- **`NeoThemeService` on the server.** The constructor calls `localStorage` without a `typeof window` guard. In SSR without a browser, it throws unless you avoid instantiating it on the server or provide a storage shim. The service also does not react to later `prefers-color-scheme` changes.
- **`NEO_BREAKPOINTS` is not injectable.** Breakpoint widths are read directly from the exported constant; only the default size map is injectable through `NEO_RESPONSIVE_SIZE_DEFAULTS`. The default map has no `sm` key even though the breakpoint exists.
- **`NeoPadding` type is unused.** Exported from core, but all container padding inputs use `NeoContainerPadding` (`none | md | lg`). Global `data-padding="sm"` exists in `_attributes.scss`.
- **Gap utility gap.** There is no `.neo-gap-5` utility, but `--neo-spacing-5` exists.
- **Flex modifiers are compound selectors.** Put `neo-gap-*`, `neo-align-*`, `neo-justify-*`, `neo-flex-row/column/wrap/nowrap` on the same element as `.neo-flex` or `.neo-inline-flex`.
- **Reset is global.** `_reset.scss` sets `* { padding: 0; margin: 0; }` for the whole app. If your app relies on default margins, restore them in your global styles.
- **Loader image alt is fixed.** `neo-loader-img` renders `<img alt="neo-loader-img">`; no input changes it. If the image is decorative, hide it visually or replace the loader composition.
- **Loader with no text and no image.** Shows only the mask, no content panel.
- **`neo-loader` route loader `seconds` is a minimum.** It is not a maximum. Manual `show`/`hide` resets route-loader flags.
- **`neo-modal` close is parent-controlled.** `close()` only emits `openChange(false)`; the modal hides when the parent sets `open` to false. Escape and mask use the same path. The close animation takes `300ms`; `visible` stays true during closure.
- **Accordion item radius has no input.** Always `--neo-radius-md`; shadow/border come from `neo-border-shadow`; hover/active movement applies to the item itself and is not disabled by an input (no disabled input on the item).
- **Accordion trigger icon is static.** The chevron SVG has no rotation rule in the SCSS; open state is shown by content visibility and panel height.
- **Search suggestion highlight requires CSS Custom Highlight API.** Browsers without `CSS.highlights` and `Highlight` skip highlighting without error. Highlight styling is global `::highlight(neo-search-match)`.
- **Search dropdown tracking uses `$index`.** Reordering `suggestions` reuses indexes; item identity is not tracked by value.
- **Search custom placeholder hides on focus.** It shows while empty and not focused; roll animation only runs when there are at least 2 roll items.
- **Search page mask dismisses until next input.** On mask click, the dropdown closes and the input blurs (`dismissed` becomes true). On each `input` event, `dismissed` is set to `value === ''`, so typing a non-empty value re-enables the dropdown and clearing the input keeps it dismissed. Selecting a suggestion also sets `dismissed` to true.
- **`neo-search` default placeholder when custom placeholder is active.** The native placeholder becomes a single space; it is not visible.
- **Tooltip bubble is plain DOM.** It is appended to `body`, has `role="tooltip"`, is linked by `aria-describedby`, and is removed on hide. It is not created through an Angular template, so you cannot pass Angular bindings or child content; text only. Triggering with `click` adds a document click listener only while shown.
- **Scrolltop parent target.** `parent` finds the nearest ancestor with `overflow-y` `auto`, `scroll`, or `overlay`. If none exists, it does nothing and the button stays hidden. Binding happens after first render; if the parent changes size without scroll events, visibility updates only on scroll/input changes.
- **Scrolltop with fixed position.** It is `position: fixed` by default; inline `style` can override it (for example `position: sticky`) as shown in the demo.
- **No icon library.** The library ships inline SVGs for its own controls (search icon, close, arrows, chevrons) and expects your own `img`/`svg` for icon buttons. `neo-tw-*` classes are not included; only the utilities listed above exist.
- **No responsive utility classes.** Use `responsiveSizeOptions`, media queries, or custom utilities.

## License

MIT
