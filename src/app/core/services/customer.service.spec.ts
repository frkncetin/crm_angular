import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { CustomerService } from './customer.service';
import { CustomersResponse, CustomerCreate, CustomerCreateResponse } from '../../shared/models/customer.model';

describe('CustomerService', () => {
  let service: CustomerService;
  let httpMock: HttpTestingController;
  const apiUrl = 'http://localhost:8000/api/v1/customers/';

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [CustomerService]
    });
    service = TestBed.inject(CustomerService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getCustomers', () => {
    it('should return customers list', () => {
      const mockResponse: CustomersResponse = {
        success: true,
        message: 'Customers retrieved successfully',
        data: {
          customers: [
            {
              id: 1,
              first_name: 'Ahmet',
              last_name: 'Yılmaz',
              email: 'ahmet@test.com',
              nat_id: '12345678901',
              father_name: 'Mehmet',
              birth_date: '1990-01-15',
              account_manager: {
                id: 1,
                first_name: 'Ali',
                last_name: 'Kaya',
                full_name: 'Ali Kaya'
              }
            }
          ],
          total: 1
        }
      };

      service.getCustomers().subscribe(response => {
        expect(response.success).toBe(true);
        expect(response.data.customers.length).toBe(1);
        expect(response.data.customers[0].first_name).toBe('Ahmet');
        expect(response.data.total).toBe(1);
      });

      const req = httpMock.expectOne(apiUrl);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });

    it('should handle empty customers list', () => {
      const mockResponse: CustomersResponse = {
        success: true,
        message: 'No customers found',
        data: {
          customers: [],
          total: 0
        }
      };

      service.getCustomers().subscribe(response => {
        expect(response.success).toBe(true);
        expect(response.data.customers.length).toBe(0);
        expect(response.data.total).toBe(0);
      });

      const req = httpMock.expectOne(apiUrl);
      expect(req.request.method).toBe('GET');
      req.flush(mockResponse);
    });

    it('should handle HTTP error', () => {
      const errorMessage = 'Server error';

      service.getCustomers().subscribe(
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
      service.getCustomers().subscribe(
        () => fail('should have failed with network error'),
        (error) => {
          expect(error.error.type).toBe('error');
        }
      );

      const req = httpMock.expectOne(apiUrl);
      req.error(new ProgressEvent('error'));
    });
  });

  describe('createCustomer', () => {
    it('should create a new customer successfully', () => {
      const newCustomer: CustomerCreate = {
        first_name: 'Mehmet',
        last_name: 'Demir',
        email: 'mehmet@test.com',
        password: 'test123456',
        nat_id: '12345678902',
        father_name: 'Hasan',
        birth_date: '1988-03-15',
        account_manager_id: 1
      };

      const mockResponse: CustomerCreateResponse = {
        success: true,
        message: 'Customer created successfully',
        data: {
          id: 2,
          first_name: 'Mehmet',
          last_name: 'Demir',
          email: 'mehmet@test.com',
          nat_id: '12345678902',
          father_name: 'Hasan',
          birth_date: '1988-03-15',
          account_manager: {
            id: 1,
            first_name: 'Ali',
            last_name: 'Kaya',
            full_name: 'Ali Kaya'
          }
        }
      };

      service.createCustomer(newCustomer).subscribe(response => {
        expect(response.success).toBe(true);
        expect(response.data.first_name).toBe('Mehmet');
        expect(response.data.email).toBe('mehmet@test.com');
        expect(response.message).toBe('Customer created successfully');
      });

      const req = httpMock.expectOne(apiUrl);
      expect(req.request.method).toBe('POST');
      expect(req.request.body).toEqual(newCustomer);
      req.flush(mockResponse);
    });

    it('should handle duplicate email error', () => {
      const newCustomer: CustomerCreate = {
        first_name: 'Test',
        last_name: 'User',
        email: 'existing@test.com',
        password: 'test123',
        nat_id: '98765432109',
        father_name: 'TestFather',
        birth_date: '1990-01-01',
        account_manager_id: 1
      };

      const errorResponse = {
        detail: 'Bu email adresi zaten kayıtlı'
      };

      service.createCustomer(newCustomer).subscribe(
        () => fail('should have failed with duplicate email error'),
        (error) => {
          expect(error.status).toBe(400);
          expect(error.error.detail).toBe('Bu email adresi zaten kayıtlı');
        }
      );

      const req = httpMock.expectOne(apiUrl);
      expect(req.request.method).toBe('POST');
      req.flush(errorResponse, { status: 400, statusText: 'Bad Request' });
    });

    it('should handle duplicate TC Kimlik No error', () => {
      const newCustomer: CustomerCreate = {
        first_name: 'Test',
        last_name: 'User',
        email: 'test@test.com',
        password: 'test123',
        nat_id: '12345678901',
        father_name: 'TestFather',
        birth_date: '1990-01-01',
        account_manager_id: 1
      };

      const errorResponse = {
        detail: 'Bu TC Kimlik No zaten kayıtlı'
      };

      service.createCustomer(newCustomer).subscribe(
        () => fail('should have failed with duplicate TC error'),
        (error) => {
          expect(error.status).toBe(400);
          expect(error.error.detail).toBe('Bu TC Kimlik No zaten kayıtlı');
        }
      );

      const req = httpMock.expectOne(apiUrl);
      expect(req.request.method).toBe('POST');
      req.flush(errorResponse, { status: 400, statusText: 'Bad Request' });
    });

    it('should handle validation errors', () => {
      const invalidCustomer: CustomerCreate = {
        first_name: 'A', // Too short
        last_name: '',
        email: 'invalid-email',
        password: '123', // Too short
        nat_id: '123', // Too short
        father_name: '',
        birth_date: '',
        account_manager_id: 0
      };

      const errorResponse = {
        detail: 'Validation failed'
      };

      service.createCustomer(invalidCustomer).subscribe(
        () => fail('should have failed with validation error'),
        (error) => {
          expect(error.status).toBe(422);
        }
      );

      const req = httpMock.expectOne(apiUrl);
      req.flush(errorResponse, { status: 422, statusText: 'Unprocessable Entity' });
    });

    it('should handle server error', () => {
      const newCustomer: CustomerCreate = {
        first_name: 'Test',
        last_name: 'User',
        email: 'test@test.com',
        password: 'test123',
        nat_id: '12345678903',
        father_name: 'TestFather',
        birth_date: '1990-01-01',
        account_manager_id: 1
      };

      service.createCustomer(newCustomer).subscribe(
        () => fail('should have failed with 500 error'),
        (error) => {
          expect(error.status).toBe(500);
        }
      );

      const req = httpMock.expectOne(apiUrl);
      req.flush('Server error', { status: 500, statusText: 'Internal Server Error' });
    });
  });
});
