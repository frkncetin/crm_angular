import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { User } from '../../shared/models/auth.model';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
  standalone: true,
  imports: [CommonModule]
})
export class HeaderComponent implements OnInit {
  isProfileMenuOpen = false;
  isNotificationMenuOpen = false;
  currentUser: User | null = null;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
    });
  }

  toggleProfileMenu() {
    this.isProfileMenuOpen = !this.isProfileMenuOpen;
    if (this.isProfileMenuOpen) {
      this.isNotificationMenuOpen = false;
    }
  }

  toggleNotificationMenu() {
    this.isNotificationMenuOpen = !this.isNotificationMenuOpen;
    if (this.isNotificationMenuOpen) {
      this.isProfileMenuOpen = false;
    }
  }

  logout() {
    this.authService.logout();
  }

  getUserDisplayName(): string {
    return this.currentUser?.username || 'Kullanıcı';
  }

  getUserRole(): string {
    if (!this.currentUser) return '';
    return this.currentUser.role === 'crm_admin' ? 'Yönetici' : 'Müşteri';
  }

  getUserAvatarUrl(): string {
    const name = this.getUserDisplayName();
    return `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=6366F1&color=fff`;
  }

  isLoggedIn(): boolean {
    return this.authService.isLoggedIn();
  }
}
