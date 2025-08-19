import { TestBed } from '@angular/core/testing';

import { CategoriesService } from './categories.service';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { Category } from '../model/categories';

describe('CategoriesService', () => {
  let service: CategoriesService;
  let httpMock: HttpTestingController;
  
const mockCategories: Category[] = [
  {
    "category": "Programming Language",
    "subcategories": [
      "HTML",
      "CSS",
      "JAVASCRIPT"
    ]
  },
  {
    "category": "Current Affairs",
    "subcategories": [
      "Politics",
      "Economy",
      "International News"
    ]
  },
  {
    "category": "Sports",
    "subcategories": [
      "Cricket",
      "Olympics"
    ]
  }];

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers:[
        provideHttpClient(),
        provideHttpClientTesting(),
        CategoriesService
      ]
    });
    service = TestBed.inject(CategoriesService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch categories from JSON file',()=>{
     service.getCategories().subscribe(categories=>{
      expect(categories).toBe(mockCategories);
      expect(categories.length).toBe(3);
      expect(categories).toEqual(mockCategories)
     })
     const req = httpMock.expectOne('sample-data/categeries.json');
      expect(req.request.method).toBe('GET');
      req.flush(mockCategories);
  })
  
});
