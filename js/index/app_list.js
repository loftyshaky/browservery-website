import { locale, get_hl_param } from "../locales/locale.js";
import { apps } from "./apps.js";

const locale_hl = get_hl_param();
const current_locale = locale[locale_hl];

const app_list_el = document.querySelector(".app_list");

const create_link = ({ link_name, href, open_in_new_tab = false }) => {
  const link_el = document.createElement("a");
  link_el.className = "link";
  link_el.href = href;
  link_el.textContent = current_locale[link_name] ? current_locale[link_name] : link_name;
  link_el.target = open_in_new_tab ? "_blank" : "";

  footer_el.appendChild(link_el);
};

const apps_el = document.createElement("div");
apps_el.className = "apps";

const app_info_el = document.createElement("div");
app_info_el.className = "app_info";

const footer_el = document.createElement("div");
footer_el.className = "footer";

create_link({ link_name: "EN", href: "?hl=en" });
create_link({ link_name: "RU", href: "?hl=ru" });
create_link({ link_name: "privacy_policy", href: "/privacy_policy", open_in_new_tab: true });

app_list_el.appendChild(apps_el);
app_list_el.appendChild(app_info_el);
app_list_el.appendChild(footer_el);

const expand_short_description = (e) => {
  const cls_name = "app_info_item_is_visible";

  document.querySelector(`.${cls_name}`).classList.remove(cls_name);
  document
    .querySelector(`.app_info_item[data-app=${e.currentTarget.dataset.app}]`)
    .classList.add(cls_name);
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

  const app_info_item_el = document.createElement("div");
  app_info_item_el.className = `app_info_item${i === 0 ? " app_info_item_is_visible" : ""}`;
  app_info_item_el.dataset.app = app_name;

  const app_name_short_description_el = document.createElement("div");
  app_name_short_description_el.className = "name_short_description";
  app_name_short_description_el.textContent = current_locale[`${app_name}_name`];

  const app_description_el = document.createElement("div");
  app_description_el.className = "short_description";
  app_description_el.innerHTML = current_locale[`${app_name}_short_description`];

  app_el.addEventListener("click", scroll_to_app);
  app_el.addEventListener("mouseenter", expand_short_description);

  apps_el.appendChild(app_el);
  app_el.appendChild(app_name_el);
  app_info_el.appendChild(app_info_item_el);
  app_info_item_el.appendChild(app_name_short_description_el);
  app_info_item_el.appendChild(app_description_el);
});
