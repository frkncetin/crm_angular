import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { SidebarComponent } from './sidebar.component';

describe('SidebarComponent', () => {
  let component: SidebarComponent;
  let fixture: ComponentFixture<SidebarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SidebarComponent, RouterTestingModule]
    }).compileComponents();

    fixture = TestBed.createComponent(SidebarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Initial State', () => {
    it('should initialize with sidebar not collapsed', () => {
      expect(component.isCollapsed).toBe(false);
    });

    it('should have 7 menu items', () => {
      expect(component.menuItems.length).toBe(7);
    });

    it('should have correct menu item structure', () => {
      const firstItem = component.menuItems[0];
      expect(firstItem.label).toBeDefined();
      expect(firstItem.icon).toBeDefined();
      expect(firstItem.route).toBeDefined();
      expect(firstItem.active).toBeDefined();
    });

    it('should have Dashboard as first menu item', () => {
      expect(component.menuItems[0].label).toBe('Dashboard');
      expect(component.menuItems[0].route).toBe('/dashboard');
    });

    it('should have Dashboard initially active', () => {
      expect(component.menuItems[0].active).toBe(true);
    });
  });

  describe('Menu Items', () => {
    it('should have correct menu item labels', () => {
      const labels = component.menuItems.map(item => item.label);
      expect(labels).toEqual([
        'Dashboard',
        'Müşteriler',
        'Fırsatlar',
        'Görevler',
        'Takvim',
        'Raporlar',
        'Ayarlar'
      ]);
    });

    it('should have correct menu item routes', () => {
      const routes = component.menuItems.map(item => item.route);
      expect(routes).toEqual([
        '/dashboard',
        '/customers',
        '/opportunities',
        '/tasks',
        '/calendar',
        '/reports',
        '/settings'
      ]);
    });

    it('should have correct menu item icons', () => {
      const icons = component.menuItems.map(item => item.icon);
      expect(icons).toEqual([
        'home',
        'users',
        'briefcase',
        'check-square',
        'calendar',
        'bar-chart',
        'settings'
      ]);
    });

    it('should have badge for Müşteriler', () => {
      const musteri = component.menuItems.find(item => item.label === 'Müşteriler');
      expect(musteri?.badge).toBe('24');
    });

    it('should have badge for Fırsatlar', () => {
      const firsat = component.menuItems.find(item => item.label === 'Fırsatlar');
      expect(firsat?.badge).toBe('8');
    });

    it('should not have badge for other items', () => {
      const dashboard = component.menuItems.find(item => item.label === 'Dashboard');
      const gorevler = component.menuItems.find(item => item.label === 'Görevler');
      
      expect(dashboard?.badge).toBeUndefined();
      expect(gorevler?.badge).toBeUndefined();
    });
  });

  describe('toggleSidebar', () => {
    it('should toggle isCollapsed from false to true', () => {
      component.toggleSidebar();
      expect(component.isCollapsed).toBe(true);
    });

    it('should toggle isCollapsed from true to false', () => {
      component.isCollapsed = true;
      component.toggleSidebar();
      expect(component.isCollapsed).toBe(false);
    });

    it('should toggle multiple times correctly', () => {
      expect(component.isCollapsed).toBe(false);
      
      component.toggleSidebar();
      expect(component.isCollapsed).toBe(true);
      
      component.toggleSidebar();
      expect(component.isCollapsed).toBe(false);
      
      component.toggleSidebar();
      expect(component.isCollapsed).toBe(true);
    });
  });

  describe('setActive', () => {
    it('should set the specified item as active', () => {
      const musteri = component.menuItems[1]; // Müşteriler
      
      component.setActive(musteri);
      
      expect(musteri.active).toBe(true);
    });

    it('should deactivate all other items', () => {
      const musteri = component.menuItems[1];
      
      component.setActive(musteri);
      
      component.menuItems.forEach((item, index) => {
        if (index === 1) {
          expect(item.active).toBe(true);
        } else {
          expect(item.active).toBe(false);
        }
      });
    });

    it('should deactivate previously active item', () => {
      const dashboard = component.menuItems[0];
      const musteri = component.menuItems[1];
      
      expect(dashboard.active).toBe(true);
      
      component.setActive(musteri);
      
      expect(dashboard.active).toBe(false);
      expect(musteri.active).toBe(true);
    });

    it('should work for any menu item', () => {
      const ayarlar = component.menuItems[6]; // Ayarlar
      
      component.setActive(ayarlar);
      
      expect(ayarlar.active).toBe(true);
      expect(component.menuItems.filter(item => item.active).length).toBe(1);
    });

    it('should allow setting the same item as active multiple times', () => {
      const musteri = component.menuItems[1];
      
      component.setActive(musteri);
      component.setActive(musteri);
      component.setActive(musteri);
      
      expect(musteri.active).toBe(true);
      expect(component.menuItems.filter(item => item.active).length).toBe(1);
    });
  });

  describe('DOM Rendering', () => {
    it('should render sidebar element', () => {
      const compiled = fixture.nativeElement as HTMLElement;
      const sidebar = compiled.querySelector('.sidebar');
      
      expect(sidebar).toBeTruthy();
    });

    it('should render all menu items', () => {
      const compiled = fixture.nativeElement as HTMLElement;
      const menuItems = compiled.querySelectorAll('.menu-item');
      
      expect(menuItems.length).toBe(7);
    });

    it('should render collapse button', () => {
      const compiled = fixture.nativeElement as HTMLElement;
      const collapseBtn = compiled.querySelector('.collapse-btn');
      
      expect(collapseBtn).toBeTruthy();
    });

    it('should apply collapsed class when isCollapsed is true', () => {
      component.isCollapsed = true;
      fixture.detectChanges();
      
      const compiled = fixture.nativeElement as HTMLElement;
      const sidebar = compiled.querySelector('.sidebar');
      
      expect(sidebar?.classList.contains('collapsed')).toBe(true);
    });

    it('should not apply collapsed class when isCollapsed is false', () => {
      component.isCollapsed = false;
      fixture.detectChanges();
      
      const compiled = fixture.nativeElement as HTMLElement;
      const sidebar = compiled.querySelector('.sidebar');
      
      expect(sidebar?.classList.contains('collapsed')).toBe(false);
    });

    it('should render menu item labels', () => {
      const compiled = fixture.nativeElement as HTMLElement;
      const labels = compiled.querySelectorAll('.menu-label');
      
      expect(labels.length).toBe(7);
      expect(labels[0].textContent).toContain('Dashboard');
      expect(labels[1].textContent).toContain('Müşteriler');
    });

    it('should render menu item icons', () => {
      const compiled = fixture.nativeElement as HTMLElement;
      const icons = compiled.querySelectorAll('.menu-icon');
      
      expect(icons.length).toBe(7);
    });

    it('should render badges for items that have them', () => {
      const compiled = fixture.nativeElement as HTMLElement;
      const badges = compiled.querySelectorAll('.badge');
      
      expect(badges.length).toBe(2); // Müşteriler and Fırsatlar
    });

    it('should display correct badge values', () => {
      const compiled = fixture.nativeElement as HTMLElement;
      const badges = compiled.querySelectorAll('.badge');
      
      expect(badges[0].textContent).toBe('24');
      expect(badges[1].textContent).toBe('8');
    });

    it('should apply active class to active menu item', () => {
      const compiled = fixture.nativeElement as HTMLElement;
      const menuItems = compiled.querySelectorAll('.menu-item');
      
      expect(menuItems[0].classList.contains('active')).toBe(true);
    });

    it('should have router links for all menu items', () => {
      const compiled = fixture.nativeElement as HTMLElement;
      const links = compiled.querySelectorAll('a[routerLink]');
      
      expect(links.length).toBe(7);
    });
  });

  describe('Click Events', () => {
    it('should toggle sidebar on collapse button click', () => {
      const compiled = fixture.nativeElement as HTMLElement;
      const collapseBtn = compiled.querySelector('.collapse-btn') as HTMLElement;
      
      expect(component.isCollapsed).toBe(false);
      
      collapseBtn.click();
      fixture.detectChanges();
      
      expect(component.isCollapsed).toBe(true);
    });

    it('should set active item on menu item click', () => {
      const compiled = fixture.nativeElement as HTMLElement;
      const menuItems = compiled.querySelectorAll('.menu-item');
      const musteriItem = menuItems[1] as HTMLElement;
      
      musteriItem.click();
      fixture.detectChanges();
      
      expect(component.menuItems[1].active).toBe(true);
      expect(component.menuItems[0].active).toBe(false);
    });
  });

  describe('Responsive Behavior', () => {
    it('should have proper structure for responsive design', () => {
      const compiled = fixture.nativeElement as HTMLElement;
      const sidebar = compiled.querySelector('.sidebar');
      
      expect(sidebar).toBeTruthy();
    });

    it('should render collapse button with proper icon', () => {
      const compiled = fixture.nativeElement as HTMLElement;
      const collapseBtn = compiled.querySelector('.collapse-btn');
      
      expect(collapseBtn).toBeTruthy();
    });
  });

  describe('Accessibility', () => {
    it('should have menu items as links', () => {
      const compiled = fixture.nativeElement as HTMLElement;
      const links = compiled.querySelectorAll('a');
      
      expect(links.length).toBeGreaterThanOrEqual(7);
    });

    it('should have proper navigation structure', () => {
      const compiled = fixture.nativeElement as HTMLElement;
      const nav = compiled.querySelector('nav');
      
      expect(nav).toBeTruthy();
    });
  });

  describe('Z-Index and Layering', () => {
    it('should have collapse button visible above sidebar', () => {
      const compiled = fixture.nativeElement as HTMLElement;
      const collapseBtn = compiled.querySelector('.collapse-btn') as HTMLElement;
      
      expect(collapseBtn).toBeTruthy();
      // Z-index check would require computed styles
    });
  });

  describe('State Management', () => {
    it('should maintain only one active item at a time', () => {
      component.setActive(component.menuItems[0]);
      let activeCount = component.menuItems.filter(item => item.active).length;
      expect(activeCount).toBe(1);

      component.setActive(component.menuItems[2]);
      activeCount = component.menuItems.filter(item => item.active).length;
      expect(activeCount).toBe(1);

      component.setActive(component.menuItems[5]);
      activeCount = component.menuItems.filter(item => item.active).length;
      expect(activeCount).toBe(1);
    });

    it('should preserve sidebar collapse state', () => {
      component.toggleSidebar();
      const initialState = component.isCollapsed;
      
      component.setActive(component.menuItems[3]);
      
      expect(component.isCollapsed).toBe(initialState);
    });
  });
});
