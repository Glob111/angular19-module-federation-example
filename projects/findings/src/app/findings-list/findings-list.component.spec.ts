import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FindingsListComponent } from './findings-list.component';

describe('FindingsListComponent', () => {
  let component: FindingsListComponent;
  let fixture: ComponentFixture<FindingsListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FindingsListComponent],
      imports: [HttpClientTestingModule]
    }).compileComponents();

    fixture = TestBed.createComponent(FindingsListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should filter findings by severity', () => {
    component.findings = [
      { id: 'f1', assetId: '1', severity: 'critical', title: 'Test', status: 'open' },
      { id: 'f2', assetId: '2', severity: 'high', title: 'Test 2', status: 'open' }
    ];
    component.severityFilter = 'critical';
    component.applyFilter();
    expect(component.filteredFindings.length).toBe(1);
    expect(component.filteredFindings[0].severity).toBe('critical');
  });
});

