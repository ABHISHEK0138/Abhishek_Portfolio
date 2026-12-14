
'use client';

import { useState } from 'react';

const flows = {
  Salesforce: [
    'New enquiry arrives',
    'Flow assigns the owner',
    'Apex applies business rules',
    'Team sees it on a dashboard',
  ],
  Web: [
    'Your idea and content',
    'Responsive interface',
    'API and database',
    'Live website',
  ],
  App: [
    'A daily task to solve',
    'Android screens in Java',
    'Data saved with RoomDB',
    'Reminders on the phone',
  ],
  'AI agent': [
    'A question or new data',
    'LLM reads the context',
    'Checks and validation',
    'Action or published answer',
  ],
};

type Key = keyof typeof flows;

export default function FlowCanvas() {
  const [tab, setTab] = useState<Key>('Salesforce');

  const ask = () => {
    window.dispatchEvent(
      new CustomEvent('ask', { detail: tab })
    );
  };

  return (
    <div className="flow-canvas">
      <div className="flow-header">
        <div>
          <span className="flow-label">INTERACTIVE EXPERIENCE</span>
          <h3>How I build solutions.</h3>
          <p>Select a domain to explore my workflow.</p>
        </div>
        <span className="flow-live">
          <span className="status-dot" />
          LIVE
        </span>
      </div>

      <div className="flow-tabs" role="tablist">
        {(Object.keys(flows) as Key[]).map((key) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={tab === key}
            onClick={() => setTab(key)}
            className={`flow-tab ${tab === key ? 'active' : ''}`}
          >
            {key}
          </button>
        ))}
      </div>

      <ol className="flow-steps" key={tab}>
        {flows[tab].map((step, index) => (
          <li
            key={`${tab}-${step}`}
            className="flow-step"
            style={{ animationDelay: `${index * 0.16}s` }}
          >
            <div className="flow-node">
              <span>{String(index + 1).padStart(2, '0')}</span>
            </div>

            <div className="flow-step-card">
              <span className="flow-step-title">{step}</span>
              <span className="flow-step-status">
                {index === flows[tab].length - 1
                  ? 'OUTCOME'
                  : 'PROCESSING'}
              </span>
            </div>
          </li>
        ))}
      </ol>

      <a
        href="#contact"
        onClick={ask}
        className="flow-contact"
      >
        Discuss a project with me
        <span>↗</span>
      </a>
    </div>
  );
}
