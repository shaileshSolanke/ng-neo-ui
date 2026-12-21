export interface NeoComponentDefinition {
  classes: readonly string[];
  attributes: readonly string[];
}

export const NEO_COMPONENTS = {
  button: {
    classes: ['neo-border-shadow', 'neo-button'],
    attributes: [
      'variant',
      'size',
      'radius',
      'type',
      'label',
      'disabled',
      'loading',
    ],
  },
  link: {
    classes: ['neo-link'],
    attributes: ['variant', 'size', 'disabled'],
  },
} as const satisfies Record<string, NeoComponentDefinition>;

export type NeoComponentName = keyof typeof NEO_COMPONENTS;

export const NEO_DEFAULT_CLASS = 'neo-component';
