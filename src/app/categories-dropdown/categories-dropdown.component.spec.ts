import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { CategoriesDropdownComponent } from './categories-dropdown.component';
import { CategoriesService } from '../services/categories.service';
import { Router } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { of } from 'rxjs';
import { Category } from '../model/categories';
import { provideHttpClient } from '@angular/common/http';

describe('CategoriesDropdownComponent', () => {
  let component: CategoriesDropdownComponent;
  let fixture: ComponentFixture<CategoriesDropdownComponent>;
  let mockCategoryService: jasmine.SpyObj<CategoriesService>;
  let mockRouter: jasmine.SpyObj<Router>;

  const mockCategories: Category[] = [
    {
      category: "Programming Language",
      subcategories: [
        "HTML",
        "CSS",
        "JAVASCRIPT"
      ]
    },
    {
      category: "Current Affairs",
      subcategories: [
        "Politics",
        "Economy",
      ]
    },
    {
      category: "Sports",
      subcategories: [
        "Cricket",
        "Olympics"
      ]
    }
  ];


  beforeEach(async () => {
    mockCategoryService = jasmine.createSpyObj('CategoriesService', ['getCategories']);
    mockRouter = jasmine.createSpyObj('Router', ['navigate']);

    await TestBed.configureTestingModule({
      imports: [CategoriesDropdownComponent, ReactiveFormsModule],
      providers: [
        provideHttpClient(),
        { provide: Router, useValue: mockRouter },
        { provide: CategoriesService, useValue: mockCategoryService }
      ]
    })
      .compileComponents();
    mockCategoryService.getCategories.and.returnValue(of(mockCategories));
    fixture = TestBed.createComponent(CategoriesDropdownComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });
  //correct
  it('should create', () => {
    expect(component).toBeTruthy();
  });

  //correct
  it('should initialize the form with required controls', () => {
    expect(component.categoriesForm.contains('category')).toBeTrue();
    expect(component.categoriesForm.contains('subcategory')).toBeTrue();
    expect(component.categoriesForm.contains('level')).toBeTrue();
  });


  it('should load categories on loadCategories()', () => {
    const mockCategories: Category[] = [
      {
        category: "Programming Language",
        subcategories: ["HTML", "CSS", "JAVASCRIPT"]
      },
      {
        category: "Current Affairs",
        subcategories: ["Politics", "Economy"]
      },
      {
        category: "Sports",
        subcategories: ["Cricket", "Olympics"]
      }
    ];

    mockCategoryService.getCategories.and.returnValue(of(mockCategories));

    component.loadCategories();
    fixture.detectChanges();

    expect(mockCategoryService.getCategories).toHaveBeenCalled();
    expect(component.categoryList).toEqual(mockCategories);
  });

  it('should load categories from the service', () => {
    mockCategoryService.getCategories.and.returnValue(of(mockCategories));
    component['loadCategories']();
    expect(component.categoryList).toEqual(mockCategories);
  });

  // correct
  it('should navigate to /take-quiz with query params on startQuizz', () => {
    mockCategoryService.getCategories.and.returnValue(of(mockCategories));
    fixture.detectChanges(); // ensure form is ready

    component.categoriesForm.setValue({
      category: 'Programming Language',
      subcategory: 'HTML',
      level: 'easy'
    });

    component.startQuizz();

    expect(mockRouter.navigate).toHaveBeenCalledWith(['/take-quiz'], {
      queryParams: {
        category: 'Programming Language',
        subcategory: 'HTML',
        level: 'easy'
      }
    });
  });

  it('should update subCategoryList when category changes', fakeAsync(() => {
    mockCategoryService.getCategories.and.returnValue(of(mockCategories));
    fixture.detectChanges(); // triggers ngOnInit and constructor logic

    component.categoriesForm.get('category')?.setValue('Programming Language');
    tick();

    expect(component.subCategoryList).toEqual(['HTML', 'CSS', 'JAVASCRIPT']);
  }));

});
