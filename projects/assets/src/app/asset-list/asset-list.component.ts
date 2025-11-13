import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

interface Asset {
  id: string;
  name: string;
  status: string;
  owner: string;
}

@Component({
  selector: 'app-asset-list',
  templateUrl: './asset-list.component.html',
  styleUrls: ['./asset-list.component.css'],
  standalone: false,
})
export class AssetListComponent implements OnInit {
  assets: Asset[] = [];
  filteredAssets: Asset[] = [];
  searchTerm = '';
  statusFilter = 'all';
  loading = true;
  currentPage = 1;
  itemsPerPage = 10;

  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit() {
    this.loadAssets();
  }

  loadAssets() {
    this.http.get<Asset[]>('http://localhost:3000/assets')
      .subscribe({
        next: (data) => {
          this.assets = data;
          this.filteredAssets = data;
          this.loading = false;
        },
        error: (err) => {
          console.error('Error loading assets:', err);
          this.loading = false;
        }
      });
  }

  onSearch() {
    this.applyFilters();
  }

  onStatusChange() {
    this.applyFilters();
  }

  applyFilters() {
    this.filteredAssets = this.assets.filter(asset => {
      const matchesSearch = asset.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                           asset.owner.toLowerCase().includes(this.searchTerm.toLowerCase());
      const matchesStatus = this.statusFilter === 'all' || asset.status === this.statusFilter;
      return matchesSearch && matchesStatus;
    });
    this.currentPage = 1;
  }

  viewDetails(id: string) {
    this.router.navigate(['/assets', id]);
  }

  get totalPages(): number {
    return Math.ceil(this.filteredAssets.length / this.itemsPerPage);
  }

  get paginatedAssets(): Asset[] {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    return this.filteredAssets.slice(start, start + this.itemsPerPage);
  }

  goToPage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
  }
}

