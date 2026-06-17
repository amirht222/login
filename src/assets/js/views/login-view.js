import {
  inputClass,
  labelClass,
  primaryButtonClass,
} from "../shared/classes.js";
import {
  clearCaptcha,
  getAppState,
  setIdentifyRes,
  setCaptcha,
} from "../shared/app-state.js";
import { getCaptcha, identify } from "../services/services.js";
import { isNationalCode, isRequired } from "../shared/validation.js";
import {
  clearFieldError,
  setButtonLoading,
  showFieldError,
} from "../shared/utils.js";
import { refreshIcon, shieldIcon, userIcon } from "../shared/icons.js";
import { footerTemplate } from "../shared/layout.js";

const identifyFlowRoutes = {
  NATIONAL_CODE_MISSING_INTEGRATED: "user-auth",
  RETURNING_USER_KYC_VALID: "otp",
  RETURNING_USER_KYC_INVALID: "user-auth",
  NATIONAL_CODE_EXISTS_FIRST_LOGIN_KYC_VALID: "otp",
  NATIONAL_CODE_EXISTS_FIRST_LOGIN_KYC_INVALID: "user-auth",
  // TODO: implement self registration flow
  NATIONAL_CODE_MISSING_NON_INTEGRATED: null,
};

function routeForIdentifyFlow(flowType) {
  return identifyFlowRoutes[flowType] || null;
}

