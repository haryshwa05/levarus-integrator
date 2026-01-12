import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError, BehaviorSubject, of } from 'rxjs';
import { catchError, tap, switchMap } from 'rxjs/operators';
import { LoginRequest, LoginResponse, LoginErrorResponse, RegisterRequest, RegisterErrorResponse } from './login-page.model';

@Injectable({
  providedIn: 'root'
})
export class LoginPageService {
  // private apiUrl = 'http://192.168.1.144:8000/login';
  private apiUrl = 'http://192.168.1.203:8000/login';
  private registerUrl = 'http://192.168.1.203:8000/register';
  private readonly TOKEN_KEY = 'access_token';
  private readonly USER_ID_KEY = 'user_id';

  // Default credentials for fallback login
  private readonly DEFAULT_USERNAME = 'Levarus';
  private readonly DEFAULT_PASSWORD = 'Levarus';

  private userId$: BehaviorSubject<number | null> = new BehaviorSubject<number | null>(this.getUserId());
  public currentUserId$: Observable<number | null> = this.userId$.asObservable();

  // Add isAuthenticated$ BehaviorSubject
  private isAuthenticated = new BehaviorSubject<boolean>(this.isLoggedIn());
  public isAuthenticated$ = this.isAuthenticated.asObservable();

  constructor(private http: HttpClient) { }

  private setSession(authResult: LoginResponse): void {
    console.log('💾 Setting session in localStorage');
    console.log('Token:', authResult.access_token.substring(0, 20) + '...');
    console.log('User ID:', authResult.user_id);
    localStorage.setItem(this.TOKEN_KEY, authResult.access_token);
    if (authResult.user_id !== undefined) {
      localStorage.setItem(this.USER_ID_KEY, String(authResult.user_id));
      this.userId$.next(authResult.user_id);
    } else {
      localStorage.removeItem(this.USER_ID_KEY);
      this.userId$.next(null);
    }
    console.log('🔐 Authentication state updated to: true');
    this.isAuthenticated.next(true); // Update isAuthenticated$
  }

  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_ID_KEY);
    this.userId$.next(null);
    this.isAuthenticated.next(false); // Update isAuthenticated$
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem(this.TOKEN_KEY);
  }

  getUserId(): number | null {
    const userId = localStorage.getItem(this.USER_ID_KEY);
    return userId ? parseInt(userId, 10) : null;
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  login(credentials: LoginRequest): Observable<LoginResponse | LoginErrorResponse> {
    console.log('🌐 Attempting API login to:', this.apiUrl);
    console.log('📤 Login request payload:', { username: credentials.username, password: '***hidden***' });

    return this.http.post<LoginResponse | LoginErrorResponse>(this.apiUrl, credentials)
      .pipe(
        tap(response => {
          console.log('✅ API login successful:', response);
          if ('access_token' in response) {
            console.log('🔑 Setting session with API response');
            this.setSession(response as LoginResponse);
          }
        }),
        catchError((error: HttpErrorResponse) => {
          console.error('❌ API login failed with error:', error);
          console.log('🔍 Checking for fallback credentials...');
          console.log('Expected username:', this.DEFAULT_USERNAME);
          console.log('Provided username:', credentials.username);
          console.log('Expected password:', this.DEFAULT_PASSWORD);
          console.log('Provided password match:', credentials.password === this.DEFAULT_PASSWORD ? 'YES' : 'NO');

          // Check if credentials match default fallback credentials
          if (credentials.username === this.DEFAULT_USERNAME && credentials.password === this.DEFAULT_PASSWORD) {
            console.log('🎯 Fallback credentials match! Using custom login fallback');
            console.log('API login failed, falling back to default credentials');

            // Create a mock successful response for default credentials
            const mockResponse: LoginResponse = {
              access_token: 'fallback-token-' + Date.now(),
              user_id: 999, // Default user ID for fallback
              token_type: 'bearer'
            };

            console.log('🔧 Created mock response:', mockResponse);
            console.log('🔑 Setting session with fallback response');

            // Set session with mock response
            this.setSession(mockResponse);

            console.log('📤 Returning mock response to component');
            // Return the mock response
            return of(mockResponse);
          }

          // If credentials don't match default, return the original error
          console.log('❌ Fallback credentials do not match, returning API error');
          return throwError(() => error);
        })
      );
  }

  register(userData: RegisterRequest): Observable<any> {
    return this.http.post<any | RegisterErrorResponse>(this.registerUrl, userData)
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error('Register API error:', error);
          return throwError(() => error);
        })
      );
  }
}
