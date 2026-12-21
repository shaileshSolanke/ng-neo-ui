# NgNeoUi

Standalone Angular 18 UI components.

## Usage

Import the components and their public style entry point:

```scss
@use "ng-neo-ui/styles/neo";
```

```ts
import { NeoButtonComponent, NeoLinkComponent } from 'ng-neo-ui';
```

Use projected text, or the button `label` input for simple labels:

```html
<button neoButton (click)="save()">Save</button>
<button neoButton label="Save"></button>
<button neoButton loading label="Saving"></button>
<a neoLink href="https://angular.dev">Angular docs</a>
```

Use boolean inputs as bare attributes. For example, use `disabled` and `loading` instead of `disabled="true"`.

Component input types are exported from the package root:

```ts
import type { NeoRadius, NeoSize, NeoVariant } from 'ng-neo-ui';
```

## Theming

The public style entry point imports one token set. Set `data-neo-theme="light"` or `data-neo-theme="dark"` on a parent element to switch themes.

Use the exported `NeoThemeService` to toggle the theme, save the choice, and apply it to the document:

```ts
import { NeoThemeService } from 'ng-neo-ui';

readonly themeService = inject(NeoThemeService);
```

```html
<button neoButton variant="outline" (click)="themeService.toggle()">
  {{ themeService.theme() === 'dark' ? 'Light mode' : 'Dark mode' }}
</button>
```

The service reads a saved theme first. On the first visit, it uses the operating system color scheme.

## Component configuration

Component classes and supported attributes are listed in one file:

```
projects/ng-neo-ui/src/lib/config/neo-components.config.ts
```

Each entry lists the component classes and its public attributes. The `neo-component` class is added to every component by default. For example, the button entry adds `neo-border-shadow` and `neo-button`, while the link entry adds `neo-link` only.

A shared `NeoComponentDirective` applies these classes. A component uses it with `hostDirectives` and provides its config key:

```ts
hostDirectives: [NeoComponentDirective],
providers: [{ provide: NEO_COMPONENT, useValue: 'button' }],
```

Keep typed `input()` declarations and dynamic attribute bindings on the component. Angular needs them for type checking.

### Add a new component

1. Add an entry to `NEO_COMPONENTS` with its classes and attributes.
2. Add `hostDirectives: [NeoComponentDirective]` to the component.
3. Add `providers: [{ provide: NEO_COMPONENT, useValue: '<entry name>' }]`.
4. Add the typed inputs and dynamic host bindings.
5. Do not add static classes to the component `host` block.

## Build and tests

```bash
ng build ng-neo-ui
ng test ng-neo-ui
```
