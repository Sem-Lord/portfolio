import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnInit,
  signal,
  inject,
  PLATFORM_ID,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { SKILL_GROUPS } from '../../core/data/portfolio.data';

@Component({
  selector: 'app-skills',
  standalone: true,
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SkillsComponent implements OnInit {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly el         = inject(ElementRef);

  protected readonly skillGroups = SKILL_GROUPS;
  protected readonly animated    = signal(false);

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          this.animated.set(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(this.el.nativeElement);
  }
}
