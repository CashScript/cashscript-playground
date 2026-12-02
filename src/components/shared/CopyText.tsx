import React, { useState } from 'react'
import { Card, Badge } from 'react-bootstrap'

interface Props {
  children: string
}

// navigator.clipboard only exists in secure contexts (https or localhost), so fall
// back to the legacy execCommand approach, e.g. when testing over a LAN address.
const copyToClipboard = async (text: string): Promise<boolean> => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      return document.execCommand('copy');
    } catch {
      return false;
    } finally {
      document.body.removeChild(textarea);
    }
  }
};

const CopyText: React.FC<Props> = ({ children }) => {
  const [copyStatus, setCopyStatus] = useState<'copied' | 'failed' | null>(null);

  const copyWithTimeout = async () => {
    const success = await copyToClipboard(children);
    setCopyStatus(success ? 'copied' : 'failed');
    setTimeout(() => {
      setCopyStatus(null);
    }, 1000);
  };

  return (
    <>
      <Card.Text
        onClick={copyWithTimeout}
        style={{ cursor: 'pointer' }}
      >
        {children}
        { copyStatus && (
          <Badge style={{ marginLeft: '0.5rem', padding: "5px 10px" }} pill bg={copyStatus === 'copied' ? 'success' : 'danger'}>
            {copyStatus === 'copied' ? 'Copied!' : 'Copy failed'}
          </Badge>
        )}
      </Card.Text>
    </>
  );
}

export default CopyText
