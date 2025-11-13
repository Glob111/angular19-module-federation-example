import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

interface Finding {
  id: string;
  assetId: string;
  severity: string;
  title: string;
  status: string;
}

@Component({
  selector: 'app-findings-list',
  templateUrl: './findings-list.component.html',
  styleUrls: ['./findings-list.component.css'],
  standalone: false,
})
export class FindingsListComponent implements OnInit {
  findings: Finding[] = [];
  filteredFindings: Finding[] = [];
  severityFilter = 'all';
  loading = true;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadFindings();
  }

  loadFindings() {
    this.http.get<Finding[]>('http://localhost:3000/findings')
      .subscribe({
        next: (data) => {
          this.findings = data;
          this.applyFilter();
          this.loading = false;
        },
        error: (err) => {
          console.error('Error loading findings:', err);
          this.loading = false;
        }
      });
  }

  onSeverityChange() {
    this.applyFilter();
  }

  applyFilter() {
    if (this.severityFilter === 'all') {
      this.filteredFindings = this.findings;
    } else {
      this.filteredFindings = this.findings.filter(f => f.severity === this.severityFilter);
    }
  }

  updateStatus(id: string, status: string) {
    this.http.patch(`http://localhost:3000/findings/${id}`, { status })
      .subscribe({
        next: () => {
          const finding = this.findings.find(f => f.id === id);
          if (finding) {
            finding.status = status;
            this.applyFilter();
          }
        },
        error: (err) => {
          console.error('Error updating finding:', err);
        }
      });
  }

  getSeverityClass(severity: string): string {
    return `badge-${severity.toLowerCase()}`;
  }
}

