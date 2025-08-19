import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ViewQuizComponent } from './view-quiz.component';
import { provideHttpClient } from '@angular/common/http';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { CommonModule } from '@angular/common';
import { QuizFormComponent } from '../quiz-form/quiz-form.component';
import { QuizService } from '../services/quiz.service';

describe('ViewQuizComponent', () => {
  let component: ViewQuizComponent;
  let fixture: ComponentFixture<ViewQuizComponent>;

  const mockQuiz = {
    id: 'quiz1',
    category: 'Math',
    subCategory: 'Algebra',
    level: 'Easy',
    score: 20,
    questions: [
      {
        id: 'q1',
        questionText: 'What is 2+2?',
        options: ['2', '4'],
        correctOption: '4',
        category: 'Math',
        subCategory: 'Algebra',
        level: 'Easy'
      },
      {
        id: 'q2',
        questionText: 'What is 3+3?',
        options: ['5', '6'],
        correctOption: '6',
        category: 'Math',
        subCategory: 'Algebra',
        level: 'Easy'
      }
    ]
  };

  beforeEach(async () => {

  const spy = jasmine.createSpyObj('QuizService', ['getQuizById']);
  spy.getQuizById.and.returnValue(mockQuiz);

    await TestBed.configureTestingModule({
       imports: [ViewQuizComponent, CommonModule, QuizFormComponent],
      providers: [
        provideHttpClient(),
        { provide: QuizService, useValue: spy },
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: {
            params: of({ id: 'quiz1' }),
            snapshot: {
              paramMap: convertToParamMap({ id: 'quiz1' }),
              queryParams: {}
            },
            paramMap: convertToParamMap({ id: 'quiz1' }),
            queryParamMap: convertToParamMap({})
          }
        }
      ]

    }).compileComponents();

    fixture = TestBed.createComponent(ViewQuizComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  
  it('should load quiz data and calculate correct/incorrect questions', () => {
    expect((component as any).questionList.length).toBe(2);
    expect((component as any).category).toBe('Math');
    expect((component as any).subCategory).toBe('Algebra');
    expect((component as any).level).toBe('Easy');
    expect((component as any).score).toBe(20);
    expect((component as any).correctQuestion).toBe(2); // score / 10
    expect((component as any).inCorrectQuestion).toBe(0); // total - correct
  });

});
