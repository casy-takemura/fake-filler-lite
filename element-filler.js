/* eslint-disable no-unused-vars */

class ElementFiller {
  constructor(options) {
    this.options = options;
    this.generator = new DataGenerator();
    this.previousPassword = null;
    this.previousEmail = null;
    this.previousFirstName = null;
    this.previousLastName = null;
  }

  // --- Public fill methods ---

  fillInputElement(element) {
    if (this._shouldIgnoreElement(element)) return;

    const fieldType = this._detectFieldType(element);

    if (this._isConfirmationField(element)) {
      if (fieldType === "password" && this.previousPassword) {
        this._setValue(element, this.previousPassword);
        return;
      }
      if (fieldType === "email" && this.previousEmail) {
        this._setValue(element, this.previousEmail);
        return;
      }
    }

    let value;

    switch (fieldType) {
      case "email":
        value = this.generator.email();
        this.previousEmail = value;
        break;
      case "password":
        value = this.options.defaultPassword;
        this.previousPassword = value;
        break;
      case "telephone":
        value = this.generator.phoneNumber();
        break;
      case "number": {
        const min = parseFloat(element.min) || 1;
        const max = parseFloat(element.max) || 100;
        value = String(this.generator.randomNumber(Math.ceil(min), Math.floor(max)));
        break;
      }
      case "date":
        value = this.generator.date(element.min, element.max);
        break;
      case "month":
        value = this.generator.month();
        break;
      case "week":
        value = this.generator.week();
        break;
      case "time":
        value = this.generator.time();
        break;
      case "url":
        value = this.generator.website();
        break;
      case "color":
        value = this.generator.color();
        break;
      case "firstName":
        value = this.generator.firstName();
        this.previousFirstName = value;
        break;
      case "lastName":
        value = this.generator.lastName();
        this.previousLastName = value;
        break;
      case "fullName":
        value = (this.previousLastName || this.generator.lastName()) +
          " " + (this.previousFirstName || this.generator.firstName());
        break;
      case "username":
        value = this.generator.username();
        break;
      case "organization":
        value = this.generator.organizationName();
        break;
      case "address":
        value = this.generator.address();
        break;
      case "city":
        value = this.generator.city();
        break;
      case "state":
        value = this.generator.state();
        break;
      case "zipCode":
        value = this.generator.zipCode();
        break;
      case "country":
        value = this.generator.country();
        break;
      case "age":
        value = String(this.generator.age());
        break;
      case "title":
        value = this.generator.title();
        break;
      case "paragraph":
        value = this.generator.paragraph(3);
        break;
      case "checkbox":
        element.checked = Math.random() > 0.5;
        this._dispatchEvents(element, true);
        return;
      case "radio":
        this._fillRadioElement(element);
        return;
      default:
        value = this.generator.words(
          2 + Math.floor(Math.random() * 3),
          this.options.maxTextLength
        );
        break;
    }

    if (value !== undefined) {
      this._setValue(element, value);
    }
  }

  fillTextAreaElement(element) {
    if (this._shouldIgnoreElement(element)) return;
    const value = this.generator.paragraph(2 + Math.floor(Math.random() * 3));
    this._setValue(element, value);
  }

  fillSelectElement(element) {
    if (this._shouldIgnoreElement(element)) return;

    const options = Array.from(element.options).filter(function (opt) {
      return !opt.disabled;
    });
    if (options.length === 0) return;

    let startIndex = 0;
    const firstOpt = options[0];
    if (
      firstOpt.value === "" ||
      /^(select|choose|pick|please|--|-$)/i.test(firstOpt.text.trim())
    ) {
      startIndex = 1;
    }

    if (startIndex >= options.length) {
      startIndex = 0;
    }

    if (element.multiple) {
      const count = 1 + Math.floor(Math.random() * Math.floor(options.length / 2));
      const shuffled = options.slice(startIndex).sort(function () {
        return Math.random() - 0.5;
      });
      shuffled.slice(0, count).forEach(function (opt) {
        opt.selected = true;
      });
    } else {
      const validOptions = options.slice(startIndex);
      if (validOptions.length > 0) {
        const randomIndex = Math.floor(Math.random() * validOptions.length);
        element.selectedIndex = Array.from(element.options).indexOf(validOptions[randomIndex]);
      }
    }

    this._dispatchEvents(element, false);
  }

  fillContentEditableElement(element) {
    const text = this.generator.paragraph(2 + Math.floor(Math.random() * 2));
    element.textContent = text;
    this._dispatchEvents(element, false);
  }

  // --- Private helpers ---

  _shouldIgnoreElement(element) {
    const type = (element.type || "").toLowerCase();

    const skipTypes = ["button", "submit", "reset", "file", "image", "hidden"];
    if (skipTypes.indexOf(type) !== -1) return true;

    if (this.options.ignoreHiddenFields && !this._isElementVisible(element)) {
      return true;
    }

    if (this.options.ignoreFieldsWithContent) {
      const tagName = element.tagName.toLowerCase();
      if (tagName === "select") {
        if (element.selectedIndex > 0) return true;
      } else if (element.value && element.value.trim() !== "") {
        return true;
      }
    }

    const elementName = this._getElementName(element);
    const ignoredList = this.options.ignoredFields
      .split(",")
      .map(function (s) { return s.trim().toLowerCase(); })
      .filter(Boolean);

    for (let i = 0; i < ignoredList.length; i++) {
      if (elementName.includes(ignoredList[i])) return true;
    }

    return false;
  }

