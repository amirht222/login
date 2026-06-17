import {
  inputClass,
  labelClass,
  primaryButtonClass,
} from "../shared/classes.js";
import { leftArrowIcon, mobileIcon } from "../shared/icons.js";
import { footerTemplate } from "../shared/layout.js";

export const changeNumberView = {
  title: "تغییر شماره همراه",
  template: `
       <img
          src="./assets/img/BM_Logo.png"
          alt="mellat bank logo"
          class="block mx-auto w-30 object-contain"
        />
        <h1 class="mt-8 text-center text-[20px] font-bold text-[#636363]">
          ورود یکپارچه با ملت من
        </h1>
        <p class="mt-4 text-center text-sm font-semibold text-[#636363]">تغییر تلفن همراه</p>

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
              >تلفن همراه جدید</label
            >
            <p class="font-medium text-xs p-2">تلفن همراه باید متعلق به صاحب کد ملی باشد.</p>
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
  init({ root, navigate }) {},
};
