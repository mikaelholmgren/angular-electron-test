import { contextBridge } from 'electron';

// Expose safe, minimal APIs to the renderer if/when needed
contextBridge.exposeInMainWorld('electronAPI', {
  // define APIs here in the future
});
