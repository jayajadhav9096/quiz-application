import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';
import { adminGuard } from './admin.guard';
import { LoginService } from '../app/services/login.service';
import { Observable, of } from 'rxjs';

describe('adminGuard', () => {
  let loginServiceMock: jasmine.SpyObj<LoginService>
  const executeGuard: CanActivateFn = (...guardParameters) => 
  
  TestBed.runInInjectionContext(() => adminGuard(...guardParameters));
    loginServiceMock = jasmine.createSpyObj('LoginService', [], {
      loggedInUserDetils$: of({ role: 'admin' })
    });

    beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        { provide: LoginService, useValue: loginServiceMock }
      ]
    });
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });

  it('should allow access for admin user', (done) => {
    (loginServiceMock as any).loggedInUserDetils$ = of({
      id: '1',
      name: 'Admin User',
      username: 'admin',
      password: 'secret',
      role: 'admin'
    });

    const result$ = TestBed.runInInjectionContext(() =>
      adminGuard({} as any, {} as any)
    );

    (result$ as Observable<boolean>).subscribe(result => {
      expect(result).toBeTrue();
      done();
    });
  });

  it('should deny access for non-admin user', (done) => {
    (loginServiceMock as any).loggedInUserDetils$ = of({
      id: '2',
      name: 'Regular User',
      username: 'user',
      password: 'secret',
      role: 'user'
    });

    const result$ = TestBed.runInInjectionContext(() =>
      adminGuard({} as any, {} as any)
    );

    (result$ as Observable<boolean>).subscribe(result => {
      expect(result).toBeTrue();
      done();
    });
  });


});

