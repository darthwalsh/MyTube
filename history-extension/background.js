// chrome.runtime.onInstalled.addListener(() => {
//   // schedule daily at 2 AM
//   chrome.alarms.create('dailyHistory', { when: Date.now(), periodInMinutes: 24*60 });
// });

// chrome.alarms.onAlarm.addListener(async (alarm) => {
//   if (alarm.name !== 'dailyHistory') return;
//   const videoIds = await chrome.scripting.executeScript({
//     target: { tabId: /* any YouTube tab or use offscreen document */ },
//     func: scrapeAllHistory
//   });
//   await chrome.storage.local.set({ lastHistory: videoIds[0] });
// });


// TODO doesn't work because onClicked: "This event will not fire if the action has a popup."
chrome.action.onClicked.addListener(async (tab) => {
  const videoIds = await chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: scrapeAllHistory
  });
  await chrome.storage.local.set({ lastHistory: videoIds[0] });
});
