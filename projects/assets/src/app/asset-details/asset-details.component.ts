import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

interface Vulnerability {
  id: string;
  severity: string;
  description: string;
}

interface Asset {
  id: string;
  name: string;
  status: string;
  owner: string;
  vulnerabilities?: Vulnerability[];
}

@Component({
  selector: 'app-asset-details',
  templateUrl: './asset-details.component.html',
  styleUrls: ['./asset-details.component.css'],
  standalone: false
})
export class AssetDetailsComponent implements OnInit {
  asset: Asset | null = null;
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadAsset(id);
    }
  }

  loadAsset(id: string) {
    this.http.get<Asset>(`http://localhost:3000/assets/${id}`)
      .subscribe({
        next: (data) => {
          this.asset = data;
          this.loading = false;
        },
        error: (err) => {
          console.error('Error loading asset:', err);
          this.loading = false;
        }
      });
  }

  goBack() {
    this.router.navigate(['/assets']);
  }

  getSeverityClass(severity: string): string {
    return `badge-${severity.toLowerCase()}`;
  }
}

