const routes = {};
let currentPath = null;

export function register(path, view) {
  routes[normalizePath(path)] = view;
}

export function navigate(path, options = {}) {
  const nextPath = normalizePath(path);
  const nextHash = `#${nextPath}`;

  if (window.location.hash === nextHash) {
    handleRoute();
    return;
  }

  if (options.replace) {
    window.location.replace(nextHash);
    return;
  }

  window.location.hash = nextPath;
}

export function start(defaultPath = "login") {
  window.addEventListener("hashchange", handleRoute);

  if (!window.location.hash) {
    navigate(defaultPath, { replace: true });
    return;
  }

  handleRoute();
}

async function handleRoute() {
  const path = normalizePath(window.location.hash);

  if (path === currentPath) {
    return;
  }

  currentPath = path;

  const view = routes[path];
  if (!view) {
    currentPath = null;
    navigate("login", { replace: true });
    return;
  }

  const { render } = await import("./renderer.js");
  render(view, { navigate });
}

function normalizePath(path) {
  return (
    String(path || "")
      .replace(/^#\/?/, "")
      .replace(/^\//, "") || "login"
  );
}
