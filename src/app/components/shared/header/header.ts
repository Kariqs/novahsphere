import { Component, computed, signal } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'app-header',
  imports: [NgOptimizedImage],
  templateUrl: './header.html',
  host: {
    '(window:scroll)': 'onWindowScroll()',
  },
})
export class Header {
  readonly isMenuOpen = signal(false);

  readonly isScrolled = signal(false);

  readonly navLinks: ReadonlyArray<{ label: string; href: string }> = [
    { label: 'Services', href: '#services' },
    { label: 'Process', href: '#process' },
    { label: 'Why Us', href: '#why-us' },
    { label: 'Contact', href: '#contact' },
  ];

  toggleMenu(): void {
    this.isMenuOpen.update((open) => !open);
  }

  closeMenu(): void {
    this.isMenuOpen.set(false);
  }

  onWindowScroll(): void {
    this.isScrolled.set(window.scrollY > 8);
  }

  readonly navLinkClass = computed(() =>
    this.isScrolled()
      ? 'text-sm font-medium uppercase tracking-wide text-slate-600 transition-colors hover:text-slate-900'
      : 'text-sm font-medium uppercase tracking-wide text-white/90 transition-colors hover:text-white',
  );

  readonly desktopCtaClass = computed(() =>
    this.isScrolled()
      ? 'hidden rounded-full bg-slate-800 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-700 md:inline-flex'
      : 'hidden rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-100 md:inline-flex',
  );
}
