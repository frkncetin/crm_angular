import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css'],
  standalone: true,
  imports: [CommonModule, RouterModule]
})
export class SidebarComponent {
  isCollapsed = false;
  
  menuItems = [
    {
      label: 'Dashboard',
      icon: 'home',
      route: '/dashboard',
      active: true
    },
    {
      label: 'Lead\'ler',
      icon: 'target',
      route: '/leads',
      active: false,
      badge: '6'
    },
    {
      label: 'Müşteriler',
      icon: 'users',
      route: '/customers',
      active: false,
      badge: '24'
    },
    {
      label: 'Fırsatlar',
      icon: 'briefcase',
      route: '/opportunities',
      active: false,
      badge: '8'
    },
    {
      label: 'Görevler',
      icon: 'check-square',
      route: '/tasks',
      active: false
    },
    {
      label: 'Takvim',
      icon: 'calendar',
      route: '/calendar',
      active: false
    },
    {
      label: 'Raporlar',
      icon: 'bar-chart',
      route: '/reports',
      active: false
    },
    {
      label: 'Ayarlar',
      icon: 'settings',
      route: '/settings',
      active: false
    }
  ];

  toggleSidebar() {
    this.isCollapsed = !this.isCollapsed;
  }

  setActive(item: any) {
    this.menuItems.forEach(menuItem => menuItem.active = false);
    item.active = true;
  }
}
