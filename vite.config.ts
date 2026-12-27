// Vite config: React plugin only. The MCP server runs separately in ai-data-analyst-mcp.
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
});
