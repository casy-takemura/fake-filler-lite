/* global FormFiller */

(function () {
  "use strict";

  let lastRightClickedElement = null;

  document.addEventListener("mousedown", function (event) {
    if (event.button === 2) {
      lastRightClickedElement = event.target;
    }
  });

  chrome.runtime.onMessage.addListener(function (message) {
    const filler = new FormFiller();
    const target = lastRightClickedElement || document.activeElement;

    switch (message.type) {
      case "fillAllInputs":
        filler.fillAllInputs();
        break;
      case "fillThisForm":
        filler.fillThisForm(target);
        break;
      case "fillThisInput":
        filler.fillThisInput(target);
        break;
    }
  });
})();
