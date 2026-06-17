export const stateRoutes = {
  OTP_ENTRY: "otp",
  KYC_ENTRY: "user-auth",
  PASSWORD_ENTRY: "set-pass",
  PASSWORD_SETUP: "enter-pass",
  NATIONAL_CODE_ENTRY: "login",
};

export function routeForState(state) {
  return stateRoutes[state] || null;
}
