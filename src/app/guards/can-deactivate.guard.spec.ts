import { TestBed } from '@angular/core/testing';
import { CanDeactivateGuard } from './can-deactivate.guard';
import { CanComponentDeactivate } from './can-deactivate.interface';

describe('CanDeactivateGuard', () => {
  let guard: CanDeactivateGuard;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    guard = TestBed.inject(CanDeactivateGuard);
  });

  it('should be created', () => {
    expect(guard).toBeTruthy();
  });

  it('should call canDeactivate on the component', () => {
    const mockComponent: CanComponentDeactivate = {
      canDeactivate: jasmine.createSpy('canDeactivate').and.returnValue(true)
    };

    const result = guard.canDeactivate(mockComponent);
    expect(mockComponent.canDeactivate).toHaveBeenCalled();
    expect(result).toBeTrue();
  });
});
