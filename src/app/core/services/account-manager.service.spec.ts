import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { AccountManagerService } from './account-manager.service';
import { AccountManagersResponse } from '../../shared/models/account-manager.model';

describe('AccountManagerService', () => {
  let service: AccountManagerService;
  let httpMock: HttpTestingController;
  const apiUrl = 'http://localhost:8000/api/v1/account-managers/';

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [AccountManagerService]
    });
    service = TestBed.inject(AccountManagerService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getAccountManagers', () => {
    it('should return account managers list', () => {
      const mockResponse: AccountManagersResponse = {
        success: true,
        message: 'Account managers retrieved successfully',
        data: {
          account_managers: [
            {
              id: 1,
              first_name: 'Ali',
              last_name: 'Kaya',
              full_name: 'Ali Kaya'
            },
            {
              id: 2,
              first_name: 'Ayşe',
              last_name: 'Demir',
              full_name: 'Ayşe Demir'
            }
          ],
          total: 2
        }
      };

      service.getAccountManagers().subscribe(response => {
        expect(response.success).toBe(true);
        expect(response.data.account_managers.length).toBe(2);
        expect(response.data.account_managers[0].full_name).toBe('Ali Kaya');
        expect(response.data.account_managers[1].full_name).toBe('Ayşe Demir');
        expect(response.data.total).toBe(2);
      });

      const req = httpMock.expectOne(apiUrl);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });

    it('should handle empty account managers list', () => {
      const mockResponse: AccountManagersResponse = {
        success: true,
        message: 'No account managers found',
        data: {
          account_managers: [],
          total: 0
        }
      };

      service.getAccountManagers().subscribe(response => {
        expect(response.success).toBe(true);
        expect(response.data.account_managers.length).toBe(0);
        expect(response.data.total).toBe(0);
      });

      const req = httpMock.expectOne(apiUrl);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });

    it('should handle HTTP error', () => {
      const errorMessage = 'Server error';

      service.getAccountManagers().subscribe(
        () => fail('should have failed with 500 error'),
        (error) => {
          expect(error.status).toBe(500);
          expect(error.statusText).toBe('Internal Server Error');
        }
      );

      const req = httpMock.expectOne(apiUrl);
      req.flush(errorMessage, { status: 500, statusText: 'Internal Server Error' });
    });

    it('should handle network error', () => {
      service.getAccountManagers().subscribe(
        () => fail('should have failed with network error'),
        (error) => {
          expect(error.error.type).toBe('error');
        }
      );

      const req = httpMock.expectOne(apiUrl);
      req.error(new ProgressEvent('error'));
    });

    it('should handle unauthorized error', () => {
      service.getAccountManagers().subscribe(
        () => fail('should have failed with 401 error'),
        (error) => {
          expect(error.status).toBe(401);
        }
      );

      const req = httpMock.expectOne(apiUrl);
      req.flush('Unauthorized', { status: 401, statusText: 'Unauthorized' });
    });
  });
});
