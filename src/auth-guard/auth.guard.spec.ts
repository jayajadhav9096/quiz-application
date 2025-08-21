import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, CanActivateFn, Router, RouterStateSnapshot } from '@angular/router';

import { authGuard } from './auth.guard';
import { LoginService } from '../app/services/login.service';
import { isObservable, of } from 'rxjs';

describe('authGuard', () => {
  let loginServiceMock: any;
  let routerMock: any;
  let route: ActivatedRouteSnapshot;
  let state: RouterStateSnapshot;


  const executeGuard: CanActivateFn = (...guardParameters) => 
    TestBed.runInInjectionContext(() => authGuard(...guardParameters));

  beforeEach(() => {
    loginServiceMock = {
      loggedInUserDetils$: of(null) 
    };

    routerMock = {
      navigate: jasmine.createSpy('navigate')
    };
        
    route = {} as ActivatedRouteSnapshot;
    state = { url: '/protected' } as RouterStateSnapshot;

    TestBed.configureTestingModule({
      providers:[
        { provide: LoginService, useValue: loginServiceMock },
        { provide: Router, useValue: routerMock }
      ]
    });
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });

  it('should allow access if user is logged in', (done) => {
    loginServiceMock.loggedInUserDetils$ = of({
      "id": '1',
      "name": "Alice Johnson",
      "username": "alice@gmail.com",
      "password": "pass1234",
      "role": "user"
  });


    TestBed.runInInjectionContext(() => {
      const result = authGuard(route, state);

      if (isObservable(result)) {
        result.subscribe(res => {
          expect(res).toBeTrue();
          done();
        });
      } else {
        fail('Expected an observable');
      }
    });
  });
    
  it('should deny access and redirect to login if user is not logged in', (done) => {
    loginServiceMock.loggedInUserDetils$ = of(null);
    TestBed.runInInjectionContext(() => {
      const result = authGuard(route, state);

      if (isObservable(result)) {
        result.subscribe(res => {
          expect(res).toBeFalse();
          expect(routerMock.navigate).toHaveBeenCalledWith(['/login']);
          done();
        });
      } else {
        fail('Expected an observable');
      }
    });
  });

});
