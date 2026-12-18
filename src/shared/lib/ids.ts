// src/shared/lib/ids.ts
// Every element id that markup (commandfor, popovertarget) or a script refers
// to, written once. A misspelt id fails nowhere at run time: a commandfor that
// names no element does nothing, with no error. Named here, it fails the type
// check.
//
// An id names one element in the document. A component that a page may place
// more than once takes its id as a prop, and its parts' ids are built from it,
// so every copy's ids stay unique. Elements a script finds by kind, not one by
// one, carry a class instead.

/** A part of a component instance: the instance's id, then the part's name. */
function part(id: string, name: string): string {
  return `${id}-${name}`;
}

export class Ids {
  private constructor() {}

  // The instances pages place, by the id their triggers and scripts name.
  static readonly dialogDismissible = "dialog-dismissible";
  static readonly dialogPersistent = "dialog-persistent";
  static readonly toast = "toast";
  static readonly lightbox = "lightbox";
  static readonly overlay = "overlay";
  static readonly snippetJs = "snippet-js";
  static readonly snippetShell = "snippet-shell";
  static readonly snippetCss = "snippet-css";
  static readonly draft = "draft";
  static readonly draftStatus = "draft-status";
  static readonly validation = "validation";
  static readonly confirmation = "confirmation";
  static readonly feed = "feed";

  // Seamless pagination: one list per page by design, since it advances the
  // page's own URL, and the fetched pages are read by these same ids.
  static readonly pages = "pages";
  static readonly pageIndicator = "page-indicator";
  static readonly loadMore = "load-more";
  static readonly listEnd = "list-end";

  /** The result page of the loading overlay, by its status. */
  static actionResult(status: "complete" | "error"): string {
    return `state-${status}`;
  }

  // The parts of a component instance, from the instance's id.
  static draftFormPart(id: string, name: "form" | "name" | "email" | "message"): string {
    return part(id, name);
  }
  static draftStatusPart(id: string, name: "count"): string {
    return part(id, name);
  }
  static validationPart(id: string, name: "form" | "success"): string {
    return part(id, name);
  }
  static confirmationPart(id: string, name: "list" | "result" | "submit"): string {
    return part(id, name);
  }
  static overlayPart(id: string, name: "loading" | "cancel" | "success" | "error"): string {
    return part(id, name);
  }
  static runnerPart(id: string, name: "delay" | "result" | "after"): string {
    return part(id, name);
  }
  static lightboxPart(id: string, name: "img"): string {
    return part(id, name);
  }
  static feedPart(
    id: string,
    name: "box" | "list" | "sentinel" | "item-template" | "retry-template" | "end",
  ): string {
    return part(id, name);
  }
}