  _isElementVisible(element) {
    if (element.offsetParent === null && element.offsetWidth === 0 && element.offsetHeight === 0) {
      return false;
    }
    const style = window.getComputedStyle(element);
    return style.display !== "none" && style.visibility !== "hidden" && style.opacity !== "0";
  }

  _getElementName(element) {
    let name = "";

    if (element.name) name += " " + element.name;
    if (element.id) name += " " + element.id;
    if (element.className && typeof element.className === "string") {
      name += " " + element.className;
    }
    if (element.placeholder) name += " " + element.placeholder;

    if (element.id) {
      const labels = document.querySelectorAll('label[for="' + CSS.escape(element.id) + '"]');
      labels.forEach(function (label) {
        name += " " + label.textContent;
      });
    }

    const parentLabel = element.closest("label");
    if (parentLabel) {
      name += " " + parentLabel.textContent;
    }

    const ariaLabel = element.getAttribute("aria-label");
    if (ariaLabel) name += " " + ariaLabel;

    const ariaLabelledBy = element.getAttribute("aria-labelledby");
    if (ariaLabelledBy) {
      const labelEl = document.getElementById(ariaLabelledBy);
      if (labelEl) name += " " + labelEl.textContent;
    }

    return name.toLowerCase().replace(/\s+/g, " ").trim();
  }

  _detectFieldType(element) {
    const type = (element.type || "text").toLowerCase();
    const name = this._getElementName(element);

    const directTypeMap = {
      email: "email",
      password: "password",
      tel: "telephone",
      number: "number",
      date: "date",
      "datetime-local": "date",
      month: "month",
      week: "week",
      time: "time",
      url: "url",
      color: "color",
      range: "number",
      checkbox: "checkbox",
      radio: "radio"
    };

    if (directTypeMap[type]) return directTypeMap[type];

    const patterns = [
      { match: /e[-_]?mail/, type: "email" },
      { match: /phone|tel(?:ephone)?|mobile|fax|cell/, type: "telephone" },
      { match: /first[-_]?name|given[-_]?name|fname/, type: "firstName" },
      { match: /last[-_]?name|sur[-_]?name|family[-_]?name|lname/, type: "lastName" },
      { match: /full[-_]?name|your[-_]?name|\bname\b/, type: "fullName" },
      { match: /user[-_]?name|login|account[-_]?name/, type: "username" },
      { match: /pass[-_]?word|pwd/, type: "password" },
      { match: /company|org(?:anization)?|business|employer/, type: "organization" },
      { match: /city|town/, type: "city" },
      { match: /state|province|region/, type: "state" },
      { match: /zip|postal/, type: "zipCode" },
      { match: /country/, type: "country" },
      { match: /address|street|addr/, type: "address" },
      { match: /url|website|homepage|blog/, type: "url" },
      { match: /date|birth|dob/, type: "date" },
      { match: /\bage\b/, type: "age" },
      { match: /colo(?:u)?r/, type: "color" },
      { match: /title|prefix|salut/, type: "title" },
      { match: /message|comment|note|desc|bio|about|summary|content/, type: "paragraph" }
    ];

    for (let i = 0; i < patterns.length; i++) {
      if (patterns[i].match.test(name)) return patterns[i].type;
    }

    return "text";
  }

  _isConfirmationField(element) {
    const name = this._getElementName(element);
    const confirmPatterns = this.options.confirmFields
      .split(",")
      .map(function (s) { return s.trim().toLowerCase(); })
      .filter(Boolean);

    for (let i = 0; i < confirmPatterns.length; i++) {
      if (name.includes(confirmPatterns[i])) return true;
    }
    return false;
  }

  _fillRadioElement(element) {
    const name = element.name;
    if (!name) {
      element.checked = true;
      this._dispatchEvents(element, true);
      return;
    }

    const radios = document.querySelectorAll(
      'input[type="radio"][name="' + CSS.escape(name) + '"]'
    );
    const enabledRadios = Array.from(radios).filter(function (r) { return !r.disabled; });
    if (enabledRadios.length === 0) return;

    const anyChecked = enabledRadios.some(function (r) { return r.checked; });
    if (anyChecked) return;

    const randomIndex = Math.floor(Math.random() * enabledRadios.length);
    enabledRadios[randomIndex].checked = true;
    this._dispatchEvents(enabledRadios[randomIndex], true);
  }

  _setValue(element, value) {
    const nativeInputValueSetter = Object.getOwnPropertyDescriptor(
      window.HTMLInputElement.prototype, "value"
    );
    const nativeTextareaValueSetter = Object.getOwnPropertyDescriptor(
      window.HTMLTextAreaElement.prototype, "value"
    );

    const tagName = element.tagName.toLowerCase();
    if (tagName === "textarea" && nativeTextareaValueSetter && nativeTextareaValueSetter.set) {
      nativeTextareaValueSetter.set.call(element, value);
    } else if (nativeInputValueSetter && nativeInputValueSetter.set) {
      nativeInputValueSetter.set.call(element, value);
    } else {
      element.value = value;
    }

    this._dispatchEvents(element, false);
  }

  _dispatchEvents(element, isClick) {
    element.dispatchEvent(new Event("focus", { bubbles: true }));

    if (isClick) {
      element.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    }

    element.dispatchEvent(new InputEvent("input", { bubbles: true, cancelable: true }));
    element.dispatchEvent(new Event("change", { bubbles: true, cancelable: true }));
    element.dispatchEvent(new Event("blur", { bubbles: true }));
  }
}
