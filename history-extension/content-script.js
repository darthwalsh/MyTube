function getInnerTubeConfig() {
  const ytcfg = window.ytcfg?.data_ || {};
  return {
    apiKey: ytcfg["INNERTUBE_API_KEY"],
    context: ytcfg["INNERTUBE_CONTEXT"],
  };
}

async function fetchHistory(apiKey, context, continuation = null) {
  const body = { context };
  if (continuation) body.continuation = continuation;

  const resp = await fetch(
    `https://youtubei.googleapis.com/youtubei/v1/history/get_watch_history?key=${apiKey}`,
    {
      method: "POST",
      credentials: "include", // send first-party cookies :contentReference[oaicite:2]{index=2}
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }
  );
  return await resp.json();
}

async function scrapeAllHistory() {
  const { apiKey, context } = getInnerTubeConfig();
  let continuation = null;
  const allIds = new Set();

  do {
    const data = await fetchHistory(apiKey, context, continuation);
    data.historyActions.forEach((a) => {
      const videoId = a.content.watchEndpoint.videoId;
      allIds.add(videoId);
    });
    continuation = data.continuationToken;
  } while (continuation);

  return Array.from(allIds);
}
