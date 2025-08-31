import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { QuizListComponent } from './quiz-list.component';
import { LoginService } from '../services/login.service';
import { QuizService } from '../services/quiz.service';
import { User } from '../model/user';

describe('QuizListComponent', () => {
  let loginServiceSpy: jasmine.SpyObj<LoginService>;
  let quizServiceSpy: jasmine.SpyObj<QuizService>;

  const mockUser: User = {
    id: 'u1', username: 'john', password: '1234', name: 'John Doe',
    role: 'user'
  };
  const mockQuizzes = [
    { id: 'q1', userId: 'u1', score: 5 },
    { id: 'q2', userId: 'u2', score: 3 }
  ];

  beforeEach(() => {
    loginServiceSpy = jasmine.createSpyObj('LoginService', ['getCurrentUser']);
    quizServiceSpy = jasmine.createSpyObj('QuizService', [
      'getAllQuiz',
      'getQuizByUserId',
      'deleteQuizById'
    ]);

    TestBed.configureTestingModule({
      imports: [QuizListComponent],
      providers: [
        provideRouter([]),
        { provide: LoginService, useValue: loginServiceSpy },
        { provide: QuizService, useValue: quizServiceSpy },
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              data: { mode: 'user-view' }
            }
          }
        }
      ]
    });
  });

  it('should create the component', () => {
    const fixture = TestBed.createComponent(QuizListComponent);
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });

  it('should load user quizzes in user-view mode', () => {
    loginServiceSpy.getCurrentUser.and.returnValue(mockUser);
    quizServiceSpy.getQuizByUserId.and.returnValue([mockQuizzes[0]]);

    const fixture = TestBed.createComponent(QuizListComponent);
    fixture.detectChanges();

    const component = fixture.componentInstance;
    expect(component.quizList.length).toBe(1);
    expect(component.quizList[0].userId).toBe('u1');
  });

  it('should load all quizzes in admin-view mode', () => {
    TestBed.overrideProvider(ActivatedRoute, {
      useValue: {
        snapshot: {
          data: { mode: 'admin-view' }
        }
      }
    });

    quizServiceSpy.getAllQuiz.and.returnValue(mockQuizzes);
    loginServiceSpy.getCurrentUser.and.returnValue(mockUser);

    const fixture = TestBed.createComponent(QuizListComponent);
    fixture.detectChanges();

    const component = fixture.componentInstance;
    expect(component.quizList.length).toBe(2);
  });

  it('should delete quiz and refresh list', () => {
    loginServiceSpy.getCurrentUser.and.returnValue(mockUser);
    quizServiceSpy.getQuizByUserId.and.returnValue([mockQuizzes[0]]);
    quizServiceSpy.deleteQuizById.and.callFake(() => {
      quizServiceSpy.getQuizByUserId.and.returnValue([]);
    });

    const fixture = TestBed.createComponent(QuizListComponent);
    const component = fixture.componentInstance;

    fixture.detectChanges();
    expect(component.quizList.length).toBe(1);

    component.deleteQuizResult('q1');
    expect(quizServiceSpy.deleteQuizById).toHaveBeenCalledWith('q1');
    expect(component.quizList.length).toBe(0);
  });

  // fit('should calculate total page correctly',()=>{
  //   const fixture = TestBed.createComponent(QuizListComponent);
  //   const component = fixture.componentInstance;
  //   fixture.detectChanges();
  //   expect((component as any).totalPages()).toBe(2);
  // })
  
  // fit('should update paginated items correctly for page 1', () => {
  //   const fixture = TestBed.createComponent(QuizListComponent);
  //   const component = fixture.componentInstance;
  //   fixture.detectChanges();
  //   expect((component as any).updatePaginatedItems()).toBe(2);
  // });

});
