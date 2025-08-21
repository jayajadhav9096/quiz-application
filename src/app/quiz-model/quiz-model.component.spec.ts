import { ComponentFixture, TestBed } from '@angular/core/testing';
import { QuizModelComponent } from './quiz-model.component';
import { DashboardComponent } from '../dashboard/dashboard.component';
import { Modal } from 'bootstrap';


describe('QuizModelComponent', () => {
  let component: QuizModelComponent;
  let fixture: ComponentFixture<QuizModelComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QuizModelComponent,DashboardComponent ],
    })
    .compileComponents();

    fixture = TestBed.createComponent(QuizModelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should accept modalType input', () => {
    component.modalType = 'confirmSubmit';
    fixture.detectChanges();
    expect(component.modalType).toBe('confirmSubmit');
  });

  it('should accept unansweredCount input', () => {
    component.unansweredCount = 5;
    fixture.detectChanges();
    expect(component.unansweredCount).toBe(5);
  });

  it('should emit confirm event on onConfirm()', () => {
    spyOn(component.confirm, 'emit');
    component.onConfirm();
    expect(component.confirm.emit).toHaveBeenCalled();
  });

  it('should emit onHide event on onCancel()', () => {
    spyOn(component.onHide, 'emit');
    component.onCancel();
    expect(component.onHide.emit).toHaveBeenCalled();
  });

  it('should call hideModal on close()', () => {
    spyOn(component, 'hideModal');
    component.close();
    expect(component.hideModal).toHaveBeenCalled();
  });

  it('should show modal when show input is true', () => {
    const modalElement = document.createElement('div');
    modalElement.id = 'quizModal';
    document.body.appendChild(modalElement);

    spyOn(component as any, 'showModal');
    component.show = true;
    expect((component as any).showModal).toHaveBeenCalled();

    document.body.removeChild(modalElement);
  });

  it('should hide modal when show input is false', () => {
    const modalElement = document.createElement('div');
    modalElement.id = 'quizModal';
    document.body.appendChild(modalElement);

    spyOn(component, 'hideModal');
    component.show = false;
    expect(component.hideModal).toHaveBeenCalled();

    document.body.removeChild(modalElement);
  });
  
  it('should show modal when element exists', () => {
    const modalElement = document.createElement('div');
    modalElement.id = 'quizModal';
    document.body.appendChild(modalElement);

    const showSpy = jasmine.createSpy('show');

    spyOn(Modal.prototype, 'show').and.callFake(showSpy);

    (component as any).showModal();

    expect(showSpy).toHaveBeenCalled();

    document.body.removeChild(modalElement);
  });

  it('should not throw error when modal element does not exist', () => {
    expect(() => component['showModal']).not.toThrow();
  });

});
