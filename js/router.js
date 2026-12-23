/* router.js — Hash SPA router with query-string support & View Transitions fallback */
window.App = window.App || {};

(function (App) {
  let onChange = () => {};

  function parse() {
    const raw = (window.location.hash || "#/").replace(/^#/, "");
    const [pathPart, queryPart] = raw.split("?");
    const parts = (pathPart || "").split("/").filter(Boolean);
    const query = {};
    if (queryPart) {
      queryPart.split("&").forEach(pair => {
        const [k, v] = pair.split("=");
        if (k) query[decodeURIComponent(k)] = decodeURIComponent(v || "");
      });
    }
    if (!parts.length) return { name: "home", parts: [], query, raw: "#" + raw };
    return { name: parts[0], parts: parts.slice(1), query, raw: "#" + raw };
  }

  function go(hash) {
    if (window.location.hash === hash) dispatch();
    else window.location.hash = hash;
  }

  function dispatch() {
    const route = parse();
    if (document.startViewTransition && !App.UI.isReducedMotion()) {
      document.startViewTransition(() => onChange(route));
    } else {
      onChange(route);
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function init(handler) {
    onChange = handler;
    window.addEventListener("hashchange", dispatch);
    dispatch();
  }

  App.Router = { init, go, parse };
})(window.App);
