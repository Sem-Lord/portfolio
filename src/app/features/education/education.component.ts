import { ChangeDetectionStrategy, Component } from '@angular/core';
import { EDUCATION, CERTIFICATES } from '../../core/data/portfolio.data';

@Component({
  selector: 'app-education',
  standalone: true,
  templateUrl: './education.component.html',
  styleUrl: './education.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EducationComponent {
  protected readonly education     = EDUCATION;
  protected readonly certificates  = CERTIFICATES;
}
