import "@hotwired/turbo";
import { Application } from "@hotwired/stimulus";
import ModalController from "./controllers/modal_controller.js";

window.Stimulus = Application.start();
Stimulus.register("modal", ModalController);
