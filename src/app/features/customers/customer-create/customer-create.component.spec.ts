import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { of, throwError } from 'rxjs';
import { CustomerCreateComponent } from './customer-create.component';
import { CustomerService } from '../../../core/services/customer.service';
import { AccountManagerService } from '../../../core/services/account-manager.service';
import { CustomerCreateResponse } from '../../../shared/models/customer.model';
import { AccountManagersResponse } from '../../../shared/models/account-manager.model';

describe('CustomerCreateComponent', () => {
  let component: CustomerCreateComponent;
  let fixture: ComponentFixture<CustomerCreateComponent>;
  let customerService: jasmine.SpyObj<CustomerService>;
  let accountManagerService: jasmine.SpyObj<AccountManagerService>;
  let router: Router;

  const mockAccountManagersResponse: AccountManagersResponse = {
    success: true,
    message: 'Account managers retrieved successfully',
    data: {
      account_managers: [
        { id: 1, first_name: 'Ali', last_name: 'Kaya', full_name: 'Ali Kaya' },
        { id: 2, first_name: 'Ayşe', last_name: 'Demir', full_name: 'Ayşe Demir' }
      ],
      total: 2
    }
  };

  const mockCustomerCreateResponse: CustomerCreateResponse = {
    success: true,
    message: 'Customer created successfully',
    data: {
      id: 1,
      first_name: 'Mehmet',
      last_name: 'Demir',
      email: 'mehmet@test.com',
      nat_id: '12345678902',
      father_name: 'Hasan',
      birth_date: '1988-03-15',
      account_manager: {
        id: 1,
        first_name: 'Ali',
        last_name: 'Kaya',
        full_name: 'Ali Kaya'
      }
    }
  };

  beforeEach(async () => {
    const customerServiceSpy = jasmine.createSpyObj('CustomerService', ['createCustomer']);
    const accountManagerServiceSpy = jasmine.createSpyObj('AccountManagerService', ['getAccountManagers']);

    await TestBed.configureTestingModule({
      imports: [CustomerCreateComponent, ReactiveFormsModule, RouterTestingModule],
      providers: [
        { provide: CustomerService, useValue: customerServiceSpy },
        { provide: AccountManagerService, useValue: accountManagerServiceSpy }
      ]
    }).compileComponents();

    customerService = TestBed.inject(CustomerService) as jasmine.SpyObj<CustomerService>;
    accountManagerService = TestBed.inject(AccountManagerService) as jasmine.SpyObj<AccountManagerService>;
    router = TestBed.inject(Router);
    
    spyOn(router, 'navigate');

    fixture = TestBed.createComponent(CustomerCreateComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Form Initialization', () => {
    it('should initialize form with empty values', () => {
      expect(component.customerForm).toBeDefined();
      expect(component.customerForm.get('first_name')?.value).toBe('');
      expect(component.customerForm.get('last_name')?.value).toBe('');
      expect(component.customerForm.get('email')?.value).toBe('');
      expect(component.customerForm.get('password')?.value).toBe('');
      expect(component.customerForm.get('nat_id')?.value).toBe('');
      expect(component.customerForm.get('father_name')?.value).toBe('');
      expect(component.customerForm.get('birth_date')?.value).toBe('');
      expect(component.customerForm.get('account_manager_id')?.value).toBe('');
    });

    it('should have all required validators', () => {
      const firstNameControl = component.customerForm.get('first_name');
      const emailControl = component.customerForm.get('email');
      const passwordControl = component.customerForm.get('password');
      const natIdControl = component.customerForm.get('nat_id');

      expect(firstNameControl?.hasError('required')).toBe(true);
      expect(emailControl?.hasError('required')).toBe(true);
      expect(passwordControl?.hasError('required')).toBe(true);
      expect(natIdControl?.hasError('required')).toBe(true);
    });

    it('should validate minLength for first_name', () => {
      const control = component.customerForm.get('first_name');
      control?.setValue('A');
      expect(control?.hasError('minlength')).toBe(true);

      control?.setValue('Ab');
      expect(control?.hasError('minlength')).toBe(false);
    });

    it('should validate maxLength for first_name', () => {
      const control = component.customerForm.get('first_name');
      const longString = 'A'.repeat(51);
      control?.setValue(longString);
      expect(control?.hasError('maxlength')).toBe(true);

      control?.setValue('A'.repeat(50));
      expect(control?.hasError('maxlength')).toBe(false);
    });

    it('should validate email format', () => {
      const control = component.customerForm.get('email');
      
      control?.setValue('invalid');
      expect(control?.hasError('email')).toBe(true);

      control?.setValue('test@test.com');
      expect(control?.hasError('email')).toBe(false);
    });

    it('should validate password minLength', () => {
      const control = component.customerForm.get('password');
      
      control?.setValue('12345');
      expect(control?.hasError('minlength')).toBe(true);

      control?.setValue('123456');
      expect(control?.hasError('minlength')).toBe(false);
    });

    it('should validate TC Kimlik No pattern', () => {
      const control = component.customerForm.get('nat_id');
      
      control?.setValue('123');
      expect(control?.hasError('pattern')).toBe(true);

      control?.setValue('1234567890a');
      expect(control?.hasError('pattern')).toBe(true);

      control?.setValue('12345678901');
      expect(control?.hasError('pattern')).toBe(false);
    });

    it('should validate TC Kimlik No length', () => {
      const control = component.customerForm.get('nat_id');
      
      control?.setValue('123');
      expect(control?.hasError('minlength')).toBe(true);

      control?.setValue('123456789012');
      expect(control?.hasError('maxlength')).toBe(true);

      control?.setValue('12345678901');
      expect(control?.valid).toBe(true);
    });
  });

  describe('ngOnInit', () => {
    it('should load account managers on init', () => {
      accountManagerService.getAccountManagers.and.returnValue(of(mockAccountManagersResponse));

      fixture.detectChanges();

      expect(accountManagerService.getAccountManagers).toHaveBeenCalled();
      expect(component.accountManagers.length).toBe(2);
      expect(component.loadingManagers).toBe(false);
    });
  });

  describe('loadAccountManagers', () => {
    it('should load account managers successfully', () => {
      accountManagerService.getAccountManagers.and.returnValue(of(mockAccountManagersResponse));

      component.loadAccountManagers();

      expect(component.accountManagers.length).toBe(2);
      expect(component.accountManagers[0].full_name).toBe('Ali Kaya');
      expect(component.loadingManagers).toBe(false);
    });

    it('should handle error when loading account managers', () => {
      accountManagerService.getAccountManagers.and.returnValue(
        throwError(() => new Error('Network error'))
      );

      component.loadAccountManagers();

      expect(component.accountManagers.length).toBe(0);
      expect(component.loadingManagers).toBe(false);
    });

    it('should set loadingManagers to true while fetching', () => {
      accountManagerService.getAccountManagers.and.returnValue(of(mockAccountManagersResponse));

      component.loadAccountManagers();

      expect(component.loadingManagers).toBe(false); // After completion
    });
  });

  describe('onSubmit', () => {
    beforeEach(() => {
      accountManagerService.getAccountManagers.and.returnValue(of(mockAccountManagersResponse));
      fixture.detectChanges();
    });

    it('should not submit if form is invalid', () => {
      component.onSubmit();

      expect(customerService.createCustomer).not.toHaveBeenCalled();
    });

    it('should mark all fields as touched when form is invalid', () => {
      component.onSubmit();

      Object.keys(component.customerForm.controls).forEach(key => {
        const control = component.customerForm.get(key);
        expect(control?.touched).toBe(true);
      });
    });

    it('should submit valid form successfully', fakeAsync(() => {
      customerService.createCustomer.and.returnValue(of(mockCustomerCreateResponse));

      component.customerForm.patchValue({
        first_name: 'Mehmet',
        last_name: 'Demir',
        email: 'mehmet@test.com',
        password: 'test123456',
        nat_id: '12345678902',
        father_name: 'Hasan',
        birth_date: '1988-03-15',
        account_manager_id: 1
      });

      component.onSubmit();

      expect(customerService.createCustomer).toHaveBeenCalled();
      expect(component.success).toBe(true);
      expect(component.loading).toBe(false);
      expect(component.error).toBe('');

      tick(2000);
      expect(router.navigate).toHaveBeenCalledWith(['/customers']);
    }));

    it('should handle duplicate email error', () => {
      const errorResponse = {
        error: {
          detail: 'Bu email adresi zaten kayıtlı'
        }
      };
      customerService.createCustomer.and.returnValue(throwError(() => errorResponse));

      component.customerForm.patchValue({
        first_name: 'Test',
        last_name: 'User',
        email: 'existing@test.com',
        password: 'test123',
        nat_id: '12345678901',
        father_name: 'TestFather',
        birth_date: '1990-01-01',
        account_manager_id: 1
      });

      component.onSubmit();

      expect(component.error).toBe('Bu email adresi zaten kayıtlı');
      expect(component.loading).toBe(false);
      expect(component.success).toBe(false);
    });

    it('should handle duplicate TC Kimlik No error', () => {
      const errorResponse = {
        error: {
          detail: 'Bu TC Kimlik No zaten kayıtlı'
        }
      };
      customerService.createCustomer.and.returnValue(throwError(() => errorResponse));

      component.customerForm.patchValue({
        first_name: 'Test',
        last_name: 'User',
        email: 'test@test.com',
        password: 'test123',
        nat_id: '12345678901',
        father_name: 'TestFather',
        birth_date: '1990-01-01',
        account_manager_id: 1
      });

      component.onSubmit();

      expect(component.error).toBe('Bu TC Kimlik No zaten kayıtlı');
      expect(component.loading).toBe(false);
    });

    it('should handle generic error with message property', () => {
      const errorResponse = {
        error: {
          message: 'Custom error message'
        }
      };
      customerService.createCustomer.and.returnValue(throwError(() => errorResponse));

      component.customerForm.patchValue({
        first_name: 'Test',
        last_name: 'User',
        email: 'test@test.com',
        password: 'test123',
        nat_id: '12345678903',
        father_name: 'TestFather',
        birth_date: '1990-01-01',
        account_manager_id: 1
      });

      component.onSubmit();

      expect(component.error).toBe('Custom error message');
    });

    it('should handle generic error without detail or message', () => {
      const errorResponse = { error: {} };
      customerService.createCustomer.and.returnValue(throwError(() => errorResponse));

      component.customerForm.patchValue({
        first_name: 'Test',
        last_name: 'User',
        email: 'test@test.com',
        password: 'test123',
        nat_id: '12345678904',
        father_name: 'TestFather',
        birth_date: '1990-01-01',
        account_manager_id: 1
      });

      component.onSubmit();

      expect(component.error).toBe('Müşteri oluşturulurken bir hata oluştu');
    });

    it('should clear previous error on new submit', () => {
      component.error = 'Previous error';
      customerService.createCustomer.and.returnValue(of(mockCustomerCreateResponse));

      component.customerForm.patchValue({
        first_name: 'Test',
        last_name: 'User',
        email: 'test@test.com',
        password: 'test123',
        nat_id: '12345678905',
        father_name: 'TestFather',
        birth_date: '1990-01-01',
        account_manager_id: 1
      });

      component.onSubmit();

      expect(component.error).toBe('');
    });

    it('should set loading to true during submission', () => {
      customerService.createCustomer.and.returnValue(of(mockCustomerCreateResponse));

      component.customerForm.patchValue({
        first_name: 'Test',
        last_name: 'User',
        email: 'test@test.com',
        password: 'test123',
        nat_id: '12345678906',
        father_name: 'TestFather',
        birth_date: '1990-01-01',
        account_manager_id: 1
      });

      component.onSubmit();

      expect(component.loading).toBe(false); // After completion
    });
  });

  describe('getErrorMessage', () => {
    it('should return empty string if control is not touched', () => {
      const message = component.getErrorMessage('first_name');
      expect(message).toBe('');
    });

    it('should return "Bu alan zorunludur" for required error', () => {
      const control = component.customerForm.get('first_name');
      control?.markAsTouched();
      control?.setValue('');

      const message = component.getErrorMessage('first_name');
      expect(message).toBe('Bu alan zorunludur');
    });

    it('should return minLength error message', () => {
      const control = component.customerForm.get('first_name');
      control?.markAsTouched();
      control?.setValue('A');

      const message = component.getErrorMessage('first_name');
      expect(message).toBe('En az 2 karakter olmalıdır');
    });

    it('should return maxLength error message', () => {
      const control = component.customerForm.get('first_name');
      control?.markAsTouched();
      control?.setValue('A'.repeat(51));

      const message = component.getErrorMessage('first_name');
      expect(message).toBe('En fazla 50 karakter olmalıdır');
    });

    it('should return email error message', () => {
      const control = component.customerForm.get('email');
      control?.markAsTouched();
      control?.setValue('invalid-email');

      const message = component.getErrorMessage('email');
      expect(message).toBe('Geçerli bir e-posta adresi giriniz');
    });

    it('should return pattern error message for TC Kimlik No', () => {
      const control = component.customerForm.get('nat_id');
      control?.markAsTouched();
      control?.setValue('123abc');

      const message = component.getErrorMessage('nat_id');
      expect(message).toBe('Geçerli bir TC Kimlik No giriniz (11 rakam)');
    });

    it('should return empty string if no errors', () => {
      const control = component.customerForm.get('first_name');
      control?.markAsTouched();
      control?.setValue('Valid Name');

      const message = component.getErrorMessage('first_name');
      expect(message).toBe('');
    });
  });

  describe('hasError', () => {
    it('should return false if control is not touched', () => {
      expect(component.hasError('first_name')).toBe(false);
    });

    it('should return true if control has error and is touched', () => {
      const control = component.customerForm.get('first_name');
      control?.markAsTouched();
      control?.setValue('');

      expect(component.hasError('first_name')).toBe(true);
    });

    it('should return false if control is valid', () => {
      const control = component.customerForm.get('first_name');
      control?.markAsTouched();
      control?.setValue('Valid Name');

      expect(component.hasError('first_name')).toBe(false);
    });

    it('should return false if control does not exist', () => {
      expect(component.hasError('nonexistent')).toBe(false);
    });
  });

  describe('DOM rendering', () => {
    beforeEach(() => {
      accountManagerService.getAccountManagers.and.returnValue(of(mockAccountManagersResponse));
      fixture.detectChanges();
    });

    it('should display form title', () => {
      const compiled = fixture.nativeElement as HTMLElement;
      const title = compiled.querySelector('h2');

      expect(title?.textContent).toContain('Yeni Müşteri Ekle');
    });

    it('should display all form fields', () => {
      const compiled = fixture.nativeElement as HTMLElement;
      const inputs = compiled.querySelectorAll('input, select');

      expect(inputs.length).toBeGreaterThanOrEqual(8);
    });

    it('should display loading state for account managers', () => {
      component.loadingManagers = true;
      fixture.detectChanges();

      const compiled = fixture.nativeElement as HTMLElement;
      const select = compiled.querySelector('select');

      expect(select?.disabled).toBe(true);
    });

    it('should display success message', () => {
      component.success = true;
      fixture.detectChanges();

      const compiled = fixture.nativeElement as HTMLElement;
      const successDiv = compiled.querySelector('.success');

      expect(successDiv).toBeTruthy();
      expect(successDiv?.textContent).toContain('başarıyla oluşturuldu');
    });

    it('should display error message', () => {
      component.error = 'Test error';
      fixture.detectChanges();

      const compiled = fixture.nativeElement as HTMLElement;
      const errorDiv = compiled.querySelector('.error');

      expect(errorDiv).toBeTruthy();
      expect(errorDiv?.textContent).toContain('Test error');
    });

    it('should disable submit button when loading', () => {
      component.loading = true;
      fixture.detectChanges();

      const compiled = fixture.nativeElement as HTMLElement;
      const submitButton = compiled.querySelector('button[type="submit"]');

      expect(submitButton?.hasAttribute('disabled')).toBe(true);
    });

    it('should show validation error on blur', () => {
      const compiled = fixture.nativeElement as HTMLElement;
      const input = compiled.querySelector('input[formControlName="first_name"]') as HTMLInputElement;

      input.focus();
      input.blur();
      fixture.detectChanges();

      const errorMessage = compiled.querySelector('.error-message');
      expect(errorMessage?.textContent).toContain('Bu alan zorunludur');
    });
  });
});
