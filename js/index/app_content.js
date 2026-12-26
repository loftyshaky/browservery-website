import { locale, get_hl_param } from "../locales/locale.js";
import { apps } from "./apps.js";

const locale_hl = get_hl_param();
const current_locale = locale[locale_hl];

const app_content_el = document.querySelector(".app_content");
const screenshot_viewer = document.querySelector(".screenshot_viewer");

const generate_screenshot_path = ({ app_name, screenshot_i }) =>
  `./screenshots/${locale_hl}/${app_name}/${screenshot_i}.png`;

const img_exists = async ({ app_name, screenshot_i }) => {
  return new Promise((resolve) => {
    const img = new Image();

    img.onload = () => {
      resolve(true);
    };
    img.onerror = () => {
      resolve(false);
    };

    img.src = generate_screenshot_path({ app_name, screenshot_i });
  });
};

const open_img = (e) => {
  screenshot_viewer.src = e.currentTarget.src;

  screenshot_viewer.classList.remove("none");
};

const close_img = (e) => {
  if (!e.target.matches(".screenshot")) {
    screenshot_viewer.classList.add("none");
  }
};

for (const [app_name, app] of Object.entries(apps)) {
  const create_link = ({ link_name }) => {
    if (app[link_name] || (link_name === "latest_release" && app.github)) {
      const link_el = document.createElement("a");
      link_el.className = `link ${link_name}`;
      link_el.textContent =
        link_name === "latest_release"
          ? current_locale[app.latest_release_text_type]
          : current_locale[link_name];
      link_el.href =
        link_name === "latest_release" ? `${app.github}/releases/latest` : app[link_name];
      link_el.target = "_blank";

      links_el.appendChild(link_el);
    }
  };

  const app_el = document.createElement("div");
  app_el.className = "app";
  app_el.dataset.app = app_name;

  const app_name_el = document.createElement("h1");
  app_name_el.className = "name";
  app_name_el.textContent = current_locale[`${app_name}_name`];

  const app_short_description_el = document.createElement("div");
  app_short_description_el.className = `short_description`;
  app_short_description_el.innerHTML = current_locale[`${app_name}_short_description`];

  const app_description_el = document.createElement("div");
  app_description_el.className = `description`;
  app_description_el.innerHTML = current_locale[`${app_name}_description`];

  const links_el = document.createElement("div");
  links_el.className = `links_el`;

  const screenshots_el = document.createElement("div");
  screenshots_el.className = `screenshots`;

  let screenshot_i = 1;

  while (screenshot_i <= 10 && (await img_exists({ app_name, screenshot_i }))) {
    const screenshot_el = document.createElement("img");
    screenshot_el.className = "screenshot";
    screenshot_el.alt = `Screenshot ${screenshot_i}`;
    screenshot_el.src = generate_screenshot_path({ app_name, screenshot_i });
    screenshot_el.loading = "lazy";
    screenshot_el.draggable = false;

    screenshot_el.addEventListener("click", open_img);

    screenshots_el.appendChild(screenshot_el);

    screenshot_i += 1;
  }

  create_link({ link_name: "chrome_store" });
  create_link({ link_name: "edge_store" });
  create_link({ link_name: "firefox_store" });
  create_link({ link_name: "latest_release" });
  create_link({ link_name: "github" });

  app_content_el.appendChild(app_el);
  app_el.appendChild(app_name_el);
  app_el.appendChild(links_el);
  app_el.appendChild(screenshots_el);
  app_el.appendChild(app_short_description_el);
  app_el.appendChild(app_description_el);
}

document.body.addEventListener("click", close_img);
