document.getElementById("download").addEventListener("click", async () => {
  const { lastHistory } = await chrome.storage.local.get("lastHistory");
  const blob = new Blob([JSON.stringify(lastHistory)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  chrome.downloads.download({ url, filename: "watch-history.json" });
});

