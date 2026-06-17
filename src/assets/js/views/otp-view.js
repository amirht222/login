import {
  getAppState,
  setConfirmKycRes,
  setOtpRes,
  setVerifyKycRes,
  setVerifyOtpRes,
} from "../shared/app-state.js";
import {
  confirmKyc,
  sendOtp,
  verifyKyc,
  verifyOtp,
} from "../services/services.js";
import {
  otpInputClass,
  otpTimerDigitClass,
  primaryButtonClass,
} from "../shared/classes.js";
import { greenTimerIcon, leftArrowIcon } from "../shared/icons.js";
import { footerTemplate } from "../shared/layout.js";
import { routeForState } from "../shared/navigator-states.js";
import { setButtonLoading } from "../shared/utils.js";

const OTP_LENGTH = 5;
const OTP_EXPIRE_SECONDS = 3 * 60;
const BACK_ROUTE = "user-auth";

const editableFlowTypes = new Set([
  "RETURNING_USER_KYC_VALID",
  "NATIONAL_CODE_EXISTS_FIRST_LOGIN_KYC_VALID",
]);

export const otpView = {
  title: "کد اعتبارسنجی",

  template: `
    <img
      src="./assets/img/BM_Logo.png"
      alt="mellat bank logo"
      class="block mx-auto w-30 object-contain"
    />

    <h1 class="mt-8 text-center text-[20px] font-bold text-[#636363]">
      ورود یکپارچه با ملت من
    </h1>

    <p class="w-[391px] mx-auto mt-8 font-normal text-justify text-primary">
      مشتری گرامی، کد اعتبارسنجی برای شماره همراه شما ارسال گردید. درصورت عدم دریافت پیامک، پس از گذشت 2 دقیقه از طریق گزینه “ارسال مجدد کد ” اقدام نمایید.
    </p>

    <div class="flex justify-center items-center mt-8">
      <svg
        data-returning-user-icon
        class="ml-2 hidden"
        width="22"
        height="22"
        viewBox="0 0 22 22"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M12.1554 3.3L4.62956 11.2658C4.34539 11.5683 4.07039 12.1642 4.01539 12.5767L3.67623 15.5467C3.55706 16.6192 4.32706 17.3525 5.39039 17.1692L8.34206 16.665C8.75456 16.5917 9.33206 16.2892 9.61623 15.9775L17.1421 8.01166C18.4437 6.63666 19.0304 5.06916 17.0046 3.15333C14.9879 1.25583 13.4571 1.925 12.1554 3.3Z" stroke="#0070CC" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M10.8984 4.62915C11.2926 7.15915 13.3459 9.09332 15.8943 9.34998" stroke="#0070CC" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M2.75 20.1666H19.25" stroke="#0070CC" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <span
        data-mobile-number
        class="text-primary font-medium text-[16px] text-center"
      >
        09121592211
      </span>
    </div>

    <form
      data-view-form
      class="mt-8 flex mx-auto flex-1 flex-col items-center w-[304px]"
    >
      <div
        data-otp-container
        class="flex items-center gap-4"
        style="direction: ltr"
        aria-label="کد اعتبارسنجی"
      >
        <input type="text" maxlength="1" inputmode="numeric" class="${otpInputClass}" data-otp-input />
        <input type="text" maxlength="1" inputmode="numeric" class="${otpInputClass}" data-otp-input />
        <input type="text" maxlength="1" inputmode="numeric" class="${otpInputClass}" data-otp-input />
        <input type="text" maxlength="1" inputmode="numeric" class="${otpInputClass}" data-otp-input />
        <input type="text" maxlength="1" inputmode="numeric" class="${otpInputClass}" data-otp-input />
      </div>
      

      <div class="mt-11 flex gap-1.5" style="direction: ltr" aria-label="زمان باقی مانده">
        <span class="${otpTimerDigitClass}" data-min-tens>0</span>
        <span class="${otpTimerDigitClass}" data-min-ones>3</span>
        <span>:</span>
        <span class="${otpTimerDigitClass}" data-sec-tens>0</span>
        <span class="${otpTimerDigitClass}" data-sec-ones>0</span>

     ${greenTimerIcon()}
      </div>

      <div class="w-full px-2">
        <button
          id="submitButton"
          type="submit"
          disabled
          class="mt-8 h-12 w-full ${primaryButtonClass}"
        >
          تایید
        </button>
        <p
          data-otp-error
          class="hidden mt-3 text-xs text-[#ED1C24]"
        ></p>

        <div class="flex flex-row-reverse items-center mt-3 gap-2 w-full">
         ${leftArrowIcon()}

          <button
            type="button"
            data-back-button
            class="border border-transparent text-sm transition-all text-primary"
          >
            بازگشت
          </button>
        </div>
      </div>
    </form>
  ${footerTemplate}

  
      <!-- Dialog -->
    <div
          data-dialog
          class="fixed inset-0 z-50 hidden items-center justify-center"
        >
          <!-- Overlay -->
          <div data-dialog-overlay class="absolute inset-0 bg-black/30"></div>

          <!-- Glass outer div -->
          <div
            class="relative z-10 w-[460px] h-[650px] rounded-2xl bg-white/20 p-4 backdrop-blur-sm"
          >
            <!-- Content area (inner div) -->
            <div
              class="h-full rounded-xl bg-white shadow-sm px-6 py-4 relative"
              data-dialog-content
            >
              <!-- HEADER -->
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-2">
                  <img
                    src="./assets/img/svg/check-green.svg"
                    alt="green check icon"
                  />
                  <span class="text-[#25282D] font-medium text-[16px]"
                    >تایید اطلاعات هویتی</span
                  >
                </div>
                <svg
                  width="13"
                  height="12"
                  viewBox="0 0 13 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fill-rule="evenodd"
                    clip-rule="evenodd"
                    d="M0.292787 0.305288C0.480314 0.117817 0.734622 0.0125018 0.999786 0.0125018C1.26495 0.0125018 1.51926 0.117817 1.70679 0.305288L5.99979 4.59829L10.2928 0.305288C10.385 0.209778 10.4954 0.133596 10.6174 0.0811869C10.7394 0.0287779 10.8706 0.00119157 11.0034 3.77571e-05C11.1362 -0.00111606 11.2678 0.0241854 11.3907 0.0744663C11.5136 0.124747 11.6253 0.199 11.7192 0.292893C11.8131 0.386786 11.8873 0.498438 11.9376 0.621334C11.9879 0.744231 12.0132 0.87591 12.012 1.00869C12.0109 1.14147 11.9833 1.27269 11.9309 1.39469C11.8785 1.5167 11.8023 1.62704 11.7068 1.71929L7.41379 6.01229L11.7068 10.3053C11.8889 10.4939 11.9897 10.7465 11.9875 11.0087C11.9852 11.2709 11.88 11.5217 11.6946 11.7071C11.5092 11.8925 11.2584 11.9977 10.9962 12C10.734 12.0022 10.4814 11.9014 10.2928 11.7193L5.99979 7.42629L1.70679 11.7193C1.51818 11.9014 1.26558 12.0022 1.00339 12C0.741188 11.9977 0.490376 11.8925 0.304968 11.7071C0.11956 11.5217 0.0143906 11.2709 0.0121121 11.0087C0.00983372 10.7465 0.110629 10.4939 0.292787 10.3053L4.58579 6.01229L0.292787 1.71929C0.105316 1.53176 0 1.27745 0 1.01229C0 0.747124 0.105316 0.492816 0.292787 0.305288Z"
                    fill="#25282D"
                  />
                </svg>
              </div>

            <div class="mt-6 flex justify-center">
                <div
                  class="relative flex items-center justify-center"
                  style="width:104px;height:104px"
                >
                  <svg
                    width="104"
                    height="104"
                    class="-rotate-90"
                    data-progress-svg
                  >
                    <defs>
                      <linearGradient
                        id="verification-progress-gradient"
                        x1="0%"
                        y1="0%"
                        x2="100%"
                        y2="100%"
                      >
                        <stop offset="0%" stop-color="#8FEBC0"></stop>
                        <stop offset="100%" stop-color="#0D9E5A"></stop>
                      </linearGradient>
                    </defs>

                    <!-- Background circle -->
                    <circle
                      cx="52"
                      cy="52"
                      r="48"
                      fill="transparent"
                      stroke="#D8F2E4"
                      stroke-width="5"
                    ></circle>

                    <!-- Progress circle -->
                    <circle
                      data-progress-circle
                      cx="52"
                      cy="52"
                      r="48"
                      fill="transparent"
                      stroke="url(#verification-progress-gradient)"
                      stroke-width="5"
                      stroke-linecap="round"
                      stroke-dasharray="301.59"
                      stroke-dashoffset="0"
                      style="transition: stroke-dashoffset 1s linear"
                    ></circle>
                  </svg>

                  <div class="absolute flex flex-col items-center justify-center">
                    <span
                      data-progress-seconds
                      class="text-base font-bold"
                    >
                      10
                    </span>

                    <span class="text-xs font-bold text-[#6D6E71]">
                      ثانیه
                    </span>
                  </div>
                </div>
              </div>

            
              <div class="text-center mt-4">
                <p>احراز هویت کاربر با موفقیت انجام شد</p>
                <span class="text-xs font-normal text-[#6D6E71]">
                  لطفا اطلاعات را بررسی و تایید نمایید.
                </span>
              </div>

              <div class="mt-4 flex flex-col gap-4 px-8">
                <div class="flex items-center justify-between">
                  <span class="text-xs font-medium text-[#534E4E]">نام :</span>
                  <span class="text-xs font-medium" data-kyc-field="firstName"></span>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-xs font-medium text-[#534E4E]">
                    نام خانوادگی :
                  </span>
                  <span class="text-xs font-medium" data-kyc-field="lastName"></span>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-xs font-medium text-[#534E4E]"
                    >کد ملی :</span
                  >
                  <span class="text-xs font-medium" data-kyc-field="nationalCode"></span>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-xs font-medium text-[#534E4E]">
                    محل صدور شناسنامه :
                  </span>
                  <span class="text-xs font-medium" data-kyc-field="certificateIssuePlace"></span>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-xs font-medium text-[#534E4E]"
                    >جنسیت :</span
                  >
                  <span class="text-xs font-medium" data-kyc-field="gender"></span>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-xs font-medium text-[#534E4E]"
                    >نام پدر :</span
                  >
                  <span class="text-xs font-medium" data-kyc-field="fatherName"></span>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-xs font-medium text-[#534E4E]"
                    >محل تولد :</span
                  >
                  <span class="text-xs font-medium" data-kyc-field="birthPlace"></span>
                </div>
              </div>
              <!-- FOOTER -->
              <div class="flex items-center justify-end absolute bottom-4 left-6">
                <button
                  data-dialog-confirm
                  type="submit"
                  class="mt-12 h-12 px-7.5 cursor-pointer rounded-[10px] border border-transparent bg-slate-800 py-2 text-center text-md text-white shadow-md transition-all hover:bg-slate-700 hover:shadow-lg focus:bg-slate-700 focus:shadow-none active:bg-slate-700 active:shadow-none disabled:pointer-events-none disabled:bg-[#D9D9D9] disabled:text-[#00000040] disabled:shadow-none"
                >
                  تایید
                </button>
              </div>
            </div>
          </div>
        </div>
  `,

  init({ root, navigate, onCleanup }) {
    const form = root.querySelector("[data-view-form]");
    const otpContainer = root.querySelector("[data-otp-container]");
    const inputs = [...root.querySelectorAll("[data-otp-input]")];
    const submitButton = root.querySelector("#submitButton");
    const backButton = root.querySelector("[data-back-button]");
    const mobileNumber = root.querySelector("[data-mobile-number]");
    const editMobileIcon = root.querySelector("[data-returning-user-icon]");
    const dialog = root.querySelector("[data-dialog]");
    const dialogConfirmButton = root.querySelector("[data-dialog-confirm]");
    const progressCircle = root.querySelector("[data-progress-circle]");
    const progressSeconds = root.querySelector("[data-progress-seconds]");
    const otpError = root.querySelector("[data-otp-error]");

    const timerElements = {
      minTens: root.querySelector("[data-min-tens]"),
      minOnes: root.querySelector("[data-min-ones]"),
      secTens: root.querySelector("[data-sec-tens]"),
      secOnes: root.querySelector("[data-sec-ones]"),
    };

    let totalSeconds = OTP_EXPIRE_SECONDS;

    const VERIFICATION_SECONDS = 10;
    const RADIUS = 48;
    const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

    let verificationSeconds = VERIFICATION_SECONDS;
    let verificationTimer;
    let isConfirmingKyc = false;

    function clearOtpError() {
      otpError.textContent = "";
      otpError.classList.add("hidden");
    }

    function showOtpError(message) {
      otpError.textContent = message;
      otpError.classList.remove("hidden");
    }

    function setKycField(name, value) {
      const field = root.querySelector(`[data-kyc-field="${name}"]`);

      if (field) {
        field.textContent = value || "-";
      }
    }

    function showKycModal(data) {
      setKycField("firstName", data?.firstName);
      setKycField("lastName", data?.lastName);
      setKycField("nationalCode", data?.nationalCode);
      setKycField("certificateIssuePlace", data?.certificateIssuePlace);
      setKycField("gender", data?.gender);
      setKycField("fatherName", data?.fatherName);
      setKycField("birthPlace", data?.birthPlace);

      dialog?.classList.remove("hidden");
      dialog?.classList.add("flex");
      startVerificationTimer();
    }

    function closeKycModal() {
      stopVerificationTimer();
      dialog?.classList.add("hidden");
      dialog?.classList.remove("flex");
    }

    function stopVerificationTimer() {
      if (verificationTimer) {
        window.clearInterval(verificationTimer);
        verificationTimer = undefined;
      }
    }

    function startVerificationTimer() {
      if (!progressCircle || !progressSeconds) return;

      stopVerificationTimer();
      verificationSeconds = VERIFICATION_SECONDS;
      progressCircle.style.strokeDasharray = CIRCUMFERENCE;
      updateVerificationProgress(verificationSeconds);

      verificationTimer = window.setInterval(() => {
        verificationSeconds -= 1;
        updateVerificationProgress(verificationSeconds);

        if (verificationSeconds <= 0) {
          stopVerificationTimer();
          handleConfirmKyc();
        }
      }, 1000);
    }

    async function handleConfirmKyc() {
      if (isConfirmingKyc) {
        return;
      }

      const { verifyKycRes } = getAppState();
      const flowId = verifyKycRes.flowId;

      if (!flowId) {
        console.warn("confirmKyc skipped: missing flowId");
        return;
      }

      isConfirmingKyc = true;

      stopVerificationTimer();

      dialogConfirmButton.disabled = true;

      try {
        const response = await confirmKyc(flowId);

        setConfirmKycRes({
          flowId: response?.flowId || "",
          success: Boolean(response?.success),
          flowType: response?.flowType || "",
          state: response?.state || "",
        });

        closeKycModal();

        const nextRoute = routeForState(response?.state);

        if (nextRoute) {
          navigate(nextRoute);
          return;
        }

        console.warn("Unsupported confirmKyc state:", response?.state);
      } catch (err) {
        console.error("confirmKyc failed:", err);
      } finally {
        isConfirmingKyc = false;
        dialogConfirmButton.disabled = false;
      }
    }

    async function requestOtp() {
      const appState = getAppState();
      const { identifyRes } = appState;
      const flowId = identifyRes.flowId;
      const mobile =
        appState.identifyRes.mobileNo || appState.userData.mobileNo;
      mobileNumber.textContent = mobile || "";

      const shouldShowEditIcon = editableFlowTypes.has(identifyRes.flowType);

      editMobileIcon?.classList.toggle("hidden", !shouldShowEditIcon);

      if (!flowId || !mobile) {
        console.warn("sendOtp skipped: missing flowId or mobile", {
          hasFlowId: Boolean(flowId),
          hasMobile: Boolean(mobile),
        });
        return;
      }

      try {
        const response = await sendOtp(flowId, mobile);
        setOtpRes({
          flowId: response?.flowId || "",
          reason: response?.reason || "",
          type: response?.type || "",
          expireAt: response?.expireAt || "",
          state: response?.state || "",
        });
        console.log("sendOtp response:", response);
      } catch (err) {
        console.error("sendOtp failed:", err);
      }
    }

    async function handleSubmit(event) {
      event.preventDefault();
      clearOtpError();

      const code = getOtpValue();
      const appState = getAppState();
      const otpFlowId = appState.otpRes.flowId;

      if (!otpFlowId) {
        console.warn("verifyOtp skipped: missing otp flowId");
        return;
      }

      submitButton.disabled = true;
      setButtonLoading(submitButton, true);

      try {
        const verifyOtpResponse = await verifyOtp(otpFlowId, code);

        setVerifyOtpRes({
          valid: Boolean(verifyOtpResponse?.valid),
          message: verifyOtpResponse?.message || "",
          code: verifyOtpResponse?.code ?? null,
          flowId: verifyOtpResponse?.flowId || "",
          state: verifyOtpResponse?.state || "",
        });

        const state = verifyOtpResponse?.state;

        if (state === "KYC_REVIEW") {
          const { mobileNo, birthDate } = appState.userData;

          if (!mobileNo || !birthDate) {
            console.warn("verifyKyc skipped: missing mobileNo or birthDate");
            return;
          }

          const kycFlowId =
            verifyOtpResponse?.flowId || verifyOtpResponse?.flowID;

          if (!kycFlowId) {
            console.warn("verifyKyc skipped: missing flowId");
            return;
          }

          const verifyKycResponse = await verifyKyc(
            kycFlowId,
            mobileNo,
            birthDate,
          );

          setVerifyKycRes({
            flowId: verifyKycResponse?.flowId || "",
            verified: Boolean(verifyKycResponse?.verified),
            mobileNo: verifyKycResponse?.mobileNo || "",
            firstName: verifyKycResponse?.firstName || "",
            lastName: verifyKycResponse?.lastName || "",
            nationalCode: verifyKycResponse?.nationalCode || "",
            fatherName: verifyKycResponse?.fatherName || "",
            gender: verifyKycResponse?.gender || "",
            birthPlace: verifyKycResponse?.birthPlace || "",
            birthDate: verifyKycResponse?.birthDate || "",
            certificateIssuePlace:
              verifyKycResponse?.certificateIssuePlace || "",
            flowType: verifyKycResponse?.flowType || "",
            state: verifyKycResponse?.state || "",
          });

          showKycModal(verifyKycResponse);

          return;
        }

        const nextRoute = routeForState(state);

        if (nextRoute) {
          navigate(nextRoute);
          return;
        }

        console.warn("Unsupported verifyOtp state:", state);
      } catch (err) {
        const message =
          err?.data?.message || err?.message || "خطا در انجام درخواست";

        showOtpError(message);
      } finally {
        setButtonLoading(submitButton, false);
        updateButton();
      }
    }

    function getOtpValue() {
      return inputs.map((input) => input.value).join("");
    }

    function isOtpComplete() {
      return inputs.every((input) => input.value.length === 1);
    }

    function updateButton() {
      submitButton.disabled = !isOtpComplete();
    }

    function updateTimer() {
      const minutes = Math.floor(totalSeconds / 60);
      const seconds = totalSeconds % 60;

      timerElements.minTens.textContent = Math.floor(minutes / 10);
      timerElements.minOnes.textContent = minutes % 10;
      timerElements.secTens.textContent = Math.floor(seconds / 10);
      timerElements.secOnes.textContent = seconds % 10;
    }

    function expireOtp() {
      inputs.forEach((input) => {
        input.disabled = true;
      });

      submitButton.disabled = true;
    }

    function updateVerificationProgress(secondsLeft) {
      if (!progressCircle || !progressSeconds) return;

      const percentage = Math.max(secondsLeft, 0) / VERIFICATION_SECONDS;

      progressCircle.style.strokeDashoffset =
        CIRCUMFERENCE - percentage * CIRCUMFERENCE;

      progressSeconds.textContent = Math.max(secondsLeft, 0);
    }

    inputs.forEach((input, index) => {
      input.addEventListener("input", () => {
        input.value = input.value.replace(/\D/g, "");

        if (input.value && index < OTP_LENGTH - 1) {
          inputs[index + 1].focus();
        }

        updateButton();
      });

      input.addEventListener("keydown", (event) => {
        switch (event.key) {
          case "Backspace":
            if (!input.value && index > 0) {
              inputs[index - 1].focus();
            }
            break;

          case "ArrowLeft":
            if (index > 0) {
              inputs[index - 1].focus();
            }
            break;

          case "ArrowRight":
            if (index < OTP_LENGTH - 1) {
              inputs[index + 1].focus();
            }
            break;
        }
      });
    });

    otpContainer.addEventListener("paste", (event) => {
      event.preventDefault();

      const pastedValue = event.clipboardData
        .getData("text")
        .replace(/\D/g, "")
        .slice(0, OTP_LENGTH);

      pastedValue.split("").forEach((digit, index) => {
        if (inputs[index]) {
          inputs[index].value = digit;
        }
      });

      updateButton();

      const nextEmptyInput = inputs.find((input) => !input.value);

      (nextEmptyInput ?? inputs[inputs.length - 1]).focus();
    });

    const timer = window.setInterval(() => {
      if (totalSeconds <= 0) {
        window.clearInterval(timer);
        expireOtp();
        return;
      }

      totalSeconds -= 1;
      updateTimer();
    }, 1000);

    updateTimer();
    updateButton();
    requestOtp();

    inputs[0]?.focus();

    form.addEventListener("submit", handleSubmit);
    dialogConfirmButton?.addEventListener("click", handleConfirmKyc);

    backButton.addEventListener("click", () => {
      navigate(BACK_ROUTE);
    });

    onCleanup(() => {
      window.clearInterval(timer);
      stopVerificationTimer();

      form.removeEventListener("submit", handleSubmit);
      dialogConfirmButton?.removeEventListener("click", handleConfirmKyc);
    });
  },
};
