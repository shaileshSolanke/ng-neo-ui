/** CSS classes and public inputs of one neo component. */
export interface NeoComponentDefinition {
  /** CSS classes that every instance of the component gets. */
  classes: readonly string[];
  /** Names of the public inputs of the component. */
  attributes: readonly string[];
}

/** Names, classes and inputs of all neo components and their child parts. */
export const NEO_COMPONENTS = {
  /** Button: clickable action with label, icon, variant and loading state. */
  button: {
    classes: ['neo-border-shadow', 'neo-clickable', 'neo-button'],
    attributes: [
      'style',
      'styleClass',
      'responsiveSizeOptions',
      'variant',
      'size',
      'radius',
      'type',
      'label',
      'loadingLabel',
      'disabled',
      'loading',
      'icon',
    ],
  },
  /** Input: one line text field with size, radius and native input options. */
  input: {
    classes: ['neo-border-shadow', 'neo-input'],
    attributes: [
      'style',
      'styleClass',
      'responsiveSizeOptions',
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
  /** Search: input with custom placeholder, suggestions dropdown and mask. */
  search: {
    classes: ['neo-border-shadow', 'neo-input', 'neo-input-search'],
    attributes: [
      'style',
      'styleClass',
      'responsiveSizeOptions',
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
      'loading',
    ],
  },
  /** Slider: range input with size, min, max, step and optional value label. */
  slider: {
    classes: ['neo-border-shadow', 'neo-slider'],
    attributes: [
      'style',
      'styleClass',
      'responsiveSizeOptions',
      'min',
      'max',
      'step',
      'value',
      'disabled',
      'showValue',
      'radius',
      'size',
    ],
  },
  /** Link: styled anchor with variant, size and disabled state. */
  link: {
    classes: ['neo-clickable', 'neo-link'],
    attributes: [
      'style',
      'styleClass',
      'responsiveSizeOptions',
      'variant',
      'size',
      'disabled',
    ],
  },
  /** Card: bordered container with header, body and footer. */
  card: {
    classes: ['neo-border-shadow', 'neo-card'],
    attributes: [
      'style',
      'styleClass',
      'responsiveSizeOptions',
      'header',
      'subheader',
      'clickable',
      'divider',
      'disabled',
      'padding',
      'radius',
      'size',
    ],
  },
  /** Card header: title and subheader part of the card. */
  cardHeader: {
    classes: ['neo-card-header'],
    attributes: [
      'style',
      'styleClass',
      'responsiveSizeOptions',
      'header',
      'subheader',
      'size',
    ],
  },
  /** Card body: main content part of the card. */
  cardBody: {
    classes: ['neo-card-body'],
    attributes: ['style', 'styleClass', 'responsiveSizeOptions', 'size'],
  },
  /** Card footer: action part of the card. */
  cardFooter: {
    classes: ['neo-card-footer'],
    attributes: ['style', 'styleClass', 'responsiveSizeOptions', 'size'],
  },
  /** Modal: dialog over a mask, with header, body and footer. */
  modal: {
    classes: ['neo-border-shadow', 'neo-modal'],
    attributes: [
      'style',
      'styleClass',
      'responsiveSizeOptions',
      'header',
      'subheader',
      'open',
      'closeOnMask',
      'closeOnEscape',
      'position',
      'padding',
      'radius',
      'closeButtonRadius',
      'size',
    ],
  },
  /** Modal header: title, subheader and close button part of the modal. */
  modalHeader: {
    classes: ['neo-modal-header'],
    attributes: [
      'style',
      'styleClass',
      'responsiveSizeOptions',
      'header',
      'subheader',
      'closeButtonRadius',
      'size',
    ],
  },
  /** Modal body: scrollable content part of the modal. */
  modalBody: {
    classes: ['neo-modal-body'],
    attributes: ['style', 'styleClass', 'responsiveSizeOptions', 'size'],
  },
  /** Modal footer: action part of the modal. */
  modalFooter: {
    classes: ['neo-modal-footer'],
    attributes: ['style', 'styleClass', 'responsiveSizeOptions', 'size'],
  },
  /** Accordion: group of expandable items, one or many open at a time. */
  accordion: {
    classes: ['neo-accordion'],
    attributes: [
      'style',
      'styleClass',
      'responsiveSizeOptions',
      'multiple',
      'size',
    ],
  },
  /** Accordion item: one expandable section with a label and content. */
  accordionItem: {
    classes: ['neo-border-shadow', 'neo-accordion-item'],
    attributes: [
      'style',
      'styleClass',
      'responsiveSizeOptions',
      'label',
      'expanded',
      'size',
    ],
  },
  /** Accordion content: the panel that opens inside an accordion item. */
  accordionContent: {
    classes: ['neo-accordion-content'],
    attributes: ['style', 'styleClass', 'responsiveSizeOptions', 'size'],
  },
  /** Tabs: tab list with tab buttons and tab bodies. */
  tabs: {
    classes: ['neo-tabs'],
    attributes: [
      'style',
      'styleClass',
      'responsiveSizeOptions',
      'active',
      'orientation',
      'size',
      'tabRadius',
      'tabBodyRadius',
    ],
  },
  /** Tab list: row or column of tab buttons. */
  tabList: {
    classes: ['neo-tabs-list'],
    attributes: [
      'style',
      'styleClass',
      'responsiveSizeOptions',
      'orientation',
      'size',
      'tabRadius',
    ],
  },
  /** Tab: one tab button with a label and disabled state. */
  tab: {
    classes: ['neo-tab'],
    attributes: [
      'style',
      'styleClass',
      'responsiveSizeOptions',
      'label',
      'disabled',
      'padding',
      'size',
    ],
  },
  /** Tab body: content panel that shows for the active tab. */
  tabBody: {
    classes: ['neo-tabs-body'],
    attributes: [
      'style',
      'styleClass',
      'responsiveSizeOptions',
      'size',
      'tabBodyRadius',
    ],
  },
  /** Carousel: slides with optional controls, indicators and autoplay. */
  carousel: {
    classes: ['neo-carousel'],
    attributes: [
      'style',
      'styleClass',
      'responsiveSizeOptions',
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
  /** Carousel controls: previous and next buttons of the carousel. */
  carouselControls: {
    classes: ['neo-carousel-controls'],
    attributes: [
      'style',
      'styleClass',
      'responsiveSizeOptions',
      'show',
      'canPrevious',
      'canNext',
      'size',
      'controlsRadius',
    ],
  },
  /** Carousel indicator: one dot or label that selects a slide. */
  carouselIndicator: {
    classes: ['neo-carousel-indicator'],
    attributes: [
      'style',
      'styleClass',
      'responsiveSizeOptions',
      'text',
      'size',
    ],
  },
  /** Carousel slide: one page of content in the carousel. */
  carouselSlide: {
    classes: ['neo-carousel-slide'],
    attributes: [
      'style',
      'styleClass',
      'responsiveSizeOptions',
      'label',
      'size',
    ],
  },
  /** Loader: fixed overlay with a mask, an image and text. */
  loader: {
    classes: ['neo-loader'],
    attributes: ['style', 'styleClass', 'responsiveSizeOptions', 'size'],
  },
  /** Loader content: panel that holds the loader image and text. */
  loaderContent: {
    classes: ['neo-loader-content', 'neo-border-shadow'],
    attributes: ['style', 'styleClass', 'responsiveSizeOptions', 'size'],
  },
  /** Loader image: picture shown inside the loader. */
  loaderImg: {
    classes: ['neo-loader-img'],
    attributes: ['style', 'styleClass', 'responsiveSizeOptions', 'src', 'size'],
  },
  /** Loader text: message shown inside the loader. */
  loaderText: {
    classes: ['neo-loader-text'],
    attributes: [
      'style',
      'styleClass',
      'responsiveSizeOptions',
      'text',
      'size',
    ],
  },
  /** Search dropdown: panel that holds the search suggestions and states. */
  searchDropdown: {
    classes: ['neo-search-dropdown'],
    attributes: ['style', 'styleClass', 'responsiveSizeOptions', 'size'],
  },
  /** Search empty: template shown when a valid search has no suggestions. */
  searchEmpty: {
    classes: ['neo-search-empty'],
    attributes: ['style', 'styleClass', 'responsiveSizeOptions', 'size'],
  },
  /** Search placeholder: wrapper around the custom placeholder content. */
  searchPlaceholder: {
    classes: ['neo-search-placeholder'],
    attributes: ['style', 'styleClass', 'responsiveSizeOptions', 'size'],
  },
  /** Search placeholder roll: one item template of the rolling placeholder. */
  searchPlaceholderRoll: {
    classes: ['neo-search-placeholder-roll'],
    attributes: ['style', 'styleClass', 'responsiveSizeOptions', 'size'],
  },
  /** Search skeleton: template shown while the first results load. */
  searchSkeleton: {
    classes: ['neo-search-skeleton'],
    attributes: ['style', 'styleClass', 'responsiveSizeOptions', 'size'],
  },
  /** Search suggestion: template shown for each suggestion item. */
  searchSuggestion: {
    classes: ['neo-search-suggestions'],
    attributes: ['style', 'styleClass', 'responsiveSizeOptions', 'size'],
  },
  /** Mask: overlay backdrop used behind modal, search and loader. */
  mask: {
    classes: ['neo-mask'],
    attributes: ['style', 'styleClass', 'responsiveSizeOptions', 'size'],
  },
  /** Scrolltop: button that scrolls the page or a parent back to the top. */
  scrolltop: {
    classes: ['neo-scrolltop'],
    attributes: [
      'style',
      'styleClass',
      'responsiveSizeOptions',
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

/** Name of a neo component or child part in NEO_COMPONENTS. */
export type NeoComponentName = keyof typeof NEO_COMPONENTS;

/** Base class that every neo component gets. */
export const NEO_DEFAULT_CLASS = 'neo-component';
