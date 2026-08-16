const cp = require('child_process');

console.log("Starting Edge headlessly...");
const edgeProcess = cp.spawn('C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe', [
  '--headless',
  '--remote-debugging-port=9222',
  '--disable-gpu',
  'http://localhost:8080/'
]);

edgeProcess.on('error', (err) => {
  console.error("Failed to start Edge:", err);
});

setTimeout(async () => {
  try {
    console.log("Fetching debug targets...");
    const res = await fetch('http://127.0.0.1:9222/json/list');
    const targets = await res.json();
    console.log("Targets found:", targets.length);
    const pageTarget = targets.find(t => t.type === 'page');
    
    if (!pageTarget) {
      console.error("No active page target found!");
      edgeProcess.kill();
      process.exit(1);
    }
    
    const wsUrl = pageTarget.webSocketDebuggerUrl;
    console.log("Connecting to WebSocket:", wsUrl);
    
    const ws = new WebSocket(wsUrl);
    
    ws.onopen = () => {
      console.log("Connected to Chrome DevTools Protocol.");
      ws.send(JSON.stringify({ id: 1, method: 'Runtime.enable' }));
      ws.send(JSON.stringify({ id: 2, method: 'Log.enable' }));
      ws.send(JSON.stringify({ id: 3, method: 'Network.enable' }));
    };
    
    ws.onmessage = (event) => {
      const msg = JSON.parse(event.data);
      if (msg.method === 'Runtime.consoleAPICalled') {
        const type = msg.params.type;
        const args = msg.params.args.map(a => a.value || JSON.stringify(a)).join(' ');
        console.log(`[CONSOLE ${type.toUpperCase()}]`, args);
      } else if (msg.method === 'Runtime.exceptionThrown') {
        const details = msg.params.exceptionDetails;
        console.error(`[EXCEPTION]`, details.exception ? (details.exception.description || details.exception.value) : details.text);
      } else if (msg.method === 'Log.entryAdded') {
        console.log(`[LOG ${msg.params.entry.level.toUpperCase()}]`, msg.params.entry.text);
      } else if (msg.method === 'Network.responseReceived') {
        const response = msg.params.response;
        if (response.status >= 400) {
          console.error(`[HTTP ERROR ${response.status}]`, response.url);
        } else {
          console.log(`[HTTP ${response.status}]`, response.url);
        }
      }
    };
    
    ws.onerror = (err) => {
      console.error("WebSocket error:", err);
    };
    
    ws.onclose = () => {
      console.log("WebSocket closed.");
    };
    
  } catch (err) {
    console.error("Error during diagnostics:", err);
  }
}, 3000);

// Let the diagnostics run for 10 seconds, then clean up
setTimeout(() => {
  console.log("Diagnostics finished. Cleaning up...");
  edgeProcess.kill();
  process.exit(0);
}, 10000);
