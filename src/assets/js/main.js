import { register, start } from "./core/router.js";
import { loginView } from "./views/login-view.js";
import { userAuthView } from "./views/user-auth-view.js";
import { otpView } from "./views/otp-view.js";
import { changeNumberView } from "./views/change-number.js";
import { enterPassView } from "./views/enter-pass.js";
import { setPassView } from "./views/set-pass.js";
import { limitView } from "./views/limit.js";

register("login", loginView);
register("user-auth", userAuthView);
register("otp", otpView);
register("change-number", changeNumberView);
register("enter-pass", enterPassView);
register("set-pass", setPassView);
register("limit", limitView);

start("login");
