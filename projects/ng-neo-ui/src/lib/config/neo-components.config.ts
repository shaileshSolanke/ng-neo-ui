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
  input: {
    classes: ['neo-border-shadow', 'neo-input'],
    attributes: [
      'size',
      'radius',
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
  search: {
    classes: ['neo-border-shadow', 'neo-input', 'neo-input-search'],
    attributes: [
      'size',
      'radius',
      'placeholder',
      'name',
      'value',
      'disabled',
      'required',
      'autocomplete',
      'maxlength',
      'minlength',
      'searchLabel',
      'suggestions',
    ],
  },
  slider: {
    classes: ['neo-border-shadow', 'neo-slider'],
    attributes: ['min', 'max', 'step', 'value', 'disabled', 'showValue', 'radius'],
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
      'size',
    ],
  },
  cardHeader: {
    classes: ['neo-card-header'],
    attributes: ['header', 'subheader', 'size'],
  },
  cardBody: {
    classes: ['neo-card-body'],
    attributes: ['size'],
  },
  cardFooter: {
    classes: ['neo-card-footer'],
    attributes: ['size'],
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
      'closeButtonRadius',
      'size',
    ],
  },
  modalHeader: {
    classes: ['neo-modal-header'],
    attributes: ['header', 'subheader', 'closeButtonRadius', 'size'],
  },
  modalBody: {
    classes: ['neo-modal-body'],
    attributes: ['size'],
  },
  modalFooter: {
    classes: ['neo-modal-footer'],
    attributes: ['size'],
  },
  accordion: {
    classes: ['neo-accordion'],
    attributes: ['multiple', 'size'],
  },
  accordionItem: {
    classes: ['neo-border-shadow', 'neo-accordion-item'],
    attributes: ['label', 'expanded', 'size'],
  },
  accordionContent: {
    classes: ['neo-accordion-content'],
    attributes: ['size'],
  },
  tabs: {
    classes: ['neo-tabs'],
    attributes: [
      'active',
      'orientation',
      'size',
      'tabRadius',
      'tabBodyRadius',
    ],
  },
  tabList: {
    classes: ['neo-tabs-list'],
    attributes: ['orientation', 'size', 'tabRadius'],
  },
  tab: {
    classes: ['neo-tab'],
    attributes: ['label', 'disabled'],
  },
  tabBody: {
    classes: ['neo-tabs-body'],
    attributes: ['size', 'tabBodyRadius'],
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
      'padding',
      'size',
      'controlsRadius',
    ],
  },
  carouselControls: {
    classes: ['neo-carousel-controls'],
    attributes: ['show', 'canPrevious', 'canNext', 'size', 'controlsRadius'],
  },
  carouselIndicator: {
    classes: ['neo-carousel-indicator'],
    attributes: ['text', 'size'],
  },
  carouselSlide: {
    classes: ['neo-carousel-slide'],
    attributes: ['label', 'size'],
  },
  loader: {
    classes: ['neo-loader'],
    attributes: ['size'],
  },
  loaderContent: {
    classes: ['neo-loader-content', 'neo-border-shadow'],
    attributes: ['size'],
  },
  loaderImg: {
    classes: ['neo-loader-img'],
    attributes: ['src', 'size'],
  },
  loaderText: {
    classes: ['neo-loader-text'],
    attributes: ['text', 'size'],
  },
  scrolltop: {
    classes: ['neo-scrolltop'],
    attributes: [
      'target',
      'behavior',
      'threshold',
      'label',
      'position',
      'offset',
      'size',
      'radius',
      'icon',
      'text',
      'autoHide',
      'hideAfter',
    ],
  },
} as const satisfies Record<string, NeoComponentDefinition>;

export type NeoComponentName = keyof typeof NEO_COMPONENTS;

export const NEO_DEFAULT_CLASS = 'neo-component';
