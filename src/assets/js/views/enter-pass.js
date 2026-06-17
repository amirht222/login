import {
  inputClass,
  labelClass,
  primaryButtonClass,
} from "../shared/classes.js";
import {
  getAppState,
  setConfirmConsentRes,
  setLoginRes,
} from "../shared/app-state.js";
import { confirmConsent, login } from "../services/services.js";
import { eyeSlashIcon, leftArrowIcon } from "../shared/icons.js";
import { footerTemplate } from "../shared/layout.js";
import {
  clearFieldError,
  showFieldError,
  setButtonLoading,
} from "../shared/utils.js";

export const enterPassView = {
  title: "ورود کلمه عبور",
  template: `
       <img
          src="./assets/img/BM_Logo.png"
          alt="mellat bank logo"
          class="block mx-auto w-30 object-contain"
        />
        <h1 class="mt-8 text-center text-[20px] font-bold text-[#636363]">
          ورود یکپارچه با ملت من
        </h1>
        <p class="mt-4 text-center text-sm font-semibold text-[#636363]">یک بار احراز هویت، دسترسی به همه سامانه‌های بانک ملت</p>

        <form
          data-view-form
          class="mx-auto mt-16 flex flex-1 flex-col w-74"
        >
          <div class="relative h-12">
            <input
              id="password"
              name="password"
              placeholder=""
              type="text"
              inputmode="numeric"
              class="${inputClass}"
              autocomplete="off"
            />
            ${eyeSlashIcon()}
            <label
              for="password"
              class="${labelClass}"
              >کلمه عبور</label
            >
            <p
              data-password-error
              class="hidden p-2 text-xs font-medium text-[#ED1C24]"
            ></p>
          </div>
          <button class="underline underline-offset-10 text-[#0070CC] text-xs font-medium self-start mt-4">
            فراموشی کلمه عبور
          </button>
          <button
            id="submitButton"
            type="submit"
            disabled
            class="mt-12 h-12 w-full ${primaryButtonClass}"
          >
            تایید
          </button>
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
            class="relative z-10 w-[60vw] h-[90vh] rounded-2xl bg-white/20 p-4 backdrop-blur-sm"
          >
            <!-- Content area (inner div) -->
            <div
              class="h-full rounded-xl bg-white shadow-sm px-6 py-4 relative"
              data-dialog-content
            >
              <!-- HEADER -->
              <div class="flex items-center justify-between">
                
                  <span class="text-[#25282D] font-medium text-[16px]"
                    >رضایتمندی و مجوز دسترسی ها</span
                  >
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
            <!-- Content -->
              <img
                src="./assets/img/BM_Logo.png"
                alt="mellat bank logo"
                class="block mx-auto w-[100px] mt-10"
              />
              <p class="text-primary font-medium mt-14 px-10">شما در حال ورود به سامانه <span class="underline font-bold">"بانکداری اینترنتی"</span> هستید. برای ارائه خدمات و تجربه کاربری بهتر، این سامانه درخواست دسترسی به برخی از اطلاعات شما را دارد. با تأیید هر یک از موارد درخواست شده در این رضایت‌نامه، شما اجازه می‌دهید که این سامانه به اطلاعات ذکر شده دسترسی پیدا کند. در هر زمان می‌توانید این دسترسی‌ها را از طریق بخش "امنیت و حریم خصوصی" در پروفایل کاربری خود مدیریت کنید.
              </p>
           
              <ul
                class="w-[324px] text-sm text-primary space-y-2 mt-8 overflow-auto max-h-[324px] mx-auto"
              >
                <li>
                  <details class="relative group">
                    <summary
                      class="marker:hidden h-[54px] flex items-center justify-between p-2 rounded-sm hover:bg-gray-200 bg-gray-50 overflow-hidden"
                    >
                      <div class="flex justify-start items-center">
                        <input
                          id="checkbox-item-profile"
                          type="checkbox"
                          value=""
                          class="custom-checkbox cursor-pointer"
                        />
                        <label
                          for="checkbox-item-profile"
                          class="flex items-center cursor-pointer ms-2 h-[54px] text-base font-medium text-gray-900 rounded-sm"
                          >پروفایل</label
                        >
                      </div>
                      <img src="./assets/img/svg/arrow-up.svg" />
                    </summary>

                    <p class="p-4 text-justify">
                      لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
                      استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و
                      مجله در ستون و سطرآنچنان که لازم است و برای
                    </p>
                  </details>
                </li>
                <li>
                  <details class="relative">
                    <summary
                      class="marker:hidden h-[54px] flex items-center justify-between p-2 rounded-sm hover:bg-gray-200 bg-gray-50 overflow-hidden"
                    >
                      <div class="flex justify-start items-center">
                        <input
                          id="checkbox-item-address"
                          type="checkbox"
                          value=""
                          class="custom-checkbox cursor-pointer"
                        />
                        <label
                          for="checkbox-item-address"
                          class="flex items-center cursor-pointer ms-2 h-[54px] text-base font-medium text-gray-900 rounded-sm"
                          >آدرس</label
                        >
                      </div>
                      <img src="./assets/img/svg/arrow-up.svg" class="" />
                    </summary>

                    <p class="p-4 text-justify">
                      لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
                      استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و
                      مجله در ستون و سطرآنچنان که لازم است و برای
                    </p>
                  </details>
                </li>
                <li>
                  <details class="relative">
                    <summary
                      class="marker:hidden h-[54px] flex items-center justify-between p-2 rounded-sm hover:bg-gray-200 bg-gray-50 overflow-hidden"
                    >
                      <div class="flex justify-start items-center">
                        <input
                          id="checkbox-item-email"
                          type="checkbox"
                          value=""
                          class="custom-checkbox cursor-pointer"
                        />
                        <label
                          for="checkbox-item-email"
                          class="flex items-center cursor-pointer ms-2 h-[54px] text-base font-medium text-gray-900 rounded-sm"
                          >ایمیل</label
                        >
                      </div>
                      <img src="./assets/img/svg/arrow-up.svg" class="" />
                    </summary>

                    <p class="p-4 text-justify">
                      لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
                      استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و
                      مجله در ستون و سطرآنچنان که لازم است و برای
                    </p>
                  </details>
                </li>
                <li>
                  <details class="relative">
                    <summary
                      class="marker:hidden h-[54px] flex items-center justify-between p-2 rounded-sm hover:bg-gray-200 bg-gray-50 overflow-hidden"
                    >
                      <div class="flex justify-start items-center">
                        <input
                          id="checkbox-item-phone"
                          checked
                          disabled
                          type="checkbox"
                          value=""
                          class="custom-checkbox cursor-pointer"
                        />
                        <label
                          for="checkbox-item-phone"
                          class="flex items-center cursor-pointer ms-2 h-[54px] text-base font-medium text-gray-900 rounded-sm"
                          >تلفن
                          <span
                            class="text-xs font-normal text-left text-gray-600 pr-14"
                            >قبلا دسترسی داده شده است</span
                          ></label
                        >
                      </div>
                      <img src="./assets/img/svg/arrow-up.svg" class="" />
                    </summary>

                    <p class="p-4 text-justify">
                      لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
                      استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و
                      مجله در ستون و سطرآنچنان که لازم است و برای
                    </p>
                  </details>
                </li>
                <li>
                  <details class="relative">
                    <summary
                      class="marker:hidden h-[54px] flex items-center justify-between p-2 rounded-sm hover:bg-gray-200 bg-gray-50 overflow-hidden"
                    >
                      <div class="flex justify-start items-center">
                        <input
                          id="checkbox-item-mobile"
                          checked
                          disabled
                          type="checkbox"
                          value=""
                          class="custom-checkbox cursor-pointer"
                        />
                        <label
                          for="checkbox-item-mobile"
                          class="flex items-center cursor-pointer ms-2 h-[54px] text-base font-medium text-gray-900 rounded-sm"
                          >تلفن همراه
                          <span
                            class="text-xs font-normal text-left text-gray-600 pr-4"
                            >قبلا دسترسی داده شده است</span
                          ></label
                        >
                      </div>
                      <img src="./assets/img/svg/arrow-up.svg" class="" />
                    </summary>

                    <p class="p-4 text-justify">
                      لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ و با
                      استفاده از طراحان گرافیک است چاپگرها و متون بلکه روزنامه و
                      مجله در ستون و سطرآنچنان که لازم است و برای
                    </p>
                  </details>
                </li>
              </ul>
              <div class="flex justify-between items-center gap-4 w-[324px] mt-10 mx-auto">
                  <button
                type="button"
                data-consent-cancel
                class="h-12 w-full cursor-pointer rounded-[10px] border border-transparent bg-[#FFF2F0] px-4 py-2 text-center text-md text-[#EA1017]"
              >
                لغو
              </button>
                  <button
                type="button"
                data-consent-confirm
                class="h-12 w-full cursor-pointer rounded-[10px] border border-transparent bg-[#1B1E22] px-4 py-2 text-center text-md text-white shadow-md transition-all hover:bg-slate-700 hover:shadow-lg focus:bg-slate-700 focus:shadow-none active:bg-slate-700 active:shadow-none disabled:pointer-events-none disabled:bg-[#D9D9D9] disabled:text-[#00000040] disabled:shadow-none"
              >
                تایید
              </button>
              </div> 
            </div>
          </div>
        </div>
    `,
  init({ root, navigate }) {
    const form = root.querySelector("[data-view-form]");
    const passwordInput = root.querySelector("#password");
    const submitButton = root.querySelector("#submitButton");
    const backButton = root.querySelector("[data-back-button]");
    const dialog = root.querySelector("[data-dialog]");
    const consentConfirmButton = root.querySelector("[data-consent-confirm]");
    const consentCancelButton = root.querySelector("[data-consent-cancel]");
    const passwordError = root.querySelector("[data-password-error]");

    let loginFlowId = "";

    function validatePassword() {
      const value = passwordInput.value.trim();
      if (!value) {
        showFieldError(passwordInput, passwordError, "این فیلد الزامی است.");
        return false;
      }
      clearFieldError(passwordInput, passwordError);
      return true;
    }

    function updateSubmitState() {
      submitButton.disabled = passwordInput.value.trim().length === 0;
    }

    function handlePasswordInput() {
      clearFieldError(passwordInput, passwordError);
      updateSubmitState();
    }

    function showConsentModal() {
      dialog?.classList.remove("hidden");
      dialog?.classList.add("flex");
    }

    function closeConsentModal() {
      dialog?.classList.add("hidden");
      dialog?.classList.remove("flex");
    }

    async function handleSubmit(event) {
      event.preventDefault();

      const isPasswordValid = validatePassword();
      if (!isPasswordValid) {
        return;
      }

      const { identifyRes, verifyOtpRes } = getAppState();
      const flowId = verifyOtpRes.flowId;
      const userName = identifyRes.nationalCode;
      const password = passwordInput.value.trim();

      if (!flowId || !userName || !password) {
        console.warn("login skipped: missing required flow data", {
          hasFlowId: Boolean(flowId),
          hasUserName: Boolean(userName),
          hasPassword: Boolean(password),
        });
        return;
      }

      setButtonLoading(submitButton, true);
      submitButton.disabled = true;

      try {
        const response = await login(flowId, userName, password);
        setLoginRes({
          flowId: response?.flowId || "",
          state: response?.state || "",
        });
        loginFlowId = response?.flowId || "";
        if (response?.state === "CONSENT") {
          showConsentModal();
        }
      } catch (err) {
        console.error("login failed:", err);
      } finally {
        setButtonLoading(submitButton, false);
        updateSubmitState();
      }
    }

    async function handleConfirmConsent() {
      if (!loginFlowId) {
        console.warn("confirmConsent skipped: missing login flowId");
        return;
      }

      consentConfirmButton.disabled = true;

      try {
        const response = await confirmConsent(loginFlowId);
        setConfirmConsentRes({
          flowId: response?.flowId || "",
          state: response?.state || "",
        });
        console.log("confirmConsent response:", response);
      } catch (err) {
        console.error("confirmConsent failed:", err);
      } finally {
        consentConfirmButton.disabled = false;
      }
    }

    function handleBackClick() {
      navigate("otp");
    }

    passwordInput.addEventListener("input", handlePasswordInput);
    passwordInput.addEventListener("blur", validatePassword);
    form.addEventListener("submit", handleSubmit);
    backButton?.addEventListener("click", handleBackClick);
    consentConfirmButton?.addEventListener("click", handleConfirmConsent);
    consentCancelButton?.addEventListener("click", closeConsentModal);
    updateSubmitState();

    return () => {
      passwordInput.removeEventListener("input", handlePasswordInput);
      passwordInput.removeEventListener("blur", validatePassword);
      form.removeEventListener("submit", handleSubmit);
      backButton?.removeEventListener("click", handleBackClick);
      consentConfirmButton?.removeEventListener("click", handleConfirmConsent);
      consentCancelButton?.removeEventListener("click", closeConsentModal);
    };
  },
};
