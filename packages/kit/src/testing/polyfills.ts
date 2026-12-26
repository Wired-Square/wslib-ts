/**
 * What jsdom lacks that `Dialog`, `Menu`, `Popover`, `Pulse` and `Toasts` stand
 * on, with no test lifecycle; nothing without a DOM.
 */
const shown = new WeakSet<HTMLElement>();

function toggle(panel: HTMLElement, newState: "open" | "closed") {
  const before = Object.assign(new Event("beforetoggle", { cancelable: true }), { newState });
  if (!panel.dispatchEvent(before)) return;
  if (newState === "open") shown.add(panel);
  else shown.delete(panel);
  // jsdom's stylesheet hides every `[popover]`, never matching `:popover-open`, and focus skips what is hidden.
  panel.style.display = newState === "open" ? "block" : "";
  panel.dispatchEvent(Object.assign(new Event("toggle"), { newState }));
}

function shim() {
  window.matchMedia = (query) => ({ matches: false, media: query }) as MediaQueryList;

  HTMLDialogElement.prototype.showModal = function () {
    this.open = true;
  };
  HTMLDialogElement.prototype.close = function () {
    this.open = false;
  };

  HTMLElement.prototype.showPopover = function () {
    if (!shown.has(this)) toggle(this, "open");
  };
  HTMLElement.prototype.hidePopover = function () {
    if (shown.has(this)) toggle(this, "closed");
  };
  HTMLElement.prototype.togglePopover = function (force?: boolean) {
    const open = force ?? !shown.has(this);
    if (open) this.showPopover();
    else this.hidePopover();
    return open;
  };

  document.addEventListener("click", (e) => {
    const id = (e.target as Element).closest("[popovertarget]")?.getAttribute("popovertarget");
    const panel = id ? document.getElementById(id) : null;
    if (panel) toggle(panel, shown.has(panel) ? "closed" : "open");
  });
}

if (typeof window !== "undefined") shim();
