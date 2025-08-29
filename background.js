chrome.action.onClicked.addListener((tab) => {
    chrome.scripting.executeScript({
      target: { tabId: tab.id },
      function: triggerLabExtraction
    });
  });
  
  function triggerLabExtraction() {
    const event = new CustomEvent('extractLabResults');
    document.dispatchEvent(event);
  }