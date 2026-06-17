function createDefaultState() {
  return {
    captcha: {
      reference: "",
      image: "",
      expDateTime: "",
    },
    identifyRes: {
      nationalCode: "",
      flowId: "",
      mobileNo: "",
      flowType: "",
      state: "",
    },
    userData: {
      mobileNo: "",
      birthDate: "",
    },
    otpRes: {
      flowId: "",
      reason: "",
      type: "",
      expireAt: "",
      state: "",
    },
    verifyOtpRes: {
      valid: false,
      message: "",
      code: null,
      flowId: "",
      state: "",
    },
    verifyKycRes: {
      flowId: "",
      verified: false,
      mobileNo: "",
      firstName: "",
      lastName: "",
      nationalCode: "",
      fatherName: "",
      gender: "",
      birthPlace: "",
      birthDate: "",
      certificateIssuePlace: "",
      flowType: "",
      state: "",
    },
    confirmKycRes: {
      flowId: "",
      success: false,
      flowType: "",
      state: "",
    },
    initPasswordRes: {
      state: "",
    },
    loginRes: {
      flowId: "",
      state: "",
    },
    confirmConsentRes: {
      flowId: "",
      state: "",
    },
  };
}

const state = createDefaultState();

export function clearAppState() {
  Object.assign(state, createDefaultState());
}

export function setCaptcha(captcha) {
  state.captcha = {
    reference: captcha?.reference || "",
    image: captcha?.image || "",
    expDateTime: captcha?.expDateTime || "",
  };
}

export function clearCaptcha() {
  state.captcha = {
    reference: "",
    image: "",
    expDateTime: "",
  };
}

export function setIdentifyRes(res) {
  state.identifyRes = {
    ...state.identifyRes,
    ...res,
  };
}

export function setUserData(userData) {
  state.userData = {
    ...state.userData,
    ...userData,
  };
}

export function setOtpRes(res) {
  state.otpRes = {
    ...state.otpRes,
    ...res,
  };
}

export function setVerifyOtpRes(res) {
  state.verifyOtpRes = {
    ...state.verifyOtpRes,
    ...res,
  };
}

export function setVerifyKycRes(res) {
  state.verifyKycRes = {
    ...state.verifyKycRes,
    ...res,
  };
}

export function setConfirmKycRes(res) {
  state.confirmKycRes = {
    ...state.confirmKycRes,
    ...res,
  };
}

export function setInitPasswordRes(res) {
  state.initPasswordRes = {
    ...state.initPasswordRes,
    ...res,
  };
}

export function setLoginRes(res) {
  state.loginRes = {
    ...state.loginRes,
    ...res,
  };
}

export function setConfirmConsentRes(res) {
  state.confirmConsentRes = {
    ...state.confirmConsentRes,
    ...res,
  };
}

export function getAppState() {
  return state;
}
