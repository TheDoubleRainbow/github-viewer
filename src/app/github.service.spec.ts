import { provideHttpClientTesting } from '@angular/common/http/testing';
import { AppModule } from './app.module';
import { TestBed } from '@angular/core/testing';

import { GithubService } from './github.service';

describe('GithubService', () => {
  beforeEach(() => TestBed.configureTestingModule({ imports: [AppModule], providers: [provideHttpClientTesting()] }));

  it('should be created', () => {
    const service: GithubService = TestBed.inject(GithubService);
    expect(service).toBeTruthy();
  });
});
