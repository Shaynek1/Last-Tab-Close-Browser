chrome.tabs.onRemoved.addListener((tabId, removeInfo) => {
	// Get count of all tabs in all normal browser windows
	chrome.tabs.query({ windowType: 'normal' }, function(tabs) {
		if (tabs.length == 1) {
			chrome.tabs.query({ active: true }, function(activeTabs) {
				console.log(`Last tab name: ${activeTabs[0].title}`);
				if (activeTabs[0].title == "Speed Dial" || activeTabs[0].title == "") {
					chrome.windows.getCurrent(function(window) {
						chrome.windows.remove(window.id);
					});
				}
			});
		}
	});
});