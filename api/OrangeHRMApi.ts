import { APIRequestContext, APIResponse, expect } from '@playwright/test';

const BASE_URL = 'https://opensource-demo.orangehrmlive.com/web/index.php/api/v2';

export class OrangeHRMApi {
  private request: APIRequestContext;
  private cookies: string = '';

  constructor(request: APIRequestContext) {
    this.request = request;
  }

  // ─── Authentication ───────────────────────────────────────────────────────

  async login(username = 'Admin', password = 'admin123'): Promise<void> {
    // Step 1: Get CSRF token via login page
    const loginPage = await this.request.get(
      'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
    );
    const setCookieHeader = loginPage.headers()['set-cookie'] || '';
    const sessionCookie = setCookieHeader.split(';')[0];

    // Step 2: Post credentials
    const loginResp = await this.request.post(
      'https://opensource-demo.orangehrmlive.com/web/index.php/auth/validate',
      {
        form: { username, password, _token: '' },
        headers: { Cookie: sessionCookie },
      }
    );

    // Capture cookies from response
    const responseCookies = loginResp.headers()['set-cookie'] || sessionCookie;
    this.cookies = responseCookies.split(';')[0];
  }

  private defaultHeaders() {
    return {
      'Content-Type': 'application/json',
      Cookie: this.cookies,
    };
  }

  // ─── Employees ───────────────────────────────────────────────────────────

  async getEmployees(params: Record<string, string> = {}): Promise<APIResponse> {
    const allParams = { limit: '50', offset: '0', ...params };
    const query = Object.entries(allParams).map(([k, v]) => `${k}=${v}`).join('&');
    return this.request.get(`${BASE_URL}/pim/employees?${query}`, {
      headers: this.defaultHeaders(),
    });
  }

  async getEmployeeById(empNumber: number): Promise<APIResponse> {
    return this.request.get(`${BASE_URL}/pim/employees/${empNumber}`, {
      headers: this.defaultHeaders(),
    });
  }

  async createEmployee(firstName: string, lastName: string, employeeId: string): Promise<APIResponse> {
    return this.request.post(`${BASE_URL}/pim/employees`, {
      headers: this.defaultHeaders(),
      data: { firstName, lastName, middleName: '', employeeId },
    });
  }

  // ─── Leave ────────────────────────────────────────────────────────────────

  async getLeaveTypes(): Promise<APIResponse> {
    return this.request.get(`${BASE_URL}/leave/leave-types?limit=50&offset=0`, {
      headers: this.defaultHeaders(),
    });
  }

  async getLeaveRequests(): Promise<APIResponse> {
    return this.request.get(`${BASE_URL}/leave/leave-requests?limit=50&offset=0`, {
      headers: this.defaultHeaders(),
    });
  }

  // ─── Admin / Users ────────────────────────────────────────────────────────

  async getSystemUsers(): Promise<APIResponse> {
    return this.request.get(`${BASE_URL}/admin/users?limit=50&offset=0`, {
      headers: this.defaultHeaders(),
    });
  }

  async createSystemUser(data: {
    userRoleId: number;
    empNumber: number;
    status: boolean;
    username: string;
    password: string;
  }): Promise<APIResponse> {
    return this.request.post(`${BASE_URL}/admin/users`, {
      headers: this.defaultHeaders(),
      data,
    });
  }

  async deleteSystemUser(userId: number): Promise<APIResponse> {
    return this.request.delete(`${BASE_URL}/admin/users/${userId}`, {
      headers: this.defaultHeaders(),
    });
  }

  // ─── Job Titles ───────────────────────────────────────────────────────────

  async getJobTitles(): Promise<APIResponse> {
    return this.request.get(`${BASE_URL}/admin/job-titles?limit=50&offset=0`, {
      headers: this.defaultHeaders(),
    });
  }

  async createJobTitle(title: string, description: string): Promise<APIResponse> {
    return this.request.post(`${BASE_URL}/admin/job-titles`, {
      headers: this.defaultHeaders(),
      data: { title, description, note: '' },
    });
  }

  // ─── Response Helpers ─────────────────────────────────────────────────────

  async assertStatus(response: APIResponse, expectedStatus: number) {
    expect(response.status()).toBe(expectedStatus);
  }

  async parseJson(response: APIResponse): Promise<any> {
    return response.json();
  }
}
