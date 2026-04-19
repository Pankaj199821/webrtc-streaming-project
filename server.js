const WebSocket = require('ws');

const wss = new WebSocket.Server({ port: 8080 });

let sender = null;
let receiver = null;

wss.on('connection', (ws) => {
    ws.on('message', (message) => {
        const data = JSON.parse(message);

        if (data.type === 'sender') sender = ws;
        if (data.type === 'receiver') receiver = ws;

        if (ws === sender && receiver) receiver.send(JSON.stringify(data));
        if (ws === receiver && sender) sender.send(JSON.stringify(data));
    });

    ws.on('close', () => {
        sender = null;
        receiver = null;
    });
});

console.log("Server running on port 8080");
