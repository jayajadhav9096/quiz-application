import { CommonModule, UpperCasePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { LoginService } from '../services/login.service';
import { QuizService } from '../services/quiz.service';
import { User } from '../model/user';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'qc-quiz-list',
  imports: [CommonModule, RouterLink, UpperCasePipe],
  templateUrl: './quiz-list.component.html',
  styleUrl: './quiz-list.component.css'
})
export class QuizListComponent {
  protected currentUser: User | null = null;
  public quizList: any[] = [];
  private loginService = inject(LoginService);
  private quizService = inject(QuizService);
  private activatedRoute = inject(ActivatedRoute);
  private mode: string | undefined = "";
  protected currentPage: number = 1;
  private itemsPerPage: number = 5;
  protected paginatedItems: any[] = [];


  ngOnInit(): void {
    this.mode = this.activatedRoute.snapshot.data['mode'];
    this.getAttemptedTest();
    this.updatePaginatedItems();
  }

  private getAttemptedTest() {
    this.currentUser = this.loginService.getCurrentUser();
    if (this.mode === 'admin-view') {
      this.quizList = this.quizService.getAllQuiz();
    } else {
      this.quizList = this.quizService.getQuizByUserId(this.currentUser?.id);
    }
  }

  deleteQuizResult(quizId: string): void {
    this.quizService.deleteQuizById(quizId);
    this.getAttemptedTest();
  }

  previousePage(){
    if (this.currentPage > 1) {
      this.currentPage--;
      this.updatePaginatedItems();
    }
  }

  nextPage(){  
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.updatePaginatedItems();
    }
  }

  updatePaginatedItems(){
  const start = (this.currentPage - 1) * this.itemsPerPage;
  const end = start + this.itemsPerPage;
  this.paginatedItems = this.quizList.slice(start, end);
  }

  get totalPages(): number{
    return Math.ceil(this.quizList.length / this.itemsPerPage);
  }
}
