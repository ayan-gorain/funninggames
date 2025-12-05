import { TestBed } from '@angular/core/testing';

import { Memeservice } from './memeservice';

describe('Memeservice', () => {
  let service: Memeservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Memeservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
