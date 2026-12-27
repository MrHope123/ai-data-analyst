// The page's single AiConnect client instance.
// All components read the connection state from AiConnectProvider — this file just creates the client.

import { AiConnect } from '@tensorpass/aiconnect';

export const client = new AiConnect({
  siteKey: import.meta.env.VITE_TENSORPASS_SITE_KEY as string | undefined,
});
