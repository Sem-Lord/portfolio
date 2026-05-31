import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  OnDestroy,
  signal,
  inject,
} from '@angular/core';
import { PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

const TYPED_STRINGS = [
  'Développeur FullStack',
  'Java & Spring Boot',
  'Angular & TypeScript',
  'Architecte Microservices',
  'DevOps Enthusiast',
] as const;

@Component({
  selector: 'app-hero',
  standalone: true,
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroComponent implements OnInit, OnDestroy {
  private readonly platformId = inject(PLATFORM_ID);

  protected readonly displayedText = signal('');
  protected readonly showCursor   = signal(true);

  private typingIndex    = 0;
  private charIndex      = 0;
  private isDeleting     = false;
  private animationFrame = 0;

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.startTyping();
    }
  }

  ngOnDestroy(): void {
    clearTimeout(this.animationFrame);
  }

  private startTyping(): void {
    const current = TYPED_STRINGS[this.typingIndex];

    if (!this.isDeleting && this.charIndex <= current.length) {
      this.displayedText.set(current.slice(0, this.charIndex++));
      this.animationFrame = window.setTimeout(() => this.startTyping(), 80);
    } else if (this.isDeleting && this.charIndex >= 0) {
      this.displayedText.set(current.slice(0, this.charIndex--));
      this.animationFrame = window.setTimeout(() => this.startTyping(), 40);
    } else if (!this.isDeleting) {
      this.isDeleting = true;
      this.animationFrame = window.setTimeout(() => this.startTyping(), 2000);
    } else {
      this.isDeleting = false;
      this.typingIndex = (this.typingIndex + 1) % TYPED_STRINGS.length;
      this.charIndex   = 0;
      this.animationFrame = window.setTimeout(() => this.startTyping(), 400);
    }
  }

  protected scrollToAbout(): void {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  }

  protected scrollToContact(): void {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  }
}
