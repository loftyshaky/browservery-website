import { en } from "./en.js";
import { ru } from "./ru.js";

const locale = {
  en,
  ru,
};

const get_hl_param = () => {
  const params = new URLSearchParams(window.location.search);

  const hl = params.get("hl");

  if (["en", "ru"].includes(hl)) {
    return hl;
  }

  return "en";
};

const redirect_to_ru_website = () => {
  if (navigator.language === "ru") {
    const params = new URLSearchParams(window.location.search);

    const hl = params.get("hl");

    if (hl !== "en" && hl !== "ru") {
      window.location.replace("?hl=ru");
    }
  }
};

export { locale, get_hl_param, redirect_to_ru_website };
