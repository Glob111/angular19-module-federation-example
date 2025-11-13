import {Component} from '@angular/core';
import {HttpClient} from "@angular/common/http";

interface Metric {
  label: string;
  value: number;
  link: string;
  color: string;
}

@Component({
    selector: 'app-dashboard',
    templateUrl: './dashboard.component.html',
    styleUrls: ['./dashboard.component.css'],
    standalone: false
})
export class DashboardComponent {
  metrics: Metric[] = [];
  loading = true;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadMetrics();
  }

  loadMetrics() {
    Promise.all([
      this.http.get<any[]>('http://localhost:3000/assets').toPromise(),
      this.http.get<any[]>('http://localhost:3000/findings').toPromise(),
      this.http.get<any[]>('http://localhost:3000/users').toPromise()
    ]).then(([assets, findings, users]) => {
      const criticalFindings = findings?.filter(f => f.severity === 'critical').length || 0;
      const activeAssets = assets?.filter(a => a.status === 'active').length || 0;

      this.metrics = [
        {
          label: 'Total Assets',
          value: assets?.length || 0,
          link: '/assets',
          color: 'var(--accent-secondary)'
        },
        {
          label: 'Active Assets',
          value: activeAssets,
          link: '/assets',
          color: 'var(--accent-secondary)'
        },
        {
          label: 'Total Findings',
          value: findings?.length || 0,
          link: '/findings',
          color: 'var(--accent)'
        },
        {
          label: 'Critical Findings',
          value: criticalFindings,
          link: '/findings',
          color: 'var(--accent)'
        },
        {
          label: 'Total Users',
          value: users?.length || 0,
          link: '/users',
          color: '#ffd700'
        }
      ];
      this.loading = false;
    }).catch(err => {
      console.error('Error loading metrics:', err);
      this.loading = false;
    });
  }
}
