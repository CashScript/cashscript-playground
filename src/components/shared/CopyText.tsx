import React, { useState } from 'react';
import { Card, Badge } from 'react-bootstrap';

interface Props {
  children: string;
}

const CopyText: React.FC<Props> = ({ children }) => {
  const [copyStatus, setCopyStatus] = useState<'copied' | 'failed' | null>(null);

  const copyWithTimeout = async () => {
    // navigator.clipboard only exists in secure contexts (https or localhost),
    // so copying fails when the dev server is opened over a LAN address
    try {
      await navigator.clipboard.writeText(children);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('failed');
    }
    setTimeout(() => {
      setCopyStatus(null);
    }, 1000);
  };

  return (
    <>
      <Card.Text onClick={copyWithTimeout} style={{ cursor: 'pointer' }}>
        {children}
        {copyStatus && (
          <Badge
            style={{ marginLeft: '0.5rem', padding: '5px 10px' }}
            pill
            bg={copyStatus === 'copied' ? 'success' : 'danger'}
          >
            {copyStatus === 'copied' ? 'Copied!' : 'Copy failed'}
          </Badge>
        )}
      </Card.Text>
    </>
  );
};

export default CopyText;
