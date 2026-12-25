import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NeoLoaderService } from '../../services/neo-loader.service';

@Component({
  selector: 'neo-loader',
  standalone: true,
  templateUrl: './neo-loader.component.html',
  styleUrl: './neo-loader.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NeoLoaderComponent {
  protected readonly loader = inject(NeoLoaderService);
}
