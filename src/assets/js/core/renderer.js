const viewSlot = document.getElementById("view-slot");
let currentCleanup = [];

export function render(view, context = {}) {
  if (!viewSlot || !view) {
    return;
  }

  cleanupCurrentView();
  viewSlot.innerHTML = view.template;
  document.title = view.title ? `UCIAM - ${view.title}` : "UCIAM Login";

  if (typeof view.init === "function") {
    const destroy = view.init({
      root: viewSlot,
      ...context,
      onCleanup(cleanup) {
        if (typeof cleanup === "function") {
          currentCleanup.push(cleanup);
        }
      },
    });

    if (typeof destroy === "function") {
      currentCleanup.push(destroy);
    }
  }
}

function cleanupCurrentView() {
  currentCleanup.forEach((cleanup) => cleanup());
  currentCleanup = [];
}
