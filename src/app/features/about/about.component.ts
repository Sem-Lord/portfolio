import { ChangeDetectionStrategy, Component } from '@angular/core';

const TRAITS = [
  { icon: '🎯', label: 'Autonome' },
  { icon: '🤝', label: 'Esprit d\'équipe' },
  { icon: '🔍', label: 'Curieux' },
  { icon: '⚡', label: 'Rigoureux' },
] as const;

const HIGHLIGHTS = [
  { value: '4+', label: 'Ans d\'expérience' },
  { value: '7+', label: 'Applications en prod' },
  { value: '2',  label: 'Stages réalisés' },
  { value: 'Bac+5', label: 'Mastère Tech Lead' },
] as const;

@Component({
  selector: 'app-about',
  standalone: true,
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutComponent {
  protected readonly traits     = TRAITS;
  protected readonly highlights = HIGHLIGHTS;
}
