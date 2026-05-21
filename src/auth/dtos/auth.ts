export interface LoginDto {
  username: string;
  password: string;
}

export interface RegisterDto {
  username: string;
  password: string;
  email: string;
}

export interface ChangePasswordDto {
  email: string;
  newPassword: string;
}
