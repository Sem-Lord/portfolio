import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NavComponent }        from './shared/components/nav/nav.component';
import { HeroComponent }       from './features/hero/hero.component';
import { AboutComponent }      from './features/about/about.component';
import { ExperienceComponent } from './features/experience/experience.component';
import { SkillsComponent }     from './features/skills/skills.component';
import { ProjectsComponent }   from './features/projects/projects.component';
import { EducationComponent }  from './features/education/education.component';
import { ContactComponent }    from './features/contact/contact.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    NavComponent,
    HeroComponent,
    AboutComponent,
    ExperienceComponent,
    SkillsComponent,
    ProjectsComponent,
    EducationComponent,
    ContactComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {}
