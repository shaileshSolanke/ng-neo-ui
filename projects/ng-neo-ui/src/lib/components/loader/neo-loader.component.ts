import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import type { NeoSize } from '../neo.types';
import { NeoLoaderService } from '../../services/neo-loader.service';
import {
  NEO_COMPONENT,
  NeoComponentDirective,
} from '../../directives/neo-component.directive';
import { NeoLoaderContentComponent } from './components/neo-loader-content.component';
import { NeoLoaderImgComponent } from './components/neo-loader-img.component';
import { NeoLoaderTextComponent } from './components/neo-loader-text.component';

@Component({
  selector: 'neo-loader',
  standalone: true,
  templateUrl: './neo-loader.component.html',
  styleUrl: './neo-loader.component.scss',
  imports: [
    NeoLoaderContentComponent,
    NeoLoaderImgComponent,
    NeoLoaderTextComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [NeoComponentDirective],
  providers: [{ provide: NEO_COMPONENT, useValue: 'loader' }],
  host: {
    class: 'neo-flex neo-align-center neo-justify-center',
    '[attr.data-size]': 'size()',
  },
})
export class NeoLoaderComponent {
  /** Font size of the loader text. */
  readonly size = input<NeoSize>('md');

  protected readonly loader = inject(NeoLoaderService);
}
