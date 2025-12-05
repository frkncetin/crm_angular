import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CustomerService } from '../../../core/services/customer.service';
import { Customer, IndividualCustomer } from '../../../shared/models/customer.model';
import { Sector, ImportanceLevel, SectorLabels, ImportanceLevelLabels, ImportanceLevelColors } from '../../../shared/enums/customer.enums';

@Component({
  selector: 'app-customers-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './customers-list.component.html',
  styleUrl: './customers-list.component.css'
})
export class CustomersListComponent implements OnInit {
  customers: (Customer | IndividualCustomer)[] = [];
  filteredCustomers: (Customer | IndividualCustomer)[] = [];
  totalCustomers: number = 0;
  loading: boolean = false;
  error: string = '';
  
  // Filters
  showActiveOnly: boolean = true;
  selectedSector: string = '';
  selectedImportanceLevel: string = '';
  searchTerm: string = '';

  // Enum references for template
  sectors = Object.values(Sector);
  importanceLevels = Object.values(ImportanceLevel);
  sectorLabels = SectorLabels;
  importanceLevelLabels = ImportanceLevelLabels;
  importanceLevelColors = ImportanceLevelColors;

  constructor(private customerService: CustomerService) {}

  ngOnInit(): void {
    this.loadCustomers();
  }

  loadCustomers(): void {
    this.loading = true;
    this.error = '';
    
    const serviceCall = this.showActiveOnly 
      ? this.customerService.getActiveIndividualCustomers()
      : this.customerService.getIndividualCustomers();
    
    serviceCall.subscribe({
      next: (response) => {
        if (response.success) {
          this.customers = response.data;
          this.totalCustomers = response.data.length;
          this.applyFilters();
        }
        this.loading = false;
      },
      error: (err) => {
        // Fallback to legacy endpoint if new endpoint fails
        this.customerService.getCustomers().subscribe({
          next: (response) => {
            if (response.success) {
              this.customers = response.data.customers;
              this.totalCustomers = response.data.total;
              this.applyFilters();
            }
            this.loading = false;
          },
          error: () => {
            this.error = 'Müşteriler yüklenirken bir hata oluştu';
            this.loading = false;
            console.error('Error loading customers:', err);
          }
        });
      }
    });
  }

  applyFilters(): void {
    this.filteredCustomers = this.customers.filter(customer => {
      const individualCustomer = customer as IndividualCustomer;
      
      // Search filter
      if (this.searchTerm) {
        const searchLower = this.searchTerm.toLowerCase();
        const matchesSearch = 
          customer.first_name.toLowerCase().includes(searchLower) ||
          customer.last_name.toLowerCase().includes(searchLower) ||
          customer.email.toLowerCase().includes(searchLower) ||
          customer.nat_id.includes(searchLower);
        if (!matchesSearch) return false;
      }

      // Sector filter
      if (this.selectedSector && individualCustomer.sector !== this.selectedSector) {
        return false;
      }

      // Importance level filter
      if (this.selectedImportanceLevel && individualCustomer.importance_level !== this.selectedImportanceLevel) {
        return false;
      }

      return true;
    });
  }

  onFilterChange(): void {
    this.applyFilters();
  }

  onActiveFilterChange(): void {
    this.loadCustomers();
  }

  toggleCustomerStatus(customer: IndividualCustomer): void {
    const serviceCall = customer.is_active
      ? this.customerService.deactivateIndividualCustomer(customer.id)
      : this.customerService.activateIndividualCustomer(customer.id);

    serviceCall.subscribe({
      next: (response) => {
        if (response.success) {
          this.loadCustomers();
        }
      },
      error: (err) => {
        console.error('Error toggling customer status:', err);
        alert('Müşteri durumu güncellenirken bir hata oluştu');
      }
    });
  }

  deleteCustomer(id: number): void {
    if (!confirm('Bu müşteriyi silmek istediğinizden emin misiniz?')) {
      return;
    }

    this.customerService.deleteIndividualCustomer(id).subscribe({
      next: (response) => {
        if (response.success) {
          this.loadCustomers();
        }
      },
      error: (err) => {
        console.error('Error deleting customer:', err);
        alert('Müşteri silinirken bir hata oluştu');
      }
    });
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('tr-TR');
  }

  getSectorLabel(sector?: Sector): string {
    return sector ? this.sectorLabels[sector] : '-';
  }

  getImportanceLevelLabel(level?: ImportanceLevel): string {
    return level ? this.importanceLevelLabels[level] : '-';
  }

  getImportanceLevelColor(level?: ImportanceLevel): string {
    return level ? this.importanceLevelColors[level] : '#94A3B8';
  }

  isIndividualCustomer(customer: Customer | IndividualCustomer): customer is IndividualCustomer {
    return 'is_active' in customer;
  }
}
