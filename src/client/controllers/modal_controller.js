import { Controller } from "@hotwired/stimulus";

export default class extends Controller {
  connect() {
    document.body.classList.add("modal-open");
  }

  disconnect() {
    document.body.classList.remove("modal-open");
  }

  close() {
    // Replace modal root with an empty outlet.
    this.element.outerHTML = `<div id="modal"></div>`;
  }

  onKeydown(e) {
    if (e.key === "Escape") this.close();
  }
}
