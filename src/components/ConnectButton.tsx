// ConnectButton shows the current AI connection state and gives the visitor the next step.
// It covers every state the AiConnect client can be in.

import { useAiConnect } from '@tensorpass/aiconnect-react';
import { WEB_ACCOUNT_NAMES } from '@tensorpass/aiconnect';
import { client } from '../aiConnect.ts';
import './ConnectButton.css';

export default function ConnectButton() {
  const state = useAiConnect();

  return (
    // One status region so a screen reader announces every state change.
    <div role="status" className="connect-status">
      {state.status === 'checking' && (
        <p>Looking for AI Wallet…</p>
      )}

      {state.status === 'noWallet' && (
        <>
          <p>
            <a href={client.installUrl} target="_blank" rel="noreferrer">
              Add AI Wallet
            </a>{' '}
            to your browser and reload, or sign in here.
          </p>
          {state.signInFailure && (
            <p className="connect-error">
              Sign in failed: {state.signInFailure.message}
            </p>
          )}
          <div className="connect-row">
            {client.webAccounts.map((account) => (
              <button key={account} type="button" onClick={() => client.signIn(account)}>
                Sign in with {WEB_ACCOUNT_NAMES[account]}
              </button>
            ))}
          </div>
        </>
      )}

      {state.status === 'signingIn' && (
        <p>
          Finish signing in to {WEB_ACCOUNT_NAMES[state.account]} in its window.{' '}
          <button type="button" onClick={() => client.cancelSignIn()}>Cancel</button>
        </p>
      )}

      {state.status === 'connecting' && (
        <p>Approve this site in the AI Wallet window.</p>
      )}

      {state.status === 'connected' && (
        <p>
          Connected with {state.providerName}.{' '}
          <button type="button" onClick={() => client.disconnect()}>Disconnect</button>
        </p>
      )}

      {(state.status === 'error' || state.status === 'disconnected') && (
        <p>
          {state.status === 'error' ? state.message : 'Connect your AI to analyse your data.'}{' '}
          <button type="button" onClick={() => client.connect()}>Connect your AI</button>
        </p>
      )}
    </div>
  );
}
