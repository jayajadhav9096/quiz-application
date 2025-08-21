import { ComponentFixture, TestBed, fakeAsync, flush, tick } from '@angular/core/testing';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { DashboardComponent } from './dashboard.component';
import { LoginService } from '../services/login.service';
import { QuizModelComponent } from '../quiz-model/quiz-model.component';
import { of } from 'rxjs';
import { LoginComponent } from '../login/login.component';

import { RouterTestingModule } from '@angular/router/testing';


describe('DashboardComponent', () => {
  let component: DashboardComponent;
  let fixture: ComponentFixture<DashboardComponent>;
  let mockLoginService: jasmine.SpyObj<LoginService>;
  let mockRouter: jasmine.SpyObj<Router>;
  let router: Router;

  beforeEach(async () => {
   
    mockRouter = jasmine.createSpyObj('Router', ['navigate']);
    mockLoginService = jasmine.createSpyObj('LoginService', ['getCurrentUser', 'logout']);

    mockLoginService.getCurrentUser.and.returnValue({
      id: '1',
      name: 'Alice Johnson',
      username: 'alice@gmail.com',
      password: 'pass1234',
      role: 'user'
    });
    mockLoginService.logout.and.stub();

    await TestBed.configureTestingModule({
      imports: [ RouterModule.forRoot([
          { path: 'login', component: LoginComponent }
        ]),
        DashboardComponent,
        QuizModelComponent,
        LoginComponent
      ],
      providers: [
        { provide: Router,  navigate: jasmine.createSpy('navigate')},
        { provide: LoginService, useValue: mockLoginService },
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: { params: {}, queryParams: {} },
            paramMap: of(new Map()),
            queryParamMap: of(new Map())
          }
        },
      ]
    }).compileComponents();
      router = TestBed.inject(Router);
      spyOn(router, 'navigate'); 
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should set currentUserFirstName and isAdmin to false for a standard user in ngOnInit', () => {
    mockLoginService.getCurrentUser.and.returnValue({
      "id": '1',
      "name": "Alice Johnson",
      "username": "alice@gmail.com",
      "password": "pass1234",
      "role": "user"
    });
    component.ngOnInit();
    expect(component.currentUserFirstName).toBe('Alice Johnson');
    expect(component['isAdmin']).toBeFalse();
  });

  it('should set currentUserFirstName and isAdmin to true for an admin user in ngOnInit', () => {
    mockLoginService.getCurrentUser.and.returnValue({
      "id": '2',
      "name": "Admin User",
      "username": "admin@example.com",
      "password": "adminpass",
      "role": "admin"
    });
    component.ngOnInit(); 
    expect(component['isAdmin']).toBeTrue();
    expect(component.currentUserFirstName).toBe('Admin User');
  });


  it('should set showModal to true and modalType to "logout" on onLogout()', () => {
    component.onLogout();
    expect(component.showModal).toBeTrue();
    expect(component.modalType).toBe('logout');
  });

  it('should call loginService.logout and navigate to /login on handleConfirmLogout()', fakeAsync(() => {
    component.modalType = 'logout'; 
    component.showModal = true;
    component.handleConfirmLogout();
    expect(component.showModal).toBeFalse(); 
    expect(mockLoginService.logout).toHaveBeenCalled();
    tick(0);
    expect(router.navigate).toHaveBeenCalledWith(['/login']);
  }));

  it('should not logout or navigate if modalType is not "logout"', fakeAsync(() => {
    component.modalType = null; 
    component.showModal = true;
    component.handleConfirmLogout();
    expect(component.showModal).toBeFalse();
    expect(mockLoginService.logout).not.toHaveBeenCalled();
    expect(mockRouter.navigate).not.toHaveBeenCalled();
    tick();
  }));

  it('should set showModal to false on cleanupModal()', () => {
    component.showModal = true;
    component.cleanupModal();
    expect(component.showModal).toBeFalse();
  });

});