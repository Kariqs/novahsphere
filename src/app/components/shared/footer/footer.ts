import { Component } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';


@Component({
  selector: 'app-footer',
  imports: [NgOptimizedImage],
  templateUrl: './footer.html',
})
export class Footer {
  readonly currentYear = new Date().getFullYear();

  readonly serviceLinks: ReadonlyArray<string> = [
    'Strategy & Growth Planning',
    'Content Production',
    'Social Media Management',
    'Paid Advertising & Campaigns',
    'Branding & Storytelling',
    'Performance Reporting',
  ];
}