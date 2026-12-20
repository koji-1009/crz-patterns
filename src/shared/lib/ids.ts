// src/shared/lib/ids.ts
// The ids that command / commandfor and popovertarget name, written once.
// A commandfor that names no element does nothing, with no error: named here,
// a misspelt target fails the type check. The browser resolves these across
// the whole document, so each must be unique on its page.
export class Ids {
  private constructor() {}

  static readonly dialogDismissible = "dialog-dismissible";
  static readonly dialogPersistent = "dialog-persistent";
  static readonly toast = "toast";
  static readonly lightbox = "lightbox";
  static readonly overlay = "overlay";
  static readonly snippetJs = "snippet-js";
  static readonly snippetShell = "snippet-shell";
  static readonly snippetCss = "snippet-css";
}
