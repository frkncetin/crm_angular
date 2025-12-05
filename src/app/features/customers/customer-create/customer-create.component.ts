import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CustomerService } from '../../../core/services/customer.service';
import { AccountManagerService } from '../../../core/services/account-manager.service';
import { IndividualCustomerCreate } from '../../../shared/models/customer.model';
import { AccountManager } from '../../../shared/models/account-manager.model';
import { Sector, ImportanceLevel, SectorLabels, ImportanceLevelLabels } from '../../../shared/enums/customer.enums';

@Component({
  selector: 'app-customer-create',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './customer-create.component.html',
  styleUrl: './customer-create.component.css'
})
export class CustomerCreateComponent implements OnInit {
  customerForm: FormGroup;
  accountManagers: AccountManager[] = [];
  loading: boolean = false;
  loadingManagers: boolean = false;
  error: string = '';
  success: boolean = false;

  // Enum references for template
  sectors = Object.values(Sector);
  importanceLevels = Object.values(ImportanceLevel);
  sectorLabels = SectorLabels;
  importanceLevelLabels = ImportanceLevelLabels;

  constructor(
    private fb: FormBuilder,
    private customerService: CustomerService,
    private accountManagerService: AccountManagerService,
    private router: Router
  ) {
    this.customerForm = this.fb.group({
      first_name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      last_name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      phone: ['', [Validators.pattern(/^(\+90|0)?[0-9]{10}$/)]],
      address: ['', [Validators.maxLength(200)]],
      city: ['', [Validators.maxLength(50)]],
      country: ['Türkiye'],
      nat_id: ['', [Validators.required, Validators.minLength(11), Validators.maxLength(11), Validators.pattern(/^[0-9]{11}$/)]],
      father_name: ['', [Validators.minLength(2), Validators.maxLength(50)]],
      birth_date: ['', [Validators.required]],
      sector: [''],
      importance_level: [''],
      account_manager_id: ['']
    });
  }

  ngOnInit(): void {
    this.loadAccountManagers();
  }

  loadAccountManagers(): void {
    this.loadingManagers = true;
    this.accountManagerService.getAccountManagers().subscribe({
      next: (response) => {
        if (response.success) {
          this.accountManagers = response.data.account_managers;
        }
        this.loadingManagers = false;
      },
      error: (err) => {
        console.error('Error loading account managers:', err);
        this.loadingManagers = false;
      }
    });
  }

  onSubmit(): void {
    if (this.customerForm.invalid) {
      this.markFormGroupTouched(this.customerForm);
      return;
    }

    this.loading = true;
    this.error = '';
    this.success = false;

    const customerData: IndividualCustomerCreate = this.customerForm.value;

    this.customerService.createIndividualCustomer(customerData).subscribe({
      next: (response) => {
        this.success = true;
        this.loading = false;
        setTimeout(() => {
          this.router.navigate(['/customers']);
        }, 2000);
      },
      error: (err) => {
        this.loading = false;
        // Try legacy endpoint if new one fails
        if (err.status === 404) {
          this.customerService.createCustomer(customerData as any).subscribe({
            next: () => {
              this.success = true;
              this.loading = false;
              setTimeout(() => {
                this.router.navigate(['/customers']);
              }, 2000);
            },
            error: (legacyErr) => {
              if (legacyErr.error?.detail) {
                this.error = legacyErr.error.detail;
              } else if (legacyErr.error?.message) {
                this.error = legacyErr.error.message;
              } else {
                this.error = 'Müşteri oluşturulurken bir hata oluştu';
              }
            }
          });
        } else {
          if (err.error?.detail) {
            this.error = err.error.detail;
          } else if (err.error?.message) {
            this.error = err.error.message;
          } else {
            this.error = 'Müşteri oluşturulurken bir hata oluştu';
          }
        }
      }
    });
  }

  private markFormGroupTouched(formGroup: FormGroup): void {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      control?.markAsTouched();
    });
  }

  getErrorMessage(fieldName: string): string {
    const control = this.customerForm.get(fieldName);
    if (!control || !control.errors || !control.touched) {
      return '';
    }

    if (control.errors['required']) {
      return 'Bu alan zorunludur';
    }
    if (control.errors['minlength']) {
      return `En az ${control.errors['minlength'].requiredLength} karakter olmalıdır`;
    }
    if (control.errors['maxlength']) {
      return `En fazla ${control.errors['maxlength'].requiredLength} karakter olmalıdır`;
    }
    if (control.errors['email']) {
      return 'Geçerli bir e-posta adresi giriniz';
    }
    if (control.errors['pattern']) {
      return 'Geçerli bir TC Kimlik No giriniz (11 rakam)';
    }
    return '';
  }

  hasError(fieldName: string): boolean {
    const control = this.customerForm.get(fieldName);
    return !!(control && control.errors && control.touched);
  }
}
