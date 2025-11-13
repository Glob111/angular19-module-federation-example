import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { AssetListComponent } from './asset-list.component';

describe('AssetListComponent', () => {
  let component: AssetListComponent;
  let fixture: ComponentFixture<AssetListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AssetListComponent],
      imports: [HttpClientTestingModule, RouterTestingModule]
    }).compileComponents();

    fixture = TestBed.createComponent(AssetListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should filter assets by search term', () => {
    component.assets = [
      { id: '1', name: 'Server', status: 'active', owner: 'DevOps' },
      { id: '2', name: 'Database', status: 'active', owner: 'DB Team' }
    ];
    component.searchTerm = 'Server';
    component.applyFilters();
    expect(component.filteredAssets.length).toBe(1);
    expect(component.filteredAssets[0].name).toBe('Server');
  });

  it('should filter assets by status', () => {
    component.assets = [
      { id: '1', name: 'Server', status: 'active', owner: 'DevOps' },
      { id: '2', name: 'Database', status: 'inactive', owner: 'DB Team' }
    ];
    component.statusFilter = 'active';
    component.applyFilters();
    expect(component.filteredAssets.length).toBe(1);
    expect(component.filteredAssets[0].status).toBe('active');
  });
});

