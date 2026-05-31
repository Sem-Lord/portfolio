import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { EXPERIENCES } from '../../core/data/portfolio.data';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExperienceComponent {
  protected readonly experiences  = EXPERIENCES;
  protected readonly openIndex    = signal<number>(0);

  protected toggle(index: number): void {
    this.openIndex.set(this.openIndex() === index ? -1 : index);
  }

  protected isOpen(index: number): boolean {
    return this.openIndex() === index;
  }
}
