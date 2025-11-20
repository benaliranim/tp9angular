import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';
import { meublesguard } from './meuble-guard';

describe('vetementGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) => 
      TestBed.runInInjectionContext(() => meublesguard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
