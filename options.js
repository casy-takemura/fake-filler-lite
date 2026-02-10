/* global chrome */

(function () {
  "use strict";

  var DEFAULT_OPTIONS = {
    ignoredFields: "captcha,search,otp,2fa",
    confirmFields: "confirm,repeat,retype,re-enter,verify",
    ignoreHiddenFields: true,
    ignoreFieldsWithContent: false,
    defaultPassword: "Pa$$w0rd!",
    maxTextLength: 20
  };

  document.addEventListener("DOMContentLoaded", function () {
    loadOptions();

    document.getElementById("settings-form").addEventListener("submit", function (e) {
      e.preventDefault();
      saveOptions();
    });
  });

  function loadOptions() {
    chrome.storage.local.get("options", function (result) {
      var options = Object.assign({}, DEFAULT_OPTIONS, result.options || {});
      document.getElementById("ignored-fields").value = options.ignoredFields;
      document.getElementById("confirm-fields").value = options.confirmFields;
      document.getElementById("ignore-hidden").checked = options.ignoreHiddenFields;
      document.getElementById("ignore-with-content").checked = options.ignoreFieldsWithContent;
      document.getElementById("default-password").value = options.defaultPassword;
      document.getElementById("max-text-length").value = options.maxTextLength;
    });
  }

  function saveOptions() {
    var options = {
      ignoredFields: document.getElementById("ignored-fields").value,
      confirmFields: document.getElementById("confirm-fields").value,
      ignoreHiddenFields: document.getElementById("ignore-hidden").checked,
      ignoreFieldsWithContent: document.getElementById("ignore-with-content").checked,
      defaultPassword: document.getElementById("default-password").value,
      maxTextLength: parseInt(document.getElementById("max-text-length").value, 10) || 20
    };

    chrome.storage.local.set({ options: options }, function () {
      var status = document.getElementById("save-status");
      status.textContent = "Settings saved!";
      status.classList.add("visible");
      setTimeout(function () {
        status.classList.remove("visible");
      }, 2000);
    });
  }
})();
