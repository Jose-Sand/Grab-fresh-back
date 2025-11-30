export type WelcomeEmailData = {
  restaurantName: string;
  userName: string;
  userEmail: string;
};

export type ForgotPasswordEmailData = {
  userName: string;
  newPassword: string;
};

export type PasswordChangeEmailData = {
  userName: string;
};
