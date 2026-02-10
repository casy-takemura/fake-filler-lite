/* eslint-disable no-unused-vars */

const DEFAULT_OPTIONS = {
  ignoredFields: "captcha,search,otp,2fa",
  confirmFields: "confirm,repeat,retype,re-enter,verify",
  ignoreHiddenFields: true,
  ignoreFieldsWithContent: false,
  defaultPassword: "Pa$$w0rd!",
  maxTextLength: 20
};

class FormFiller {
  async fillAllInputs() {
    const options = await this._getOptions();
    const filler = new ElementFiller(options);
    this._fillAllElements(document, filler);
  }

  async fillThisForm(targetElement) {
    const options = await this._getOptions();
    const filler = new ElementFiller(options);
    const form = targetElement ? targetElement.closest("form") : null;
    if (form) {
      this._fillAllElements(form, filler);
    } else {
      this._fillAllElements(document, filler);
    }
  }

  async fillThisInput(targetElement) {
    if (!targetElement) return;
    const options = await this._getOptions();
    const filler = new ElementFiller(options);

    const tagName = targetElement.tagName.toLowerCase();
    if (tagName === "input") {
      filler.fillInputElement(targetElement);
    } else if (tagName === "textarea") {
      filler.fillTextAreaElement(targetElement);
    } else if (tagName === "select") {
      filler.fillSelectElement(targetElement);
    } else if (targetElement.isContentEditable) {
      filler.fillContentEditableElement(targetElement);
    }
  }

  _fillAllElements(container, filler) {
    const selector = [
      "input:not([disabled]):not([readonly])",
      "textarea:not([disabled]):not([readonly])",
      "select:not([disabled])",
      "[contenteditable='true']",
      "[contenteditable='']"
    ].join(", ");

    const elements = container.querySelectorAll(selector);
    const processedRadioGroups = new Set();

    elements.forEach(function (element) {
      const tagName = element.tagName.toLowerCase();

      if (tagName === "input") {
        const type = (element.type || "").toLowerCase();
        if (type === "radio" && element.name) {
          if (processedRadioGroups.has(element.name)) return;
          processedRadioGroups.add(element.name);
        }
        filler.fillInputElement(element);
      } else if (tagName === "textarea") {
        filler.fillTextAreaElement(element);
      } else if (tagName === "select") {
        filler.fillSelectElement(element);
      } else if (element.isContentEditable) {
        filler.fillContentEditableElement(element);
      }
    });
  }

  _getOptions() {
    return new Promise(function (resolve) {
      chrome.storage.local.get("options", function (result) {
        resolve(Object.assign({}, DEFAULT_OPTIONS, result.options || {}));
      });
    });
  }
}