export const loginView = {
  title: "ورود",
  template: `
       <img
          src="./assets/img/BM_Logo.png"
          alt="mellat bank logo"
          class="block mx-auto w-30 object-contain"
        />
        <h1 class="mt-8 text-center text-[20px] font-bold text-[#636363]">
          ورود یکپارچه با ملت من
        </h1>
        <p class="mt-4 text-center text-sm font-semibold text-[#636363]">
          یک بار احراز هویت، دسترسی به همه سامانه‌های بانک ملت
        </p>

        <form
          data-view-form
          class="mx-auto mt-16 flex flex-1 flex-col w-74"
        >
          <div class="relative h-12">
            <input
              id="username"
              name="username"
              placeholder=""
              type="text"
              inputmode="numeric"
              class="${inputClass}"
              autocomplete="off"
            />
            ${userIcon()}
            <label
              for="username"
              class="${labelClass}"
              >کد / شناسه ملی</label
            >
            <p
              data-username-error
              class="hidden p-2 text-xs font-medium text-[#ED1C24]">
            </p>
          </div>
          <div
            class="flex items-center w-full gap-2.5 mt-12 border border-[#D8D9DA] rounded-[10px] px-3.5"
          >
            <div
              class="flex items-center justify-center [background:linear-gradient(90deg,rgba(244,244,244,0.2)_0%,rgba(162,162,162,0.35)_51.56%,rgba(244,244,244,0.2)_100%)] w-full flex-1 h-12"
            >
              <img
                data-captcha-image
                src=""
                alt="captcha"
                class="hidden h-12 rounded-[10px]"
              />
              <div
                data-captcha-skeleton
                class="h-12 w-full animate-pulse rounded-[10px] bg-[#E9E9E9]"
              ></div>
            </div>

            <button type="button" data-refresh-captcha class="cursor-pointer" aria-label="refresh captcha">
              ${refreshIcon()}
            </button>
          </div>
          <div class="relative h-12 w-full mt-6">
            <input
              id="captcha"
              placeholder=""
              name="captcha"
              autocomplete="off"
              class="${inputClass}"
            />
            ${shieldIcon()}
            <label
              for="captcha"
              class="${labelClass}"
            >
              عبارت امنیتی
            </label>
            <p
              data-captcha-error
              class="hidden p-2 text-xs font-medium text-[#ED1C24]">
            </p>
          </div>

          <button
            id="submitButton"
            type="submit"
            class="mt-12 h-12 w-full ${primaryButtonClass}"
          >
            تایید
          </button>
          <p data-form-error class="mt-3 hidden text-xs text-[#ED1C24]"></p>
        </form>
        ${footerTemplate}
    `,
  init({ root, navigate }) {
    const form = root.querySelector("[data-view-form]");
    const submitButton = root.querySelector("#submitButton");
    const usernameInput = root.querySelector("#username");
    const captchaInput = root.querySelector("#captcha");
    const usernameError = root.querySelector("[data-username-error]");
    const captchaError = root.querySelector("[data-captcha-error]");
    const captchaImage = root.querySelector("[data-captcha-image]");
    const captchaSkeleton = root.querySelector("[data-captcha-skeleton]");
    const formError = root.querySelector("[data-form-error]");
    const refreshCaptchaButton = root.querySelector("[data-refresh-captcha]");
    const submitButtonText = submitButton.innerHTML;
    let isLoadingCaptcha = false;
    let isSubmitting = false;

    function validateNationalCode() {
      const value = usernameInput.value.trim();

      if (!isRequired(value)) {
        showFieldError(usernameInput, usernameError, "این فیلد الزامی است.");

        return false;
      }

      if (!isNationalCode(value)) {
        showFieldError(
          usernameInput,
          usernameError,
          "فرمت کد ملی به درستی وارد نشده است.",
        );

        return false;
      }

      clearFieldError(usernameInput, usernameError);

      return true;
    }

    function validateCaptcha() {
      const value = captchaInput.value.trim();

      if (!isRequired(value)) {
        showFieldError(captchaInput, captchaError, "این فیلد الزامی است.");

        return false;
      }

      clearFieldError(captchaInput, captchaError);

      return true;
    }

    async function loadCaptcha() {
      isLoadingCaptcha = true;
      clearError();
      clearCaptcha();
      captchaImage.classList.add("hidden");
      captchaSkeleton.classList.remove("hidden");
      updateSubmitState();

      try {
        const data = await getCaptcha();
        setCaptcha(data);

        captchaImage.src = `data:image/png;base64,${data.image}`;
        captchaImage.classList.remove("hidden");
        captchaSkeleton.classList.add("hidden");
      } catch (err) {
        clearCaptcha();
        captchaImage.removeAttribute("src");
        captchaImage.classList.add("hidden");
        captchaSkeleton.classList.add("hidden");
        showError(err.message || "Failed to load captcha.");
      } finally {
        isLoadingCaptcha = false;
        updateSubmitState();
      }
    }

    loadCaptcha();

    function updateSubmitState() {
      const captchaReference = getAppState().captcha.reference;

      submitButton.disabled =
        isLoadingCaptcha ||
        isSubmitting ||
        captchaReference.length === 0 ||
        usernameInput.value.trim().length === 0 ||
        captchaInput.value.trim().length === 0;
    }

    function clearError() {
      formError.textContent = "";
      formError.classList.add("hidden");
    }

    function showError(message) {
      formError.textContent = message;
      formError.classList.remove("hidden");
    }

    async function handleRefreshCaptcha() {
      captchaInput.value = "";
      await loadCaptcha();
      updateSubmitState();
      captchaInput.focus();
    }

    async function handleSubmit(event) {
      event.preventDefault();
      clearError();

      const isNationalCodeValid = validateNationalCode();
      const isCaptchaValid = validateCaptcha();

      if (!isNationalCodeValid || !isCaptchaValid) {
        return;
      }

      const nationalCode = usernameInput.value.trim();
      const codeCaptcha = captchaInput.value.trim();
      const captchaId = getAppState().captcha.reference;

      if (!captchaId) {
        showError("Captcha is not ready.");
        updateSubmitState();
        return;
      }

      isSubmitting = true;
      setButtonLoading(submitButton, true);
      updateSubmitState();

      try {
        const data = await identify(nationalCode, codeCaptcha, captchaId);

        setIdentifyRes({
          nationalCode,
          flowId: data?.flowId || data?.flowID || "",
          mobileNo: data?.mobileNo || "",
          flowType: data?.flowType || "",
          state: data?.state || "",
        });

        const nextRoute = routeForIdentifyFlow(data?.flowType);

        if (!nextRoute) {
          showError(`Unsupported flow type: ${data?.flowType || "unknown"}`);
          await loadCaptcha();
          return;
        }

        navigate(nextRoute);
      } catch (err) {
        const message =
          err?.data?.message || err?.message || "خطا در انجام درخواست";

        if (message.includes("کپچا")) {
          showFieldError(captchaInput, captchaError, message);

          captchaInput.focus();
        } else {
          showFieldError(usernameInput, usernameError, message);

          usernameInput.focus();
        }

        captchaInput.value = "";
        await loadCaptcha();
      } finally {
        isSubmitting = false;
        setButtonLoading(submitButton, false);
        updateSubmitState();
      }
    }

    function handleUsernameInput() {
      usernameInput.value = usernameInput.value.replace(/\D/g, "");

      clearFieldError(usernameInput, usernameError);
      updateSubmitState();
    }

    function handleCaptchaInput() {
      clearFieldError(captchaInput, captchaError);
      updateSubmitState();
    }

    usernameInput.addEventListener("input", handleUsernameInput);
    captchaInput.addEventListener("input", handleCaptchaInput);

    usernameInput.addEventListener("blur", validateNationalCode);
    captchaInput.addEventListener("blur", validateCaptcha);

    form.addEventListener("submit", handleSubmit);

    refreshCaptchaButton.addEventListener("click", handleRefreshCaptcha);

    updateSubmitState();

    return () => {
      usernameInput.removeEventListener("input", handleUsernameInput);
      captchaInput.removeEventListener("input", handleCaptchaInput);

      usernameInput.removeEventListener("blur", validateNationalCode);
      captchaInput.removeEventListener("blur", validateCaptcha);

      form.removeEventListener("submit", handleSubmit);

      refreshCaptchaButton.removeEventListener("click", handleRefreshCaptcha);
    };
  },
};
