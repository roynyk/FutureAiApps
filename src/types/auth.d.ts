export type User = {
  email: string;
  password: string;
  full_name?: string;
  phone?: string;
};

export type UpdateUser = {
  full_name?: string;
  phone?: string;
  password?: string;
};
