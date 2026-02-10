var CONTENT_SCRIPTS = [
  "dummy-data.js",
  "data-generator.js",
  "element-filler.js",
  "form-filler.js",
  "content.js"
];

function sendMessageToTab(tabId, message, options) {
  chrome.tabs.sendMessage(tabId, message, options).catch(function () {
    chrome.scripting.executeScript({
      target: { tabId: tabId, allFrames: true },
      files: CONTENT_SCRIPTS
    }).then(function () {
      chrome.tabs.sendMessage(tabId, message, options).catch(function () {});
    }).catch(function () {});
  });
}

chrome.runtime.onInstalled.addListener(function () {
  chrome.contextMenus.create({
    id: "fake-filler-all",
    title: "Fill all inputs on page",
    contexts: ["page", "editable"]
  });
  chrome.contextMenus.create({
    id: "fake-filler-form",
    title: "Fill this form",
    contexts: ["editable"]
  });
  chrome.contextMenus.create({
    id: "fake-filler-input",
    title: "Fill this input",
    contexts: ["editable"]
  });
});

chrome.contextMenus.onClicked.addListener(function (info, tab) {
  if (!tab || !tab.id) return;

  var messageMap = {
    "fake-filler-all": "fillAllInputs",
    "fake-filler-form": "fillThisForm",
    "fake-filler-input": "fillThisInput"
  };

  var messageType = messageMap[info.menuItemId];
  if (!messageType) return;

  if (messageType === "fillAllInputs") {
    sendMessageToTab(tab.id, { type: messageType });
  } else {
    sendMessageToTab(tab.id, { type: messageType }, { frameId: info.frameId });
  }
});

chrome.commands.onCommand.addListener(function (command) {
  chrome.tabs.query({ active: true, lastFocusedWindow: true }, function (tabs) {
    if (!tabs[0] || !tabs[0].id) return;

    var commandMap = {
      fill_all_inputs: "fillAllInputs",
      fill_this_form: "fillThisForm",
      fill_this_input: "fillThisInput"
    };

    var messageType = commandMap[command];
    if (messageType) {
      sendMessageToTab(tabs[0].id, { type: messageType });
    }
  });
});

chrome.action.onClicked.addListener(function (tab) {
  if (!tab || !tab.id) return;
  sendMessageToTab(tab.id, { type: "fillAllInputs" });
});
