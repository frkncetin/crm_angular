import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HeaderComponent } from './header.component';

describe('HeaderComponent', () => {
  let component: HeaderComponent;
  let fixture: ComponentFixture<HeaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeaderComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(HeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Initial State', () => {
    it('should initialize with closed menus', () => {
      expect(component.isProfileMenuOpen).toBe(false);
      expect(component.isNotificationMenuOpen).toBe(false);
    });
  });

  describe('toggleProfileMenu', () => {
    it('should toggle profile menu open', () => {
      component.toggleProfileMenu();
      expect(component.isProfileMenuOpen).toBe(true);
    });

    it('should toggle profile menu closed', () => {
      component.isProfileMenuOpen = true;
      component.toggleProfileMenu();
      expect(component.isProfileMenuOpen).toBe(false);
    });

    it('should close notification menu when opening profile menu', () => {
      component.isNotificationMenuOpen = true;
      component.toggleProfileMenu();
      
      expect(component.isProfileMenuOpen).toBe(true);
      expect(component.isNotificationMenuOpen).toBe(false);
    });

    it('should not affect notification menu when closing profile menu', () => {
      component.isProfileMenuOpen = true;
      component.isNotificationMenuOpen = false;
      
      component.toggleProfileMenu();
      
      expect(component.isProfileMenuOpen).toBe(false);
      expect(component.isNotificationMenuOpen).toBe(false);
    });
  });

  describe('toggleNotificationMenu', () => {
    it('should toggle notification menu open', () => {
      component.toggleNotificationMenu();
      expect(component.isNotificationMenuOpen).toBe(true);
    });

    it('should toggle notification menu closed', () => {
      component.isNotificationMenuOpen = true;
      component.toggleNotificationMenu();
      expect(component.isNotificationMenuOpen).toBe(false);
    });

    it('should close profile menu when opening notification menu', () => {
      component.isProfileMenuOpen = true;
      component.toggleNotificationMenu();
      
      expect(component.isNotificationMenuOpen).toBe(true);
      expect(component.isProfileMenuOpen).toBe(false);
    });

    it('should not affect profile menu when closing notification menu', () => {
      component.isNotificationMenuOpen = true;
      component.isProfileMenuOpen = false;
      
      component.toggleNotificationMenu();
      
      expect(component.isNotificationMenuOpen).toBe(false);
      expect(component.isProfileMenuOpen).toBe(false);
    });
  });

  describe('Menu Interaction', () => {
    it('should only allow one menu open at a time', () => {
      component.toggleProfileMenu();
      expect(component.isProfileMenuOpen).toBe(true);
      expect(component.isNotificationMenuOpen).toBe(false);

      component.toggleNotificationMenu();
      expect(component.isProfileMenuOpen).toBe(false);
      expect(component.isNotificationMenuOpen).toBe(true);

      component.toggleProfileMenu();
      expect(component.isProfileMenuOpen).toBe(true);
      expect(component.isNotificationMenuOpen).toBe(false);
    });
  });

  describe('DOM Rendering', () => {
    it('should render header element', () => {
      const compiled = fixture.nativeElement as HTMLElement;
      const header = compiled.querySelector('header');
      
      expect(header).toBeTruthy();
    });

    it('should render search input', () => {
      const compiled = fixture.nativeElement as HTMLElement;
      const searchInput = compiled.querySelector('input[type="text"]');
      
      expect(searchInput).toBeTruthy();
      expect(searchInput?.getAttribute('placeholder')).toContain('Ara');
    });

    it('should render notification button', () => {
      const compiled = fixture.nativeElement as HTMLElement;
      const notificationBtn = compiled.querySelector('.notification-btn');
      
      expect(notificationBtn).toBeTruthy();
    });

    it('should render profile section', () => {
      const compiled = fixture.nativeElement as HTMLElement;
      const profile = compiled.querySelector('.user-profile');
      
      expect(profile).toBeTruthy();
    });

    it('should display notification badge', () => {
      const compiled = fixture.nativeElement as HTMLElement;
      const badge = compiled.querySelector('.badge');
      
      expect(badge).toBeTruthy();
      expect(badge?.textContent).toBe('3');
    });

    it('should display user name', () => {
      const compiled = fixture.nativeElement as HTMLElement;
      const userName = compiled.querySelector('.user-name');
      
      expect(userName).toBeTruthy();
      expect(userName?.textContent).toContain('Admin User');
    });

    it('should display user email', () => {
      const compiled = fixture.nativeElement as HTMLElement;
      const userEmail = compiled.querySelector('.user-email');
      
      expect(userEmail).toBeTruthy();
      expect(userEmail?.textContent).toContain('admin@crm.com');
    });
  });

  describe('Dropdown Menu Rendering', () => {
    it('should show profile dropdown when isProfileMenuOpen is true', () => {
      component.isProfileMenuOpen = true;
      fixture.detectChanges();

      const compiled = fixture.nativeElement as HTMLElement;
      const dropdown = compiled.querySelector('.profile-dropdown');
      
      expect(dropdown).toBeTruthy();
    });

    it('should hide profile dropdown when isProfileMenuOpen is false', () => {
      component.isProfileMenuOpen = false;
      fixture.detectChanges();

      const compiled = fixture.nativeElement as HTMLElement;
      const dropdown = compiled.querySelector('.profile-dropdown.show');
      
      expect(dropdown).toBeFalsy();
    });

    it('should show notification dropdown when isNotificationMenuOpen is true', () => {
      component.isNotificationMenuOpen = true;
      fixture.detectChanges();

      const compiled = fixture.nativeElement as HTMLElement;
      const dropdown = compiled.querySelector('.notification-dropdown');
      
      expect(dropdown).toBeTruthy();
    });

    it('should hide notification dropdown when isNotificationMenuOpen is false', () => {
      component.isNotificationMenuOpen = false;
      fixture.detectChanges();

      const compiled = fixture.nativeElement as HTMLElement;
      const dropdown = compiled.querySelector('.notification-dropdown.show');
      
      expect(dropdown).toBeFalsy();
    });

    it('should render profile menu items', () => {
      component.isProfileMenuOpen = true;
      fixture.detectChanges();

      const compiled = fixture.nativeElement as HTMLElement;
      const menuItems = compiled.querySelectorAll('.profile-dropdown .dropdown-item');
      
      expect(menuItems.length).toBeGreaterThanOrEqual(3);
    });

    it('should render notification items', () => {
      component.isNotificationMenuOpen = true;
      fixture.detectChanges();

      const compiled = fixture.nativeElement as HTMLElement;
      const notificationItems = compiled.querySelectorAll('.notification-item');
      
      expect(notificationItems.length).toBe(3);
    });
  });

  describe('Click Events', () => {
    it('should toggle profile menu on profile click', () => {
      const compiled = fixture.nativeElement as HTMLElement;
      const profileBtn = compiled.querySelector('.user-profile') as HTMLElement;
      
      profileBtn.click();
      fixture.detectChanges();
      
      expect(component.isProfileMenuOpen).toBe(true);
    });

    it('should toggle notification menu on notification button click', () => {
      const compiled = fixture.nativeElement as HTMLElement;
      const notificationBtn = compiled.querySelector('.notification-btn') as HTMLElement;
      
      notificationBtn.click();
      fixture.detectChanges();
      
      expect(component.isNotificationMenuOpen).toBe(true);
    });
  });

  describe('CSS Classes', () => {
    it('should apply correct header styles', () => {
      const compiled = fixture.nativeElement as HTMLElement;
      const header = compiled.querySelector('header');
      
      expect(header?.classList.contains('app-header')).toBe(true);
    });

    it('should have proper container structure', () => {
      const compiled = fixture.nativeElement as HTMLElement;
      const container = compiled.querySelector('.header-container');
      
      expect(container).toBeTruthy();
    });
  });
});
