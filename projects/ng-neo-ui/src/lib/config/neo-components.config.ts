export interface NeoComponentDefinition {
  classes: readonly string[];
  attributes: readonly string[];
}

export const NEO_COMPONENTS = {
  button: {
    classes: ['neo-border-shadow', 'neo-clickable', 'neo-button'],
    attributes: [
      'variant',
      'size',
      'radius',
      'type',
      'label',
      'disabled',
      'loading',
      'icon',
    ],
  },
  text: {
    classes: ['neo-border-shadow', 'neo-text'],
    attributes: [
      'radius',
      'search',
      'type',
      'placeholder',
      'name',
      'value',
      'disabled',
      'readonly',
      'required',
      'autocomplete',
      'maxlength',
      'minlength',
      'pattern',
      'inputmode',
    ],
  },
  slider: {
    classes: ['neo-border-shadow', 'neo-slider'],
    attributes: ['min', 'max', 'step', 'value', 'disabled', 'showValue'],
  },
  link: {
    classes: ['neo-clickable', 'neo-link'],
    attributes: ['variant', 'size', 'disabled'],
  },
  divider: {
    classes: ['neo-divider'],
    attributes: ['orientation', 'variant', 'margin'],
  },
  card: {
    classes: ['neo-border-shadow', 'neo-card'],
    attributes: [
      'header',
      'subheader',
      'clickable',
      'disabled',
      'padding',
      'radius',
    ],
  },
  modal: {
    classes: ['neo-border-shadow', 'neo-modal'],
    attributes: [
      'header',
      'subheader',
      'open',
      'closeOnMask',
      'closeOnEscape',
      'padding',
      'radius',
    ],
  },
  accordion: {
    classes: ['neo-accordion'],
    attributes: ['multiple'],
  },
  accordionItem: {
    classes: ['neo-border-shadow', 'neo-accordion-item'],
    attributes: ['label', 'expanded'],
  },
  tabs: {
    classes: ['neo-tabs'],
    attributes: ['active'],
  },
  carousel: {
    classes: ['neo-carousel'],
    attributes: [
      'active',
      'loop',
      'showControls',
      'showIndicators',
      'visible',
      'autoplay',
      'interval',
    ],
  },
} as const satisfies Record<string, NeoComponentDefinition>;

export type NeoComponentName = keyof typeof NEO_COMPONENTS;

export const NEO_DEFAULT_CLASS = 'neo-component';
