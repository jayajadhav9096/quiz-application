import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoginComponent } from './login.component';
import { provideHttpClient } from '@angular/common/http';
import { LoginService } from '../services/login.service';
import { ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { User } from '../model/user';
import { of, throwError } from 'rxjs';

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;
  let mockLoginService: any;
  let mockRouter: any;


  beforeEach(async () => {
    mockLoginService = {
      login: jasmine.createSpy()
    };
    mockRouter = {
      navigate: jasmine.createSpy()
    };
    await TestBed.configureTestingModule({
      
      imports: [LoginComponent, ReactiveFormsModule],
      providers: [
        provideHttpClient(),
        { provide: LoginService, useValue: mockLoginService },
        { provide: Router, useValue: mockRouter }
      ]

    })
    .compileComponents();

    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  
  it('should initialize the form with default values', () => {
    expect(component.loginForm).toBeDefined();
    expect(component.username.value).toBe('alice@gmail.com');
    expect(component.password.value).toBe('pass1234');
  });


  it('should call loginService and navigate on successful login', () => {
    const mockUser: User = {id: '1', name: 'Alice', username: 'alice@gmail.com', password: '', role: 'user'};

    mockLoginService.login.and.returnValue(of(mockUser));
  
    component['loginForm'].patchValue({
      username: 'alice@gmail.com',
      password: 'pass1234'
    });
  
    (component as any).onSubmit();
  
    expect(mockLoginService.login).toHaveBeenCalledWith('alice@gmail.com', 'pass1234');
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/dashboard']);
  });

    
  it('should set error message on failed login', () => {
    const error = new Error('Invalid credentials');
    mockLoginService.login.and.returnValue(throwError(() => error));

    (component as any).onSubmit();

    expect(mockLoginService.login).toHaveBeenCalled();
    expect(component['hasError']).toBe('Invalid credentials');
  });

  it('should toggle password visibility', () => {
    expect(component.showPassword).toBeFalse();
    component.togglePassword();
    expect(component.showPassword).toBeTrue();
    component.togglePassword();
    expect(component.showPassword).toBeFalse();
  });

  // it('should return username and password controls', () => {
  //   expect(component.username).toBe((component as any).loginForm.get('username'));
  //   expect(component.password).toBe((component as any).loginForm.get('password'));
  // });

});
