"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const electron_1 = require("electron");
// Expose safe, minimal APIs to the renderer if/when needed
electron_1.contextBridge.exposeInMainWorld('electronAPI', {
// define APIs here in the future
});
