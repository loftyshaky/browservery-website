import { locale } from "../locales/locale.js";
import { apps } from "./apps.js";

const current_locale = locale["en"];

const app_content_el = document.querySelector(".app_content");

Object.entries(apps).forEach(([app_name, app]) => {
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

  create_link({ link_name: "chrome_store" });
  create_link({ link_name: "edge_store" });
  create_link({ link_name: "firefox_store" });
  create_link({ link_name: "latest_release" });
  create_link({ link_name: "github" });

  app_content_el.appendChild(app_el);
  app_el.appendChild(app_name_el);
  app_el.appendChild(links_el);
  app_el.appendChild(app_short_description_el);
  app_el.appendChild(app_description_el);
});
