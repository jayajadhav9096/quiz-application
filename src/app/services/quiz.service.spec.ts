import { TestBed } from '@angular/core/testing';

import { QuizService } from './quiz.service';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Answer, Question } from '../model/question';
import { provideHttpClient } from '@angular/common/http';

describe('QuizService', () => {
  let service: QuizService;
  let httpMock: HttpTestingController;

  const mockQuestions: Question[] = [
    {
      questionId: "1",
      question: "Which tag is used to create a hyperlink in HTML?",
      category: "Programming Language",
      subCategory: "HTML",
      level: "easy",
      options: ["<a>", "<link>", "<href>", "<hyper>"],
      selectedAnswer: '<a>',
      correctAnswer: '<a>'
    },
    {
      questionId: "2",
      question: "Which tag is used to insert an image in HTML?",
      category: "Programming Language",
      subCategory: "HTML",
      level: "easy",
      options: ["<img>", "<image>", "<src>", "<pic>"],
      selectedAnswer: '<src>',
      correctAnswer: '<img>'
    }
  ];

  const mockAnswers: Answer[] = [
    { questionId: '1', answer: '<a>' },
    { questionId: '2', answer: '<img>' }
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        QuizService
      ]
    });
    service = TestBed.inject(QuizService);
    httpMock = TestBed.inject(HttpTestingController)
  });

  afterEach(() => {
    httpMock.verify();
    localStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch all questions', () => {
    service.getAllQuestions().subscribe(questions => {
      expect(questions).toEqual(mockQuestions);
    });
    const req = httpMock.expectOne("sample-data/quiz-question.json");
    expect(req.request.method).toBe('GET');
    req.flush(mockQuestions);
  })

  it('should filter questions by category, subCategory, and level', () => {
    service.getQuestionsByCategory('Programming Language', 'HTML', 'easy').subscribe(filtered => {
      expect(filtered.length).toBe(2);
      expect(filtered[0].questionId).toBe("1");
    });

    const req = httpMock.expectOne('sample-data/quiz-question.json');
    req.flush(mockQuestions); // Ensure mockQuestions match the filter
  });


  it('should fetch answer by question ID', () => {
    service.getAnswerByQuestionId('1').subscribe(answer => {
      expect(answer.answer).toBe('<a>');
    });

    const req = httpMock.expectOne('sample-data/quiz-answer.json');
    req.flush(mockAnswers);
  });


  it('should save and retrieve quiz results from localStorage', () => {
    const quizResult = { userId: 'u1', score: 5 };
    service.saveQuiz(quizResult);

    const allQuizzes = service.getAllQuiz();
    expect(allQuizzes.length).toBe(1);
    expect(allQuizzes[0].userId).toBe('u1');
  });

  it('should delete quiz by ID', () => {
    const quizResult = { id: '17555210912294688500000', userId: 'u1', score: 5 };
    service.saveQuiz(quizResult);
    service.deleteQuizById('17555210912294688500000');

    const allQuizzes = service.getAllQuiz();
    expect(allQuizzes.length).toBe(1);
  });


  it('should get quiz by user ID', () => {
    const quizResult = { userId: 'u1', score: 5 };
    service.saveQuiz(quizResult);

    const savedQuiz = service.getAllQuiz()[0];
    const userQuizzes = service.getQuizByUserId('u1');

    expect(userQuizzes.length).toBe(1);
    expect(userQuizzes[0].id).toBe(savedQuiz.id);
  });


  it('should get quiz by quiz ID', () => {
    const quizResult = { userId: '1', score: 10 };
    service.saveQuiz(quizResult);
  
    const savedQuiz = service.getAllQuiz()[0]; // get the actual saved quiz
    const quiz = service.getQuizById(savedQuiz.id); // use the real ID
  
    expect(quiz?.score).toBe(10);
  });
  

  it('should return default answer if question ID not found', () => {
    service.getAnswerByQuestionId('q999').subscribe(answer => {
      expect(answer.answer).toBe('');
      expect(answer.questionId).toBe('q999');
    });

    const req = httpMock.expectOne('sample-data/quiz-answer.json');
    req.flush(mockAnswers);
  });
 
  it('should generate a unique ID when saving quizzes', () => {
    service.saveQuiz({ userId: 'u1', score: 5 });
    service.saveQuiz({ userId: 'u2', score: 8 });
  
    const allQuizzes = service.getAllQuiz();
    expect(allQuizzes.length).toBe(2);
    expect(allQuizzes[0].id).not.toEqual(allQuizzes[1].id);
  });
  

});
