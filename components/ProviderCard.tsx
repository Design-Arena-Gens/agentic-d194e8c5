import React from 'react';

export type Provider = {
  name: string;
  brandNote?: string;
  url: string;
  typicalPriceUsd: string; // range text
  services: string[]; // e.g., ["Arrival Fast Track", "VIP Meet & Assist"]
  strengths: string[]; // bullets
  caveats?: string[];
};

export function ProviderCard({ provider }: { provider: Provider }) {
  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <h3>{provider.name}</h3>
        {provider.brandNote && <span className="badge">{provider.brandNote}</span>}
      </div>
      <div className="meta">Typical pricing: {provider.typicalPriceUsd}</div>
      <div className="meta">Services: {provider.services.join(', ')}</div>
      <ul>
        {provider.strengths.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ul>
      {provider.caveats && provider.caveats.length > 0 && (
        <div className="meta" style={{ marginTop: 8 }}>
          Caveats: {provider.caveats.join(' ? ')}
        </div>
      )}
      <div style={{ marginTop: 10 }}>
        <a href={provider.url} target="_blank" rel="noreferrer">Visit site ?</a>
      </div>
    </div>
  );
}
