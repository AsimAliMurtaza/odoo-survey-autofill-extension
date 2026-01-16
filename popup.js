// popup.js
const modes = {
  'random': 'random',
  'vhigh': 0,
  'high': 1, 
  'med': 2,   
  'low': 3,    
  'destructive': 4
};

Object.keys(modes).forEach(id => {
  document.getElementById(id).addEventListener('click', () => {
    chrome.tabs.query({active: true, currentWindow: true}, (tabs) => {
      chrome.tabs.sendMessage(tabs[0].id, {
        action: "fill", 
        mode: modes[id]
      });
    });
  });
});