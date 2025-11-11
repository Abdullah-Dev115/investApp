import { TFunction } from 'i18next';

export interface AuthTabProps {
  t: TFunction;
  username: string;
  password: string;
  setUsername: (text: string) => void;
  setPassword: (text: string) => void;
  handleLogin: () => void;
  isLoading: boolean;
}

export interface RegisterFormData {
  email: string;
  username: string;
  password: string;
  firstName: string;
  lastName: string;
}
