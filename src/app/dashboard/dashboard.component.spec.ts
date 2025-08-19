import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DashboardComponent } from './dashboard.component';
import { provideHttpClient } from '@angular/common/http';
import { LoginService } from '../services/login.service';
import { ActivatedRoute, provideRouter } from '@angular/router';

describe('DashboardComponent', () => {
  let component: DashboardComponent;
  let service: LoginService;
  let fixture: ComponentFixture<DashboardComponent>;

  beforeEach(async () => {
    
    await TestBed.configureTestingModule({
      providers: [ 
        provideHttpClient(),
        LoginService,
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: { params: {}, queryParams: {} },
            paramMap: new Map(),
            queryParamMap: new Map()
          }
        }
      ]
    })
    .compileComponents();
    service = TestBed.inject(LoginService);
    fixture = TestBed.createComponent(DashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
