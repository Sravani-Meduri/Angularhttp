import { TestBed } from '@angular/core/testing';

import { ApihttpInterceptor } from './apihttp.interceptor';

describe('ApihttpInterceptor', () => {
  beforeEach(() => TestBed.configureTestingModule({
    providers: [
      ApihttpInterceptor
      ]
  }));

  it('should be created', () => {
    const interceptor: ApihttpInterceptor = TestBed.inject(ApihttpInterceptor);
    expect(interceptor).toBeTruthy();
  });
});
