export interface User {
  id: string;
  googleId: string;
  email: string;
  name: string | null;
  picture: string | null;
  balance: number;
}

export interface SpinResponse {
  matrix: string[];
  winAmount: number;
  newBalance: number;
  transactionId?: string;
}
