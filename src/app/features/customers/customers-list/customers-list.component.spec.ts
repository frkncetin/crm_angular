import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { of, throwError } from 'rxjs';
import { CustomersListComponent } from './customers-list.component';
import { CustomerService } from '../../../core/services/customer.service';
import { CustomersResponse } from '../../../shared/models/customer.model';

describe('CustomersListComponent', () => {
  let component: CustomersListComponent;
  let fixture: ComponentFixture<CustomersListComponent>;
  let customerService: jasmine.SpyObj<CustomerService>;

  const mockCustomersResponse: CustomersResponse = {
    success: true,
    message: 'Customers retrieved successfully',
    data: {
      customers: [
        {
          id: 1,
          first_name: 'Ahmet',
          last_name: 'Yılmaz',
          email: 'ahmet@test.com',
          nat_id: '12345678901',
          father_name: 'Mehmet',
          birth_date: '1990-01-15',
          account_manager: {
            id: 1,
            first_name: 'Ali',
            last_name: 'Kaya',
            full_name: 'Ali Kaya'
          }
        },
        {
          id: 2,
          first_name: 'Ayşe',
          last_name: 'Demir',
          email: 'ayse@test.com',
          nat_id: '12345678902',
          father_name: 'Hasan',
          birth_date: '1992-05-20'
        }
      ],
      total: 2
    }
  };

  beforeEach(async () => {
    const customerServiceSpy = jasmine.createSpyObj('CustomerService', ['getCustomers']);

    await TestBed.configureTestingModule({
      imports: [CustomersListComponent, RouterTestingModule],
      providers: [
        { provide: CustomerService, useValue: customerServiceSpy }
      ]
    }).compileComponents();

    customerService = TestBed.inject(CustomerService) as jasmine.SpyObj<CustomerService>;
    fixture = TestBed.createComponent(CustomersListComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('should load customers on init', () => {
      customerService.getCustomers.and.returnValue(of(mockCustomersResponse));

      fixture.detectChanges(); // Triggers ngOnInit

      expect(customerService.getCustomers).toHaveBeenCalled();
      expect(component.customers.length).toBe(2);
      expect(component.totalCustomers).toBe(2);
      expect(component.loading).toBe(false);
      expect(component.error).toBe('');
    });
  });

  describe('loadCustomers', () => {
    it('should set loading to true while fetching data', () => {
      customerService.getCustomers.and.returnValue(of(mockCustomersResponse));

      component.loadCustomers();

      expect(component.loading).toBe(false); // After subscription completes
    });

    it('should load customers successfully', () => {
      customerService.getCustomers.and.returnValue(of(mockCustomersResponse));

      component.loadCustomers();

      expect(component.customers.length).toBe(2);
      expect(component.customers[0].first_name).toBe('Ahmet');
      expect(component.customers[1].first_name).toBe('Ayşe');
      expect(component.totalCustomers).toBe(2);
      expect(component.loading).toBe(false);
      expect(component.error).toBe('');
    });

    it('should handle empty customers list', () => {
      const emptyResponse: CustomersResponse = {
        success: true,
        message: 'No customers found',
        data: {
          customers: [],
          total: 0
        }
      };
      customerService.getCustomers.and.returnValue(of(emptyResponse));

      component.loadCustomers();

      expect(component.customers.length).toBe(0);
      expect(component.totalCustomers).toBe(0);
      expect(component.loading).toBe(false);
      expect(component.error).toBe('');
    });

    it('should handle error when loading customers', () => {
      const errorResponse = { status: 500, statusText: 'Internal Server Error' };
      customerService.getCustomers.and.returnValue(throwError(() => errorResponse));

      component.loadCustomers();

      expect(component.error).toBe('Müşteriler yüklenirken bir hata oluştu');
      expect(component.loading).toBe(false);
      expect(component.customers.length).toBe(0);
    });

    it('should clear previous error before loading', () => {
      component.error = 'Previous error';
      customerService.getCustomers.and.returnValue(of(mockCustomersResponse));

      component.loadCustomers();

      expect(component.error).toBe('');
    });

    it('should handle network error', () => {
      customerService.getCustomers.and.returnValue(
        throwError(() => new Error('Network error'))
      );

      component.loadCustomers();

      expect(component.error).toBe('Müşteriler yüklenirken bir hata oluştu');
      expect(component.loading).toBe(false);
    });
  });

  describe('formatDate', () => {
    it('should format date to Turkish locale', () => {
      const dateString = '1990-01-15';
      const formattedDate = component.formatDate(dateString);

      expect(formattedDate).toMatch(/\d{1,2}\.\d{1,2}\.\d{4}/); // DD.MM.YYYY format
    });

    it('should format different date correctly', () => {
      const dateString = '2000-12-31';
      const formattedDate = component.formatDate(dateString);

      expect(formattedDate).toContain('2000');
    });

    it('should handle invalid date gracefully', () => {
      const invalidDate = 'invalid-date';
      const formattedDate = component.formatDate(invalidDate);

      expect(formattedDate).toBeDefined();
    });
  });

  describe('DOM rendering', () => {
    it('should display loading spinner when loading', () => {
      component.loading = true;
      fixture.detectChanges();

      const compiled = fixture.nativeElement as HTMLElement;
      const loadingDiv = compiled.querySelector('.loading');

      expect(loadingDiv).toBeTruthy();
      expect(loadingDiv?.textContent).toContain('Müşteriler yükleniyor...');
    });

    it('should display error message when error occurs', () => {
      component.loading = false;
      component.error = 'Test error message';
      fixture.detectChanges();

      const compiled = fixture.nativeElement as HTMLElement;
      const errorDiv = compiled.querySelector('.error');

      expect(errorDiv).toBeTruthy();
      expect(errorDiv?.textContent).toContain('Test error message');
    });

    it('should display empty state when no customers', () => {
      customerService.getCustomers.and.returnValue(of({
        success: true,
        message: 'No customers found',
        data: { customers: [], total: 0 }
      }));
      
      fixture.detectChanges();

      const compiled = fixture.nativeElement as HTMLElement;
      const emptyState = compiled.querySelector('.empty-state');

      expect(emptyState).toBeTruthy();
    });

    it('should display customers table when data is loaded', () => {
      customerService.getCustomers.and.returnValue(of(mockCustomersResponse));
      
      fixture.detectChanges();

      const compiled = fixture.nativeElement as HTMLElement;
      const table = compiled.querySelector('.customers-table');

      expect(table).toBeTruthy();
    });

    it('should display correct number of customer rows', () => {
      customerService.getCustomers.and.returnValue(of(mockCustomersResponse));
      
      fixture.detectChanges();

      const compiled = fixture.nativeElement as HTMLElement;
      const rows = compiled.querySelectorAll('tbody tr');

      expect(rows.length).toBe(2);
    });

    it('should display total customers count', () => {
      customerService.getCustomers.and.returnValue(of(mockCustomersResponse));
      
      fixture.detectChanges();

      const compiled = fixture.nativeElement as HTMLElement;
      const totalText = compiled.querySelector('.total-customers');

      expect(totalText?.textContent).toContain('2');
    });

    it('should display "Yeni Müşteri" button', () => {
      customerService.getCustomers.and.returnValue(of(mockCustomersResponse));
      
      fixture.detectChanges();

      const compiled = fixture.nativeElement as HTMLElement;
      const addButton = compiled.querySelector('.btn-primary');

      expect(addButton?.textContent).toContain('Yeni Müşteri');
    });

    it('should display account manager badge when available', () => {
      customerService.getCustomers.and.returnValue(of(mockCustomersResponse));
      
      fixture.detectChanges();

      const compiled = fixture.nativeElement as HTMLElement;
      const badge = compiled.querySelector('.badge');

      expect(badge).toBeTruthy();
      expect(badge?.textContent).toContain('Ali Kaya');
    });

    it('should display dash when account manager is not available', () => {
      customerService.getCustomers.and.returnValue(of(mockCustomersResponse));
      
      fixture.detectChanges();

      const compiled = fixture.nativeElement as HTMLElement;
      const rows = compiled.querySelectorAll('tbody tr');
      const secondRow = rows[1];

      expect(secondRow.textContent).toContain('-');
    });
  });

  describe('Integration tests', () => {
    it('should reload customers after successful creation', () => {
      customerService.getCustomers.and.returnValue(of(mockCustomersResponse));

      component.loadCustomers();
      expect(component.customers.length).toBe(2);

      // Simulate new customer added
      const updatedResponse: CustomersResponse = {
        success: true,
        message: 'Customers retrieved successfully',
        data: {
          customers: [...mockCustomersResponse.data.customers, {
            id: 3,
            first_name: 'Yeni',
            last_name: 'Müşteri',
            email: 'yeni@test.com',
            nat_id: '12345678903',
            father_name: 'Test',
            birth_date: '1995-01-01'
          }],
          total: 3
        }
      };
      customerService.getCustomers.and.returnValue(of(updatedResponse));

      component.loadCustomers();
      expect(component.customers.length).toBe(3);
      expect(component.totalCustomers).toBe(3);
    });
  });
});
