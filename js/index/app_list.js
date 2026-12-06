import { locale } from "../locales/locale.js";
import { apps } from "./apps.js";

const current_locale = locale["en"];

const app_list_el = document.querySelector(".app_list");

const expand_short_description = (e) => {
  const cls_name = "short_descrition_is_visible";

  document.querySelector(`.${cls_name}`).classList.remove(cls_name);
  e.currentTarget.nextElementSibling.classList.add(cls_name);
};

const scroll_to_app = (e) => {
  const cls_name = "color_fade_out";
  const app = document.querySelector(`.app_content [data-app="${e.currentTarget.dataset.app}"]`);

  app.scrollIntoView();

  const color_fade_out_el = document.querySelector(`.${cls_name}`);

  if (color_fade_out_el) {
    color_fade_out_el.classList.remove(cls_name);

    // oxlint-disable-next-line no-unused-expressions
    color_fade_out_el.offsetWidth;
  }

  app.classList.add(cls_name);
};

Object.keys(apps).forEach((app_name, i) => {
  const app_el = document.createElement("div");
  app_el.className = "app";
  app_el.dataset.app = app_name;

  const app_name_el = document.createElement("div");
  app_name_el.className = "name";
  app_name_el.textContent = current_locale[`${app_name}_name`];

  const app_description_el = document.createElement("div");
  app_description_el.className = `description${i === 0 ? " short_descrition_is_visible" : ""}`;
  app_description_el.textContent = current_locale[`${app_name}_short_description`];

  app_el.addEventListener("click", scroll_to_app);
  app_name_el.addEventListener("mouseenter", expand_short_description);

  app_list_el.appendChild(app_el);
  app_el.appendChild(app_name_el);
  app_el.appendChild(app_description_el);
});
