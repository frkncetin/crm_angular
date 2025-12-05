import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FooterComponent } from './footer.component';

describe('FooterComponent', () => {
  let component: FooterComponent;
  let fixture: ComponentFixture<FooterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FooterComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(FooterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('DOM Rendering', () => {
    it('should render footer element', () => {
      const compiled = fixture.nativeElement as HTMLElement;
      const footer = compiled.querySelector('footer');
      
      expect(footer).toBeTruthy();
    });

    it('should display copyright text', () => {
      const compiled = fixture.nativeElement as HTMLElement;
      const copyright = compiled.querySelector('.copyright');
      
      expect(copyright).toBeTruthy();
      expect(copyright?.textContent).toContain('2025');
      expect(copyright?.textContent).toContain('CRM');
    });

    it('should render footer links', () => {
      const compiled = fixture.nativeElement as HTMLElement;
      const links = compiled.querySelectorAll('.footer-links a');
      
      expect(links.length).toBeGreaterThanOrEqual(3);
    });

    it('should display version badge', () => {
      const compiled = fixture.nativeElement as HTMLElement;
      const version = compiled.querySelector('.version');
      
      expect(version).toBeTruthy();
      expect(version?.textContent).toContain('v1.0.0');
    });

    it('should display system status', () => {
      const compiled = fixture.nativeElement as HTMLElement;
      const status = compiled.querySelector('.status');
      
      expect(status).toBeTruthy();
    });

    it('should have proper footer structure', () => {
      const compiled = fixture.nativeElement as HTMLElement;
      const footerContainer = compiled.querySelector('.footer-container');
      
      expect(footerContainer).toBeTruthy();
    });
  });

  describe('Footer Links', () => {
    it('should render "Gizlilik Politikası" link', () => {
      const compiled = fixture.nativeElement as HTMLElement;
      const links = Array.from(compiled.querySelectorAll('.footer-links a'));
      const privacyLink = links.find(link => link.textContent?.includes('Gizlilik'));
      
      expect(privacyLink).toBeTruthy();
    });

    it('should render "Kullanım Koşulları" link', () => {
      const compiled = fixture.nativeElement as HTMLElement;
      const links = Array.from(compiled.querySelectorAll('.footer-links a'));
      const termsLink = links.find(link => link.textContent?.includes('Kullanım'));
      
      expect(termsLink).toBeTruthy();
    });

    it('should render "Destek" link', () => {
      const compiled = fixture.nativeElement as HTMLElement;
      const links = Array.from(compiled.querySelectorAll('.footer-links a'));
      const supportLink = links.find(link => link.textContent?.includes('Destek'));
      
      expect(supportLink).toBeTruthy();
    });
  });

  describe('CSS Classes', () => {
    it('should apply correct footer styles', () => {
      const compiled = fixture.nativeElement as HTMLElement;
      const footer = compiled.querySelector('footer');
      
      expect(footer?.classList.contains('app-footer')).toBe(true);
    });

    it('should have footer container with proper classes', () => {
      const compiled = fixture.nativeElement as HTMLElement;
      const container = compiled.querySelector('.footer-container');
      
      expect(container).toBeTruthy();
    });
  });

  describe('Visual Elements', () => {
    it('should display status indicator', () => {
      const compiled = fixture.nativeElement as HTMLElement;
      const statusIndicator = compiled.querySelector('.status-indicator');
      
      expect(statusIndicator).toBeTruthy();
    });

    it('should display system online status', () => {
      const compiled = fixture.nativeElement as HTMLElement;
      const statusText = compiled.querySelector('.status-text');
      
      expect(statusText).toBeTruthy();
      expect(statusText?.textContent).toContain('Sistem Aktif');
    });
  });

  describe('Responsive Design', () => {
    it('should have proper structure for responsive layout', () => {
      const compiled = fixture.nativeElement as HTMLElement;
      const footer = compiled.querySelector('footer');
      
      expect(footer).toBeTruthy();
    });
  });

  describe('Accessibility', () => {
    it('should have clickable links', () => {
      const compiled = fixture.nativeElement as HTMLElement;
      const links = compiled.querySelectorAll('a');
      
      expect(links.length).toBeGreaterThan(0);
    });

    it('should have footer as semantic HTML element', () => {
      const compiled = fixture.nativeElement as HTMLElement;
      const footer = compiled.querySelector('footer');
      
      expect(footer?.tagName).toBe('FOOTER');
    });
  });
});
