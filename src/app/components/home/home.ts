import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [ NgOptimizedImage],
  templateUrl: './home.html',
})
export class Home {
  
  private readonly whatsappNumber = '254712439166';
  private readonly whatsappMessage = "Hi Novah Sphere, I'd like to talk about growing my business.";

  get whatsappUrl(): string {
    return `https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(this.whatsappMessage)}`;
  }

  readonly services: ReadonlyArray<{ title: string; description: string }> = [
    {
      title: 'Strategy & Growth Planning',
      description:
        "Every campaign starts with your business goals, not a content idea — so we know what 'working' actually means.",
    },
    {
      title: 'Content Production',
      description:
        'Photography, videography, graphics and copywriting — produced to a professional standard, every time.',
    },
    {
      title: 'Social Media Management',
      description:
        'Consistent, on-strategy posting and community management that keeps your brand top of mind.',
    },
    {
      title: 'Paid Advertising & Campaigns',
      description: 'Targeted campaigns built to generate leads and revenue, not just impressions.',
    },
    {
      title: 'Branding & Storytelling',
      description:
        "A clear, consistent identity and narrative that makes your business impossible to confuse with anyone else's.",
    },
    {
      title: 'Performance Reporting',
      description:
        'Monthly reporting on what worked, what did not and what we are doing next because of it.',
    },
  ];


  readonly processSteps: ReadonlyArray<{ number: string; title: string; description: string }> = [
    { number: '01', title: 'Lead Generation', description: 'A potential client is identified.' },
    {
      number: '02',
      title: 'Discovery Meeting',
      description: 'We learn your business, goals, audience, competitors and budget.',
    },
    {
      number: '03',
      title: 'Audit',
      description:
        'We analyse your branding, social media, website and marketing for opportunities.',
    },
    {
      number: '04',
      title: 'Proposal',
      description:
        'We present findings, creative ideas, growth opportunities and the investment required.',
    },
    {
      number: '05',
      title: 'Onboarding',
      description: "Contract signed, deposit received, and you're set up in our project system.",
    },
    {
      number: '06',
      title: 'Strategy Development',
      description: 'We build your content strategy, campaign strategy and content calendar.',
    },
    {
      number: '07',
      title: 'Production',
      description: 'Photography, videography, graphics and copywriting come to life.',
    },
    {
      number: '08',
      title: 'Approval',
      description: "Internal review, your review and revisions — until it's right.",
    },
    {
      number: '09',
      title: 'Publishing',
      description: 'We launch content, execute campaigns and monitor performance.',
    },
    {
      number: '10',
      title: 'Reporting',
      description: 'A monthly performance report, plus a plan for what comes next.',
    },
  ];

  readonly values: ReadonlyArray<{ title: string; description: string }> = [
    {
      title: 'Excellence',
      description:
        'Good enough is never enough. Every deliverable is professional and built to exceed expectations.',
    },
    {
      title: 'Ownership',
      description:
        "If there's a problem, we solve it. We take responsibility, never point fingers.",
    },
    {
      title: 'Creativity',
      description: 'We think differently and build solutions that help your business stand out.',
    },
    {
      title: 'Integrity',
      description: 'We keep our word, communicate honestly and deliver exactly what we promise.',
    },
    {
      title: 'Growth',
      description:
        'Every project and every challenge makes us better — and makes your business better with us.',
    },
  ];
}
