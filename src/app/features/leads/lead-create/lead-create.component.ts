import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { LeadService } from '../../../core/services/lead.service';
import { AccountManagerService } from '../../../core/services/account-manager.service';
import { LeadSource, LeadSourceLabels } from '../../../shared/enums/lead.enums';
import { AccountManager } from '../../../shared/models/account-manager.model';

@Component({
  selector: 'app-lead-create',
  standalone: true,
  imports: [CommonModule, RouterLink, ReactiveFormsModule],
  templateUrl: './lead-create.component.html',
  styleUrl: './lead-create.component.css'
})
export class LeadCreateComponent implements OnInit {
  leadForm!: FormGroup;
  loading = false;
  loadingManagers = false;
  error = '';
  success = false;
  accountManagers: AccountManager[] = [];

  // Enums for template
  leadSources = Object.values(LeadSource);
  sourceLabels = LeadSourceLabels;

  constructor(
    private fb: FormBuilder,
    private leadService: LeadService,
    private accountManagerService: AccountManagerService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadAccountManagers();
  }

  initForm(): void {
    const now = new Date();
    const localDatetime = new Date(now.getTime() - (now.getTimezoneOffset() * 60000))
      .toISOString()
      .slice(0, 16);

    this.leadForm = this.fb.group({
      first_name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      last_name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.pattern(/^(\+90|0)?[0-9]{10}$/)]],
      company_name: ['', [Validators.maxLength(100)]],
      job_title: ['', [Validators.maxLength(100)]],
      source: [LeadSource.WEB, [Validators.required]],
      description: ['', [Validators.maxLength(500)]],
      first_contact_date: [localDatetime, [Validators.required]],
      owner_id: ['']
    });
  }

  loadAccountManagers(): void {
    this.loadingManagers = true;
    this.accountManagerService.getAccountManagers().subscribe({
      next: (response) => {
        this.accountManagers = response.data.account_managers;
        this.loadingManagers = false;
      },
      error: (err) => {
        console.error('Error loading account managers:', err);
        this.loadingManagers = false;
      }
    });
  }

  onSubmit(): void {
    if (this.leadForm.invalid) {
      this.markFormGroupTouched(this.leadForm);
      return;
    }

    this.loading = true;
    this.error = '';
    this.success = false;

    const formValue = this.leadForm.value;
    const leadData = {
      ...formValue,
      owner_id: formValue.owner_id ? Number(formValue.owner_id) : undefined
    };

    this.leadService.createLead(leadData).subscribe({
      next: (response) => {
        this.success = true;
        this.loading = false;
        setTimeout(() => {
          this.router.navigate(['/leads']);
        }, 2000);
      },
      error: (err) => {
        this.loading = false;
        if (err.error?.detail) {
          this.error = err.error.detail;
        } else if (err.error?.message) {
          this.error = err.error.message;
        } else {
          this.error = 'Lead oluşturulurken bir hata oluştu';
        }
      }
    });
  }

  hasError(field: string): boolean {
    const control = this.leadForm.get(field);
    return !!(control && control.invalid && (control.dirty || control.touched));
  }

  getErrorMessage(field: string): string {
    const control = this.leadForm.get(field);
    if (!control || !control.errors) {
      return '';
    }

    if (control.errors['required']) {
      return 'Bu alan zorunludur';
    }
    if (control.errors['email']) {
      return 'Geçerli bir e-posta adresi girin';
    }
    if (control.errors['minlength']) {
      return `En az ${control.errors['minlength'].requiredLength} karakter olmalıdır`;
    }
    if (control.errors['maxlength']) {
      return `En fazla ${control.errors['maxlength'].requiredLength} karakter olabilir`;
    }
    if (control.errors['pattern']) {
      return 'Geçerli bir telefon numarası girin (örn: 05551234567)';
    }
    return 'Geçersiz değer';
  }

  private markFormGroupTouched(formGroup: FormGroup): void {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      control?.markAsTouched();
    });
  }
}
