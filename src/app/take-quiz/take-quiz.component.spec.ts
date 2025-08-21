import { ComponentFixture, fakeAsync, TestBed, tick } from '@angular/core/testing';
import { TakeQuizComponent } from './take-quiz.component';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { QuizService } from '../services/quiz.service';
import { LoginService } from '../services/login.service';
import { Answer, Question } from '../model/question';
import { of } from 'rxjs';

describe('TakeQuizComponent', () => {
  let component: TakeQuizComponent;
  let fixture: ComponentFixture<TakeQuizComponent>;
  let mockQuizService: jasmine.SpyObj<QuizService>;
  let mockLoginService: jasmine.SpyObj<LoginService>;

  
  const mockQuestions: Question[] = [
    {
      questionId: 'q1', selectedAnswer: 'A', correctAnswer: '', question: '', options: [],
      category: '',
      subCategory: '',
      level: 'easy'
    },
    {
      questionId: 'q2', selectedAnswer: '', correctAnswer: '', question: '', options: [],
      category: '',
      subCategory: '',
      level: 'easy'
    }
  ];

  const mockAnswers: Answer[] = [
    { questionId: 'q1', answer: 'A' },
    { questionId: 'q2', answer: 'B' }
  ];


  beforeEach(async () => {
    
  mockQuizService = jasmine.createSpyObj('QuizService', ['getQuestionsByCategory', 'getQuestionsAnswerByQuestionIds', 'saveQuiz']);
  mockLoginService = jasmine.createSpyObj('LoginService', ['getCurrentUser']);

    await TestBed.configureTestingModule({
      imports: [TakeQuizComponent],
      providers: [
        { provide: QuizService, useValue: mockQuizService },
        { provide: LoginService, useValue: mockLoginService },
        {
          provide: ActivatedRoute,
          useValue: {
            queryParams: of({ category: 'Programming Language', subcategory: 'CSS', level: 'easy' }),
            paramMap: of(convertToParamMap({ id: '123' })),
            snapshot: {
              paramMap: convertToParamMap({ id: '123' })
            }
          }
        }
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TakeQuizComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with query params and fetch questions', () => {
    mockQuizService.getQuestionsByCategory.and.returnValue(of(mockQuestions));
    component.ngOnInit();
    component.questionList$.subscribe(questions => {
      expect(questions).toEqual(mockQuestions);
    });
    expect(component.category).toBe('Programming Language');
    expect(component.subCategory).toBe('CSS');
    expect(component.level).toBe('easy');
  });

  it('should show unanswered modal on quiz submit', () => {
    (component as any).onQuizSubmit({ questions: mockQuestions });
    expect(component['unansweredCount']).toBe(1);
    expect(component.modalType).toBe('unanswered');
    expect(component.showModel).toBeTrue();
  });

  it('should calculate score correctly and save quiz', () => {
    
    const mockAnswers: Answer[] = [
      { questionId: 'q1', answer: 'A' },
      { questionId: 'q2', answer: 'B' }
    ];
        
    const mockAnswerObservables = mockAnswers.map(answer => of(answer));
    mockQuizService.getQuestionsAnswerByQuestionIds.and.returnValue(mockAnswerObservables);
    mockLoginService.getCurrentUser.and.returnValue({
      id: 'user1', name: 'Jaya',
      username: '',
      password: '',
      role: ''
    });

    (component as any).onCalculateScore({ questions: mockQuestions });
    expect(mockQuizService.saveQuiz).toHaveBeenCalledWith(jasmine.objectContaining({
      score: 10,
      correctAnswer: 1,
      incorrectAnswer: 1,
      userId: 'user1',
      name: 'Jaya'
    }));
    expect(component['showResult']).toBeTrue();
  });

  it('should calculate score on modal confirm if not navigating away', () => {
    component.modalType = 'confirmSubmit';
    spyOn(component, ('onCalculateScore' as any));
    (component as any)['formValues'] = { questions: mockQuestions };
    component['onModalConfirm']();
    expect(component['onCalculateScore']).toHaveBeenCalledWith(component['formValues']);
  });

  it('should allow navigation if formValues exist', () => {
    (component as any).formValues = { questions: mockQuestions };
    expect(component.canDeactivate()).toBeTrue();
  });

  it('should block navigation and show modal if formValues are null', async () => {
    (component as any)['formValues'] = null;
    const result = component.canDeactivate() as Promise<boolean>;
    expect(component.showModel).toBeTrue();
    expect(component.modalType).toBe('navigateAway');
    expect(result).toBeInstanceOf(Promise);
  });

  it('should set modalType to "unanswered" if there are unanswered questions', () => {
    const mockValues = {
      questions: [
        { selectedAnswer: 'A' },
        { selectedAnswer: null },
        { selectedAnswer: '' }
      ]
    };

    const submitFn = (component as any).onQuizSubmit;
    submitFn.call(component, mockValues);
  
    expect(component['unansweredCount']).toBe(2);
    expect(component.modalType).toBe('unanswered');
    expect(component.showModel).toBeTrue();
    expect(component['formValues']).toEqual(mockValues as any);

  });

  it('should set modalType to "confirmSubmit" if all questions are answered', () => {
    const mockValues = {
      questions: [
        { selectedAnswer: 'A' },
        { selectedAnswer: 'B' }
      ]
    };
     const submitFn = (component as any).onQuizSubmit;
    submitFn.call(component, mockValues);
  
    expect(component['unansweredCount']).toBe(0);
    expect(component.modalType).toBe('confirmSubmit');
    expect(component.showModel).toBeTrue();
    expect(component['formValues']).toEqual(mockValues as any);
  });
  
  it('should handle quiz submission via template interaction', () => {
    const mockValues = {
      questions: [
        { selectedAnswer: 'A' },
        { selectedAnswer: null }
      ]
    };
  
    const submitFn = (component as any).onQuizSubmit;
    submitFn.call(component, mockValues);
  
    expect(component['unansweredCount']).toBe(1);
    expect(component['modalType']).toBe('unanswered');
    expect(component['showModel']).toBeTrue();
  });

  it('should call onCalculateScore and hide modal after 2 seconds', fakeAsync(() => {
    const mockValues = { answer1: 'A', answer2: 'B' };
    spyOn((component as any), 'onCalculateScore');

    (component as any).onTimeout(mockValues);
    tick(6000); // Simulate 2 seconds

    expect(component['onCalculateScore']).toHaveBeenCalledWith(mockValues);
    expect(component.showModel).toBeFalse();
  }));


});
