import { useState } from "react";
import { ApiError } from "../api/client";

type Props = {
  closeDialog: () => void,
  onConfirm: (password: string) => Promise<void>,
};

export function DeleteAccountDialog({ closeDialog, onConfirm }: Props) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  async function handleSubmit() {
    if (!confirm("All projects will be deleted, this cannot be undone.")) return;
    
    setDeleting(true);
    setError(null);

    try {
      await onConfirm(password);
    } catch (e) {
      if (e instanceof ApiError) {
        if (e.status === 403) setError(`wrong password`);
        else if (e.status === 429) setError(`too many attempts, try again after 30 minutes`);
        else {
          setError(`Oops, something went wrong.`);
        }
      } else {
        setError(`Oops, something went wrong.`);
      }
    } finally {
      setDeleting(false);
    }
  }

  return (
    <div style={{
      position: 'fixed',
      inset: 0,                          // top/right/bottom/left all 0 = covers the whole viewport
      background: 'rgba(0, 0, 0, 0.5)',  // dim layer
      display: 'flex',
      alignItems: 'center',              // centre vertically
      justifyContent: 'center',          // centre horizontally
      zIndex: 1000,
    }}>
      <div style={{
        background: 'white',
        borderRadius: 10,
        padding: 20,
        width: 280,
        display: 'flex',
        flexDirection: 'column',           // stack the children vertically
        gap: 10,                           // space between them
        }}
        > Delete Account?
        <input
          value={password}
          onChange={e => setPassword(e.target.value)}
          placeholder="Password"
          aria-label="Password"
          type="password"
          style={{
            border: '1px solid #ddd', borderRadius: 6,
            padding: '8px 10px', fontSize: 13, outline: 'none',
          }}
        />

        {error && (
          <span style={{ fontSize: 12, color: '#d33' }}>{error}</span>
        )}

        <button
          onClick={handleSubmit}
          disabled={deleting || password === ''}
          style={{
            padding: '8px 0', borderRadius: 6,
            border: 'none',
            background: deleting || password === '' ? '#ccc' : '#222',
            color: 'white',
            cursor: deleting || password === '' ? 'default' : 'pointer',
            fontSize: 13, fontWeight: 600,
          }}
        >
          {deleting ? 'Account is being deleted...' : 'Delete my account'}
        </button>

        <button
          onClick={closeDialog}
          disabled={deleting}
          style={{
            padding: '8px 0', borderRadius: 6,
            border: 'none',
            background: deleting ? '#ccc' : '#cd5959',
            color: 'white',
            cursor: deleting ? 'default' : 'pointer',
            fontSize: 13, fontWeight: 600,
          }}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}