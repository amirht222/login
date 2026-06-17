import {
  inputClass,
  labelClass,
  primaryButtonClass,
} from "../shared/classes.js";
import { setUserData } from "../shared/app-state.js";
import { datepickerIcon, leftArrowIcon, mobileIcon } from "../shared/icons.js";
import { footerTemplate } from "../shared/layout.js";
import { isRequired, isMobileNumber } from "../shared/validation.js";
import { clearFieldError, showFieldError } from "../shared/utils.js";

export const userAuthView = {
  title: "احراز هویت کاربر",
  template: `
      <img
          src="./assets/img/BM_Logo.png"
          alt="mellat bank logo"
          class="block mx-auto w-30 object-contain"
        />
        <h1 class="mt-8 text-center text-[20px] font-bold text-[#636363]">
          ورود یکپارچه با ملت من
        </h1>
        <p class="mt-4 text-center text-sm font-semibold text-[#636363]">احراز هویت کاربر</p>

        <form
          data-view-form
          class="mx-auto mt-16 flex flex-1 flex-col w-74"
        >
          <div class="relative h-12">
            <input
              id="phoneNumber"
              name="phoneNumber"
              placeholder=""
              type="text"
              inputmode="numeric"
              class="${inputClass}"
              autocomplete="off"
            />
            ${mobileIcon()}
            <label
              for="phoneNumber"
              class="${labelClass}"
              >تلفن همراه</label
            >
            <p data-phone-caption class="font-medium text-xs p-2">تلفن همراه باید متعلق به صاحب کد ملی باشد.</p>
            <p
              data-phone-error
              class="hidden p-2 text-xs font-medium text-[#ED1C24]"
            ></p>
          </div>
       
          <div class="relative h-12 w-full mt-10">
            <input
              id="birthDate"
              placeholder=""
              name="birthDate"
              type="text"
              inputmode="numeric"
              autocomplete="off"
              class="${inputClass}"
            />
            ${datepickerIcon()}
            <label
              for="birthDate"
              class="${labelClass}"
            >تاریخ تولد</label>
          </div>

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
    const phoneNumberInput = root.querySelector("#phoneNumber");
    const birthDateInput = root.querySelector("#birthDate");
    const submitButton = root.querySelector("#submitButton");
    const backButton = root.querySelector("[data-back-button]");
    const phoneCaption = root.querySelector("[data-phone-caption]");
    const phoneError = root.querySelector("[data-phone-error]");

    function showPhoneError(message) {
      phoneCaption.classList.add("hidden");

      showFieldError(phoneNumberInput, phoneError, message);
    }

    function clearPhoneValidation() {
      phoneCaption.classList.remove("hidden");

      clearFieldError(phoneNumberInput, phoneError);
    }

    function validatePhoneNumber() {
      const value = phoneNumberInput.value.trim();

      if (!isRequired(value)) {
        showPhoneError("این فیلد الزامی است.");

        return false;
      }

      if (!isMobileNumber(value)) {
        showPhoneError("شماره همراه باید 11 رقم و با 09 شروع شود.");

        return false;
      }

      clearPhoneValidation();

      return true;
    }

    function handlePhoneInput() {
      phoneNumberInput.value = phoneNumberInput.value.replace(/\D/g, "");

      clearPhoneValidation();

      updateSubmitState();
    }

    function updateSubmitState() {
      submitButton.disabled =
        phoneNumberInput.value.trim().length === 0 ||
        birthDateInput.value.trim().length === 0;
    }

    function handleSubmit(event) {
      event.preventDefault();

      const isPhoneValid = validatePhoneNumber();

      if (!isPhoneValid) {
        return;
      }

      const mobileNo = phoneNumberInput.value.trim();
      const birthDate = birthDateInput.value.trim();

      setUserData({
        mobileNo,
        birthDate,
      });

      navigate("otp");
    }

    function handleBackClick() {
      navigate("login");
    }

    phoneNumberInput.addEventListener("input", handlePhoneInput);

    phoneNumberInput.addEventListener("blur", validatePhoneNumber);

    birthDateInput.addEventListener("input", updateSubmitState);
    form.addEventListener("submit", handleSubmit);
    backButton?.addEventListener("click", handleBackClick);
    updateSubmitState();

    return () => {
      phoneNumberInput.removeEventListener("input", handlePhoneInput);
      phoneNumberInput.removeEventListener("blur", validatePhoneNumber);
      birthDateInput.removeEventListener("input", updateSubmitState);
      backButton?.removeEventListener("click", handleBackClick);
    };
  },
};
