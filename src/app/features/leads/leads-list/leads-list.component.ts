import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { LeadService } from '../../../core/services/lead.service';
import { Lead } from '../../../shared/models/lead.model';
import { 
  LeadSource, 
  LeadStatus, 
  LeadScore, 
  LeadSourceLabels, 
  LeadStatusLabels, 
  LeadStatusColors,
  LeadScoreLabels,
  LeadScoreColors,
  LeadScoreBgColors
} from '../../../shared/enums/lead.enums';

@Component({
  selector: 'app-leads-list',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './leads-list.component.html',
  styleUrl: './leads-list.component.css'
})
export class LeadsListComponent implements OnInit {
  leads: Lead[] = [];
  filteredLeads: Lead[] = [];
  loading = false;
  error = '';
  
  // Filters
  searchTerm = '';
  selectedStatus: LeadStatus | '' = '';
  selectedSource: LeadSource | '' = '';
  selectedScoreCategory: LeadScore | '' = '';
  showUnassignedOnly = false;

  // Enums for template
  leadStatuses = Object.values(LeadStatus);
  leadSources = Object.values(LeadSource);
  leadScores = Object.values(LeadScore);
  
  // Labels for template
  sourceLabels = LeadSourceLabels;
  statusLabels = LeadStatusLabels;
  statusColors = LeadStatusColors;
  scoreLabels = LeadScoreLabels;
  scoreColors = LeadScoreColors;
  scoreBgColors = LeadScoreBgColors;

  constructor(private leadService: LeadService) {}

  ngOnInit(): void {
    this.loadLeads();
  }

  loadLeads(): void {
    this.loading = true;
    this.error = '';

    this.leadService.getLeads().subscribe({
      next: (response) => {
        this.leads = response.data;
        this.applyFilters();
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Lead\'ler yüklenirken bir hata oluştu';
        this.loading = false;
        console.error('Error loading leads:', err);
      }
    });
  }

  applyFilters(): void {
    this.filteredLeads = this.leads.filter(lead => {
      const matchesSearch = !this.searchTerm || 
        lead.full_name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        lead.email.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        (lead.company_name && lead.company_name.toLowerCase().includes(this.searchTerm.toLowerCase()));
      
      const matchesStatus = !this.selectedStatus || lead.status === this.selectedStatus;
      const matchesSource = !this.selectedSource || lead.source === this.selectedSource;
      const matchesScore = !this.selectedScoreCategory || lead.score_category === this.selectedScoreCategory;
      const matchesUnassigned = !this.showUnassignedOnly || !lead.owner_id;

      return matchesSearch && matchesStatus && matchesSource && matchesScore && matchesUnassigned;
    });
  }

  getScoreBarWidth(score: number): string {
    return `${score}%`;
  }

  qualifyLead(lead: Lead): void {
    if (!confirm(`${lead.full_name} adlı lead'i kalifiye etmek istediğinize emin misiniz? (+20 puan)`)) {
      return;
    }

    this.leadService.qualifyLead(lead.id).subscribe({
      next: (response) => {
        const index = this.leads.findIndex(l => l.id === lead.id);
        if (index !== -1) {
          this.leads[index] = response.data;
          this.applyFilters();
        }
      },
      error: (err) => {
        alert('Lead kalifiye edilirken bir hata oluştu');
        console.error('Error qualifying lead:', err);
      }
    });
  }

  disqualifyLead(lead: Lead): void {
    if (!confirm(`${lead.full_name} adlı lead'i diskalifiye etmek istediğinize emin misiniz?`)) {
      return;
    }

    this.leadService.disqualifyLead(lead.id).subscribe({
      next: (response) => {
        const index = this.leads.findIndex(l => l.id === lead.id);
        if (index !== -1) {
          this.leads[index] = response.data;
          this.applyFilters();
        }
      },
      error: (err) => {
        alert('Lead diskalifiye edilirken bir hata oluştu');
        console.error('Error disqualifying lead:', err);
      }
    });
  }

  deleteLead(lead: Lead): void {
    if (!confirm(`${lead.full_name} adlı lead'i silmek istediğinize emin misiniz? Bu işlem geri alınamaz.`)) {
      return;
    }

    this.leadService.deleteLead(lead.id).subscribe({
      next: () => {
        this.leads = this.leads.filter(l => l.id !== lead.id);
        this.applyFilters();
      },
      error: (err) => {
        alert('Lead silinirken bir hata oluştu');
        console.error('Error deleting lead:', err);
      }
    });
  }

  canQualify(lead: Lead): boolean {
    return lead.status === LeadStatus.NEW || lead.status === LeadStatus.CONTACTED;
  }

  canDisqualify(lead: Lead): boolean {
    return lead.status !== LeadStatus.UNQUALIFIED && lead.status !== LeadStatus.CONVERTED;
  }

  canConvert(lead: Lead): boolean {
    return lead.status === LeadStatus.QUALIFIED;
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('tr-TR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }
}
