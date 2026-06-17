import {
  inputClass,
  labelClass,
  primaryButtonClass,
} from "../shared/classes.js";
import {
  clearAppState,
  getAppState,
  setInitPasswordRes,
} from "../shared/app-state.js";
import { initPassword } from "../services/services.js";
import { eyeSlashIcon, leftArrowIcon } from "../shared/icons.js";
import { footerTemplate } from "../shared/layout.js";
import {
  clearFieldError,
  showFieldError,
  setButtonLoading,
} from "../shared/utils.js";

export const setPassView = {
  title: "تعریف کلمه عبور",
  template: `
       <img
          src="./assets/img/BM_Logo.png"
          alt="mellat bank logo"
          class="block mx-auto w-30 object-contain"
        />
        <h1 class="mt-8 text-center text-[20px] font-bold text-[#636363]">
          ورود یکپارچه با ملت من
        </h1>
        <p class="mt-4 text-center text-sm font-semibold text-[#636363]">تعریف کلمه عبور</p>

        <form
          data-view-form
          class="mx-auto mt-16 flex flex-1 flex-col w-74"
        >
          <div class="relative h-12">
          <input
            id="password"
            name="password"
            placeholder=""
            type="password"
            class="${inputClass}"
            autocomplete="new-password"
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
          <div class="relative h-12 mt-8">
            <input
                id="repeat-password"
                name="repeatPassword"
                placeholder=""
                type="password"
                class="${inputClass}"
                autocomplete="new-password"
            />
           ${eyeSlashIcon()}
            <label
              for="password"
              class="${labelClass}"
              >تکرار کلمه عبور</label
            >
            <p
              data-repeat-password-caption
              class="font-light text-xs p-2 text-[#949699]"
            >
              تکرار کلمه عبور می بایست با کلمه عبور یکسان باشد.
            </p>

            <p
              data-repeat-password-error
              class="hidden p-2 text-xs font-medium text-[#ED1C24]"
            ></p>
          </div>

            <p class="text-sm w-full mt-10">سطح امنیت کلمه عبور</p>
          <div class="h-1.5 w-full rounded-[20px] bg-[#E9E9E9] mt-1.5">
            <div
              id="strength-bar"
              class="h-full w-0 bg-linear-to-l from-[#ED1C24] to-[#BA0B22] rounded-[20px] transition-all duration-300"
            ></div>
          </div>
          <p id="strength-full-text" class="text-xs w-full mt-2">
            کلمه عبور شما از سطح امنیتی
            <span class="font-bold" id="strength-text"
              >...</span
            >
            برخوردار است.
          </p>
          <ul id="password-rules-list" class="w-full space-y-2 mt-3">
            <li id="rule-length" class="flex items-center gap-2">
              <img
                src="./assets/img/svg/gray-check.svg"
                alt="icon"
                class="w-5 h-5"
              />
              <span class="text-xs">حداقل 8 کاراکتر</span>
            </li>
            <li id="rule-uppercase" class="flex items-center gap-2">
              <img
                src="./assets/img/svg/gray-check.svg"
                alt="icon"
                class="w-5 h-5"
              />
              <span class="text-xs">حداقل 1 حرف بزرگ انگلیسی</span>
            </li>
            <li id="rule-special" class="flex items-center gap-2">
              <img
                src="./assets/img/svg/gray-check.svg"
                alt="icon"
                class="w-5 h-5"
              />
              <span class="text-xs">حداقل 1 کارکتر خاص !@#$*</span>
            </li>
          </ul>
        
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
    `,
  init({ root, navigate }) {
    const form = root.querySelector("[data-view-form]");

    const passwordInput = root.querySelector("#password");
    const repeatPasswordInput = root.querySelector("#repeat-password");

    const passwordError = root.querySelector("[data-password-error]");
    const repeatPasswordCaption = root.querySelector(
      "[data-repeat-password-caption]",
    );
    const repeatPasswordError = root.querySelector(
      "[data-repeat-password-error]",
    );

    const strengthBar = root.querySelector("#strength-bar");
    const strengthText = root.querySelector("#strength-text");
    const strengthFullText = root.querySelector("#strength-full-text");
    const submitButton = root.querySelector("#submitButton");

    const ruleLength = root.querySelector("#rule-length");
    const ruleUppercase = root.querySelector("#rule-uppercase");
    const ruleSpecial = root.querySelector("#rule-special");

    const backButton = root.querySelector("[data-back-button]");

    const grayCheck = "./assets/img/svg/gray-check.svg";
    const greenCheck = "./assets/img/svg/green-check.svg";

    function getPasswordState(password) {
      return {
        hasLength: password.length >= 8,
        hasUppercase: /[A-Z]/.test(password),
        hasSpecial: /[!@#$*]/.test(password),
      };
    }

    function validatePassword() {
      const password = passwordInput.value.trim();

      if (!password) {
        showFieldError(passwordInput, passwordError, "این فیلد الزامی است.");

        return false;
      }

      const state = getPasswordState(password);

      const passedRules = Object.values(state).filter(Boolean).length;

      if (passedRules !== 3) {
        showFieldError(
          passwordInput,
          passwordError,
          "کلمه عبور شرایط لازم را ندارد.",
        );

        return false;
      }

      clearFieldError(passwordInput, passwordError);

      return true;
    }

    function showRepeatPasswordError(message) {
      repeatPasswordCaption.classList.add("hidden");

      showFieldError(repeatPasswordInput, repeatPasswordError, message);
    }

    function clearRepeatPasswordError() {
      repeatPasswordCaption.classList.remove("hidden");

      clearFieldError(repeatPasswordInput, repeatPasswordError);
    }

    function validateRepeatPassword() {
      const value = repeatPasswordInput.value.trim();

      if (!value) {
        showRepeatPasswordError("این فیلد الزامی است.");

        return false;
      }

      clearRepeatPasswordError();

      return true;
    }

    function validatePasswordsMatch() {
      const password = passwordInput.value.trim();

      const repeatPassword = repeatPasswordInput.value.trim();

      if (password !== repeatPassword) {
        showRepeatPasswordError("کلمه عبور و تکرار آن یکسان نیستند.");

        return false;
      }

      clearRepeatPasswordError();

      return true;
    }

    function updateRuleIcons(state) {
      ruleLength.querySelector("img").src = state.hasLength
        ? greenCheck
        : grayCheck;

      ruleUppercase.querySelector("img").src = state.hasUppercase
        ? greenCheck
        : grayCheck;

      ruleSpecial.querySelector("img").src = state.hasSpecial
        ? greenCheck
        : grayCheck;
    }

    function updateStrengthBar(passedRules) {
      if (passedRules === 0) {
        strengthBar.style.width = "0";

        strengthText.textContent = "...";
        strengthText.style.color = "#949699";

        return;
      }

      const configs = {
        1: {
          width: "33%",
          text: "ضعیف",
          color: "#ED1C24",
          background: "linear-gradient(270deg, #BA0B22 0%, #ED1C24 100%)",
        },
        2: {
          width: "66%",
          text: "متوسط",
          color: "#F7941D",
          background: "linear-gradient(270deg, #F7941D 0%, #FFC730 100%)",
        },
        3: {
          width: "100%",
          text: "بسیار مناسب",
          color: "#114EF7",
          background: "linear-gradient(270deg, #114EF7 0%, #01D5E2 100%)",
        },
      };

      const config = configs[passedRules];

      strengthBar.style.width = config.width;
      strengthBar.style.background = config.background;

      strengthText.textContent = config.text;
      strengthText.style.color = config.color;
    }

    function updateSubmitButton() {
      const password = passwordInput.value.trim();

      const state = getPasswordState(password);

      const passedRules = Object.values(state).filter(Boolean).length;

      const passwordsMatch = password === repeatPasswordInput.value.trim();

      submitButton.disabled = !(passedRules === 3 && passwordsMatch);
    }

    function handlePasswordInput() {
      const password = passwordInput.value.trim();

      const state = getPasswordState(password);

      const passedRules = Object.values(state).filter(Boolean).length;

      updateRuleIcons(state);
      updateStrengthBar(passedRules);

      clearFieldError(passwordInput, passwordError);

      updateSubmitButton();
    }

    passwordInput.addEventListener("input", handlePasswordInput);

    function handleRepeatPasswordInput() {
      clearRepeatPasswordError();

      updateSubmitButton();
    }

    repeatPasswordInput.addEventListener("input", handleRepeatPasswordInput);

    passwordInput.addEventListener("blur", validatePassword);

    repeatPasswordInput.addEventListener("blur", validateRepeatPassword);

    backButton.addEventListener("click", () => {
      navigate("captcha");
    });

    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      const isPasswordValid = validatePassword();

      const isRepeatPasswordValid = validateRepeatPassword();

      const passwordsMatch = validatePasswordsMatch();

      if (!isPasswordValid || !isRepeatPasswordValid || !passwordsMatch) {
        return;
      }

      const { confirmKycRes } = getAppState();
      const flowId = confirmKycRes.flowId;
      const password = passwordInput.value.trim();
      const rePassword = repeatPasswordInput.value.trim();

      if (!flowId) {
        console.warn("initPassword skipped: missing confirmKyc flowId");
        return;
      }

      setButtonLoading(submitButton, true);
      submitButton.disabled = true;

      try {
        const response = await initPassword(flowId, password, rePassword);
        setInitPasswordRes({
          state: response?.state || "",
        });
        console.log("initPassword response:", response);

        if (response?.state === "NATIONAL_CODE_ENTRY") {
          clearAppState();
          navigate("login");
        }
      } catch (err) {
        console.error("initPassword failed:", err);
      } finally {
        setButtonLoading(submitButton, false);
        updateSubmitButton();
      }
    });
  },
};
