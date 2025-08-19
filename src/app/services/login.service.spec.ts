import { TestBed } from '@angular/core/testing';
import { LoginService } from './login.service';
import {  HttpTestingController } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { User } from '../model/user';


describe('LoginService', () => {
  let service: LoginService;  
  let httpMock: HttpTestingController;

  const mockUsers: User[] = [
    { id: '1', username: 'john', password: '1234', name: 'John Doe', role:'admin' },
    { id:'2', username: 'jane', password: 'abcd', name: 'Jane Smith', role:'user' }
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers:[   
        provideHttpClient(),
        provideHttpClientTesting(),
        LoginService
      ],
    });
    service = TestBed.inject(LoginService);
    httpMock = TestBed.inject(HttpTestingController);

  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch user list', () => {
    service.getUserList().subscribe(users => {
      expect(users.length).toBe(2);
      expect(users).toEqual(mockUsers);
    });
    const req = httpMock.expectOne('sample-data/login-credentials.json');
    expect(req.request.method).toBe('GET');
    req.flush(mockUsers);
  });

  it('should login successfully with correct credentials', () => {
    service.login('john', '1234').subscribe(user => {
      expect(user).toEqual(mockUsers[0]);
      expect(service.getCurrentUser()).toEqual(mockUsers[0]);
    });

    const req = httpMock.expectOne('sample-data/login-credentials.json');
    req.flush(mockUsers);
  });

  it('should throw error for incorrect credentials', () => {
    service.login('invalid', 'user').subscribe({
      next: () => fail('Expected error'),
      error: err => {
        expect(err.message).toBe('User not found');
        expect(service.getCurrentUser()).toBeNull();
      }
    });

    const req = httpMock.expectOne('sample-data/login-credentials.json');
    req.flush(mockUsers);
  });

  it('should logout the user', () => {
    service.login('john', '1234').subscribe(() => {
      service.logout();
      expect(service.getCurrentUser()).toBeNull();
    });

    const req = httpMock.expectOne('sample-data/login-credentials.json');
    req.flush(mockUsers);
  });

  it('should return current user first name', () => {
    service.login('jane', 'abcd').subscribe(() => {
      expect(service.getCurrentUserFirstName()).toBe('Jane Smith');
    });

    const req = httpMock.expectOne('sample-data/login-credentials.json');
    req.flush(mockUsers);
  });
});
