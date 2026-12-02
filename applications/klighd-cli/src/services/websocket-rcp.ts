// import { ConsoleLogger, IWebSocket, WebSocketMessageReader, WebSocketMessageWriter } from "vscode-ws-jsonrpc";

// class WebSocketMsgPackMessageReader extends WebSocketMessageReader {
//     protected readMessage(message: any): void {
//         if (this.state === 'initial') {
//             this.events.splice(0, 0, { message });
//         } else if (this.state === 'listening') {
//             try {
//                 const data = JSON.parse(message);
//                 this.callback!(data);
//             } catch (err) {
//                 const error: Error = {
//                     name: '' + 400,
//                     message: `Error during message parsing, reason = ${typeof err === 'object' ? (err as any).message : 'unknown'}`
//                 };
//                 this.fireError(error);
//             }
//         }
//     }
// }

// class WebSocketMsgPackMessageWriter extends WebSocketMessageWriter {
//     async write(msg: Message): Promise<void> {
//         try {
//             const content = JSON.stringify(msg);
//             this.socket.send(content);
//         } catch (e) {
//             this.errorCount++;
//             this.fireError(e, msg, this.errorCount);
//         }
//     }
// }

// export function createWebSocketConnection(socket: IWebSocket, logger: Logger): MessageConnection {
//     const messageReader = new WebSocketMsgPackMessageReader(socket);
//     const messageWriter = new WebSocketMsgPackMessageWriter(socket);
//     const connection = createMessageConnection(messageReader, messageWriter, logger);
//     connection.onClose(() => connection.dispose());
//     return connection;
// }

// export function listen(options: { webSocket: WebSocket; logger?: Logger; onConnection: (connection: MessageConnection) => void }) {
//     const { webSocket, onConnection } = options;
//     const logger = options.logger ?? new ConsoleLogger();
//     const createConnection = () => {
//         const socket = toSocket(webSocket);
//         const connection = createWebSocketConnection(socket, logger);
//         onConnection(connection);
//     };
//     if (webSocket.readyState === WebSocket.OPEN) {
//         createConnection();
//     } else {
//         webSocket.onopen = createConnection;
//     }
// }
