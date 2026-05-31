import { ChangeDetectionStrategy, Component } from '@angular/core';

const CONTACT_LINKS = [
  {
    icon: '✉',
    label: 'Email',
    value: 'semfanou@gmail.com',
    href: 'mailto:semfanou@gmail.com',
  },
  {
    icon: '📞',
    label: 'Téléphone',
    value: '06 24 23 74 88',
    href: 'tel:+33624237488',
  },
  {
    icon: 'in',
    label: 'LinkedIn',
    value: 'linkedin.com/in/sem-lord-fanou',
    href: 'https://linkedin.com/in/sem-lord-fanou',
  },
] as const;

@Component({
  selector: 'app-contact',
  standalone: true,
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactComponent {
  protected readonly contactLinks = CONTACT_LINKS;
  protected readonly currentYear  = new Date().getFullYear();
}
