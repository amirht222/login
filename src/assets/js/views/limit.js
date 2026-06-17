import { limitTimerDigitClass } from "../shared/classes.js";
import { redTimerIcon } from "../shared/icons.js";
import { footerTemplate } from "../shared/layout.js";

const LIMIT_DURATION_SECONDS = 2 * 60 * 60;

export const limitView = {
  title: "محدودیت",
  template: `
       <img
          src="./assets/img/BM_Logo.png"
          alt="mellat bank logo"
          class="block mx-auto w-30 object-contain"
        />
        <h1 class="text-[#ED1C24] font-normal text-xl text-center mt-8">اعمال محدودیت 2 ساعته</h1>
        <div class="flex justify-center">
          <p class="text-[16px] font-medium text-center mt-12 w-92.75 flex justify-center text-primary">
          با توجه به ورود اطلاعات ناصحیح تا 5 مرتبه امکان ورود از طریق نام
          کاربری و کد ملی میسر نمی باشد.
          </p>
        </div>

          <!-- Timer -->
          <div
            id="limit-timer"
            class="flex gap-0.75 mt-12 items-center mx-auto w-fit"
            style="direction: ltr"
          >
            <!-- Hours -->
            <span
              class="${limitTimerDigitClass}"
              id="hour-tens"
              >0</span
            >
            <span
              class="${limitTimerDigitClass}"
              id="hour-ones"
              >2</span
            >
            <span class="text-xl">:</span>
            <!-- Minutes -->
            <span
              class="${limitTimerDigitClass}"
              id="min-tens"
              >0</span
            >
            <span
              class="${limitTimerDigitClass}"
              id="min-ones"
              >0</span
            >
            <span class="text-xl">:</span>
            <!-- Seconds -->
            <span
              class="${limitTimerDigitClass}"
              id="sec-tens"
              >0</span
            >
            <span
              class="${limitTimerDigitClass}"
              id="sec-ones"
              >0</span
            >
          ${redTimerIcon()}
          </div>

     ${footerTemplate}
    `,
  init({ root, navigate, onCleanup }) {
    let totalSeconds = LIMIT_DURATION_SECONDS;

    const timerElements = {
      hourTens: root.querySelector("#hour-tens"),
      hourOnes: root.querySelector("#hour-ones"),
      minTens: root.querySelector("#min-tens"),
      minOnes: root.querySelector("#min-ones"),
      secTens: root.querySelector("#sec-tens"),
      secOnes: root.querySelector("#sec-ones"),
    };

    function updateTimer() {
      const hours = Math.floor(totalSeconds / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;

      timerElements.hourTens.textContent = Math.floor(hours / 10);
      timerElements.hourOnes.textContent = hours % 10;

      timerElements.minTens.textContent = Math.floor(minutes / 10);
      timerElements.minOnes.textContent = minutes % 10;

      timerElements.secTens.textContent = Math.floor(seconds / 10);
      timerElements.secOnes.textContent = seconds % 10;
    }

    updateTimer();

    const timer = window.setInterval(() => {
      if (totalSeconds <= 0) {
        window.clearInterval(timer);
        return;
      }

      totalSeconds -= 1;
      updateTimer();
    }, 1000);

    onCleanup?.(() => {
      window.clearInterval(timer);
    });
  },
};
