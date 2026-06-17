const BASE_URL = "http://10.1.50.98:7080/uciam/public/v1";

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json", ...options.headers },
    ...options,
  });

  const data = await res.json();

  if (!res.ok) {
    const message = data?.message || data?.error || `HTTP error: ${res.status}`;
    const error = new Error(message);
    error.status = res.status;
    error.data = data;
    throw error;
  }

  return data;
}

export async function getCaptcha() {
  return request("/captcha", {
    method: "POST",
  });
}

export async function identify(nationalCode, codeCaptcha, captchaId) {
  return request("/auth/identify", {
    method: "POST",
    body: JSON.stringify({ nationalCode, captcha: codeCaptcha, captchaId }),
  });
}

export async function sendOtp(flowId, mobile, otpReasonEnm = "LOGIN") {
  return request("/otp/send", {
    method: "POST",
    body: JSON.stringify({ flowId, mobile, otpReasonEnm }),
  });
}

export async function verifyOtp(flowId, code) {
  return request("/otp/verify", {
    method: "POST",
    body: JSON.stringify({ flowId, code }),
  });
}

export async function verifyKyc(flowId, mobile, birthDate) {
  return request("/kyc/verify", {
    method: "POST",
    body: JSON.stringify({ flowId, mobile, birthDate }),
  });
}

export async function confirmKyc(flowId) {
  return request("/kyc/confirm", {
    method: "POST",
    body: JSON.stringify({ flowId }),
  });
}

export async function initPassword(flowId, password, rePassword) {
  return request("/password/init", {
    method: "POST",
    body: JSON.stringify({ flowId, password, rePassword }),
  });
}

export async function changeMobile(flowId, mobileNo) {
  return request("/mobile/change", {
    method: "POST",
    body: JSON.stringify({ flowId, mobileNo }),
  });
}

export async function login(flowId, userName, password) {
  return request("/auth/login", {
    method: "POST",
    body: JSON.stringify({ flowId, userName, password }),
  });
}

export async function confirmConsent(flowId) {
  return request("/consent", {
    method: "POST",
    body: JSON.stringify({ flowId }),
  });
}

export async function selfRegister(
  flowId,
  userPersonalProfile,
  userOrganizationalProfile,
  addresses,
) {
  return request("/registration/self", {
    method: "POST",
    body: JSON.stringify({
      flowId,
      userPersonalProfile,
      userOrganizationalProfile,
      addresses,
    }),
  });
}

export async function getAddress(addressId) {
  return request(`/address/${addressId}`, {
    method: "GET",
  });
}
