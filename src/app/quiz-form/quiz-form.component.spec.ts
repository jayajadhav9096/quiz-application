// import { ComponentFixture, TestBed } from '@angular/core/testing';

// import { QuizFormComponent } from './quiz-form.component';
// import { provideHttpClient } from '@angular/common/http';
// import { ActivatedRoute, provideRouter } from '@angular/router';

// describe('QuizFormComponent', () => {
//   let component: QuizFormComponent;
//   let fixture: ComponentFixture<QuizFormComponent>;

//   beforeEach(async () => {
//     await TestBed.configureTestingModule({
//       imports: [QuizFormComponent],
//       providers: [ provideHttpClient(),
//           provideRouter([]),
//           {
//             provide: ActivatedRoute,
//             useValue: {
//               snapshot: { params: {}, queryParams: {} },
//               paramMap: new Map(),
//               queryParamMap: new Map()
//             }
//           }
//         ]
//     })
//     .compileComponents();

//     fixture = TestBed.createComponent(QuizFormComponent);
//     component = fixture.componentInstance;
//     fixture.detectChanges();
//   });

//   it('should create', () => {
//     expect(component).toBeTruthy();
//   });
// });
import { TestBed, tick , fakeAsync } from '@angular/core/testing';
import { QuizFormComponent } from './quiz-form.component';
import { provideRouter } from '@angular/router';
import { ActivatedRoute } from '@angular/router';
import { LoginService } from '../services/login.service';
import { Question } from '../model/question';
import { ReactiveFormsModule } from '@angular/forms';
import { User } from '../model/user';

describe('QuizFormComponent', () => {
  let component: QuizFormComponent;
  let fixture: any;
  let loginServiceSpy: jasmine.SpyObj<LoginService>;

  const user:User[] = [
    {
      id: "1",
      name: "Alice Johnson",
      username: "alice@gmail.com",
      password: "pass1234",
      role: "user"
    },
    {
        id: "2",
        name: "Bob Smith",
        username: "bobsmith@gmail.com",
        password: "bobsmith",
        role: "admin"
    }
  ];
  
  const mockQuestions: Question[] = [
    {
      questionId: '1',
      question: 'What is Angular?',
      options: ['Framework', 'Library', 'Tool', 'IDE'],
      selectedAnswer: '',
      correctAnswer: 'Framework',
      category: 'Web',
      subCategory: 'Angular',
      level: 'easy'
    }
  ];

  beforeEach(() => {
    loginServiceSpy = jasmine.createSpyObj('LoginService', ['getCurrentUser']);
    loginServiceSpy.getCurrentUser.and.returnValue( {
      id: "1", name: "Alice Johnson", username: "alice@gmail.com", password: "pass1234", role: "user"
  });

    TestBed.configureTestingModule({
      imports: [QuizFormComponent, ReactiveFormsModule],
      providers: [
        provideRouter([]),
        { provide: LoginService, useValue: loginServiceSpy },
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: {
                get: () => null 
              }
            }
          }
        }
      ]
    });

    fixture = TestBed.createComponent(QuizFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize form with questions', () => {
    component.questionList = mockQuestions;
    expect(component.getQuestionsFormArray().length).toBe(1);
    expect(component.quizForm.get('category')?.value).toBe('');
  });

  it('should navigate to next question', () => {
    component.questionList = [...mockQuestions, { ...mockQuestions[0], questionId: '2' }];
    component.nextQuestion();
    expect(component.currentQuestionIndex).toBe(1);
  });

  it('should not navigate past last question', () => {
    component.questionList = mockQuestions;
    component.nextQuestion();
    expect(component.currentQuestionIndex).toBe(0);
  });

  it('should navigate to previous question', () => {
    component.questionList = [...mockQuestions, { ...mockQuestions[0], questionId: '2' }];
    component.currentQuestionIndex = 1;
    component.previouseQuestion();
    expect(component.currentQuestionIndex).toBe(0);
  });

  it('should emit onSubmit with form value', () => {
    spyOn(component.onSubmit, 'emit');
    component.submit();
    expect(component.onSubmit.emit).toHaveBeenCalledWith(component.quizForm.getRawValue());
  });

  it('should emit onTimeout after full duration', fakeAsync(() => {
    spyOn(component.onTimeout, 'emit');
  
    component.startTimer('easy'); 
    tick(60000); // simulate 60 seconds

    expect(component.onTimeout.emit).toHaveBeenCalled();
  }));
  

  it('should get current user name from login service', () => {
    component.getCurrentUserName();
    expect(component.currentUserFirstName).toBe('Alice Johnson');
  });
});
