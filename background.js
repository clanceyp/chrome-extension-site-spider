
// Initialize default settings on install
const defaultSettings = [
  {
    "title": "Extension Settings",
    "id": "section-0",
    "data": [
      {
        "help": "Request type HEAD is faster but some servers may have problems with this. Set to GET if your having trouble.",
        "options": [{"value": "GET"}, {"value": "HEAD"}],
        "label": "Request type",
        "value": "GET",
        "type": "select",
        "id": "preferredRequestType",
        "name": "preferredRequestType"
      },
      {
        "help": "Find content in the HTML markup (like a className or metadata) - method must be GET.",
        "depends": {
          "id": "preferredRequestType",
          "value": "GET"
        },
        "value": "",
        "label": "Content to find",
        "type": "textarea",
        "id": "searchTerms",
        "name": "searchTerms"
      },
      {
        "help": "Add URLs or parts of URLs you don't want to validate, e.g. 'logout'",
        "value": "logout",
        "label": "URLs to ignore (line separated list)",
        "type": "textarea",
        "id": "ignoreList",
        "name": "ignoreList"
      },
      {
        "help": "Lower number is slower, but better usually results",
        "value": 6,
        "max": 16,
        "min": 1,
        "label": "Concurrent requests",
        "type": "range",
        "id": "concurrentRequests",
        "name": "concurrentRequests"
      },
      {
        "help": "Site Spider will ignore hash differences in URLs to prevent the same URL being validated multiple times. Turn this off for if your site is using hashbangs.",
        "value": "true",
        "label": "Ignore hash in URLs",
        "type": "checkbox",
        "name": "ignoreHash",
        "id": "input-6"
      }
    ]
  }
];

chrome.runtime.onInstalled.addListener(async (details) => {
    if (details.reason === "install") {
        console.log("Site Spider: Installing default settings");
        await chrome.storage.local.set({ "settings": JSON.stringify(defaultSettings) });
    }
});

// add the version to the action title, titles set via setTitle reset on browser restart so also run on startup
function setActionTitle() {
    const { version, action } = chrome.runtime.getManifest();
    chrome.action.setTitle({ title: `${ action.default_title } v${ version }` });
}

chrome.runtime.onInstalled.addListener(setActionTitle);
chrome.runtime.onStartup.addListener(setActionTitle);

function run(currentTab) {
    chrome.scripting.executeScript({
        files : [ "inject-script.js" ],
        target: {
            tabId: currentTab.id
        }
    });
    chrome.scripting.insertCSS({
        files : [ "inject-css.css" ],
        target: {
            tabId: currentTab.id
        }
    });
}

chrome.action.onClicked.addListener(run);
