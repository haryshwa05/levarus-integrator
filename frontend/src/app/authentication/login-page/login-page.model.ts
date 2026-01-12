export interface LoginRequest {
  username?: string;
  password?: string;
}

export interface LoginResponse {
  access_token: string;
  token_type: string;
  user_id?: number;
}

export interface LoginErrorResponse {
  detail: string;
}

// New interfaces for Registration
export interface RegisterRequest {
  username?: string;
  password?: string;
}

// Assuming a successful registration might just return a 200 OK with no specific body
// or a generic success message. If it returns a body, define it here.
// For now, we'll handle success based on HTTP status in the component.

// For registration errors, it might be similar to LoginErrorResponse
export interface RegisterErrorResponse {
  detail: string;
}
