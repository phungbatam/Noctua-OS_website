import { useRef, useState, useCallback } from 'react';
import './CodeBlock.css';

export default function CodeBlock({ children, copy = true, compact = false, className = '' }) {
  const preRef = useRef(null);
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    const text = preRef.current?.textContent || '';
    navigator.clipboard.writeText(text.trim()).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, []);

  return (
    <div className={`code-block${compact ? ' compact' : ''} ${className}`}>
      <pre ref={preRef}>{children}</pre>
      {copy && (
        <button
          className={`copy-btn${copied ? ' copied' : ''}`}
          onClick={handleCopy}
          aria-label={copied ? 'Copied' : 'Copy code'}
        >
          {copied ? '✓' : '⎘'}
        </button>
      )}
    </div>
  );
}
