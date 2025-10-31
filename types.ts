
export interface FormData {
  firstName: string;
  lastName: string;
  username: string;
  password:  string;
  confirmPassword:  string;
  phoneNumber: string;
  recoveryEmail: string;
  dobDay: string;
  dobMonth: string;
  dobYear: string;
  gender: string;
}

export type FormErrors = {
  [K in keyof FormData]?: string;
};

export interface Option {
    value: string;
    label: string;
}
