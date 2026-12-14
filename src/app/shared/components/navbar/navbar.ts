
import { Component, ElementRef, HostListener } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss'
})
export class Navbar {

  activeMenu: string | null = null;
  mobileMenuOpen = false;

  constructor(private elementRef: ElementRef) {}

  openMenu(menu: string) {
    this.activeMenu = menu;
  }

  toggleMenu(menu: string) {
    this.activeMenu = this.activeMenu === menu ? null : menu;
  }

  closeMenu() {
    this.activeMenu = null;
  }

  toggleMobileMenu() {
    this.mobileMenuOpen = !this.mobileMenuOpen;
    this.activeMenu = null;
  }

  @HostListener('document:click', ['$event'])
  onOutsideClick(event: MouseEvent) {
    if (!this.elementRef.nativeElement.contains(event.target)) {
      this.closeMenu();
      this.mobileMenuOpen = false;
    }
  }

  @HostListener('document:keydown.escape')
  onEscape() {
    this.closeMenu();
    this.mobileMenuOpen = false;
  }

  productGroups = [
    {
      heading: 'PLATFORM',
      links: [
        { name: 'Overview', description: 'Explore our platform', icon: '✦' },
        { name: 'Products', description: 'Discover what we offer', icon: '◈' },
        { name: 'Integrations', description: 'Connect your workflow', icon: '⌘' }
      ]
    },
    {
      heading: 'SOLUTIONS',
      links: [
        { name: 'For Startups', description: 'Build and grow faster', icon: '↗' },
        { name: 'For Business', description: 'Scale your operations', icon: '◇' },
        { name: 'For Teams', description: 'Work better together', icon: '◎' }
      ]
    }
  ];

  solutionGroups = [
    {
      heading: 'BY BUSINESS',
      links: [
        { name: 'Enterprise', description: 'Solutions for large teams', icon: '▦' },
        { name: 'Startups', description: 'Everything to get started', icon: '✧' },
        { name: 'Small Business', description: 'Tools for growing teams', icon: '◇' }
      ]
    },
    {
      heading: 'BY NEED',
      links: [
        { name: 'Automation', description: 'Simplify everyday work', icon: '↗' },
        { name: 'Analytics', description: 'Make smarter decisions', icon: '◷' },
        { name: 'Collaboration', description: 'Bring teams together', icon: '◎' }
      ]
    }
  ];

  developerGroups = [
    {
      heading: 'BUILD',
      links: [
        { name: 'Documentation', description: 'Learn how everything works', icon: '⌘' },
        { name: 'API Reference', description: 'Explore our APIs', icon: '⌁' },
        { name: 'Examples', description: 'Explore code examples', icon: '◇' }
      ]
    }
  ];

  resourceGroups = [
    {
      heading: 'EXPLORE',
      links: [
        { name: 'Blog', description: 'Ideas and insights', icon: '✧' },
        { name: 'Guides', description: 'Learn something new', icon: '▤' },
        { name: 'Help Centre', description: 'Find answers', icon: '?' }
      ]
    }
  ];
}
