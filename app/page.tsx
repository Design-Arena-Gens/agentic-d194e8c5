import { ProviderCard } from '@/components/ProviderCard';
import { providers } from '@/data/providers';

export default function Page() {
  return (
    <>
      <section className="section">
        <h2>Most reputable services and typical pricing</h2>
        <p>
          Based on long-standing presence, customer feedback patterns, and service scope (as of 2024), the
          following providers are widely used at Tan Son Nhat (SGN). Always confirm the latest inclusions and
          pricing directly with the provider.
        </p>
        <div className="cards">
          {providers.map((p) => (
            <ProviderCard key={p.name} provider={p} />
          ))}
        </div>
      </section>

      <section className="section">
        <h2>What fast-track services usually include</h2>
        <ul>
          <li>Meet at the aerobridge or terminal entrance</li>
          <li>Escort via priority/crew lane through immigration</li>
          <li>Porter service for checked bags (VIP tiers)</li>
          <li>Assistance with visa-on-arrival formalities (if applicable)</li>
          <li>Optional car transfer coordination</li>
        </ul>
      </section>

      <section className="section">
        <h2>Typical price ranges at SGN</h2>
        <ul>
          <li>Standard Arrival Fast Track: <strong>$35?60 per adult</strong></li>
          <li>VIP Meet & Assist with Porter: <strong>$75?120 per adult</strong></li>
          <li>Full-service Meet & Assist (aggregators): <strong>$99?199 per adult</strong></li>
          <li>Child discounts common; infants often free</li>
        </ul>
      </section>

      <section className="section">
        <h2>How to choose</h2>
        <ul>
          <li><strong>Arrival time & terminal:</strong> Provide flight number and pax details early.</li>
          <li><strong>Inclusions:</strong> Confirm where you will be met, porterage, and visa assistance.</li>
          <li><strong>Communication:</strong> WhatsApp/phone handoff details are essential.</li>
          <li><strong>Refund/change policy:</strong> Flights change; verify flexibility.</li>
          <li><strong>Payment & fees:</strong> Check for surcharges (late night, holidays, last-minute).</li>
        </ul>
      </section>

      <section className="section">
        <h2>Notes on reviews</h2>
        <p>
          Public review scores fluctuate. Look for consistent themes: staff punctuality, clear meeting points,
          smooth coordination at immigration, and baggage assistance. Read recent reviews (past 3?6 months)
          and verify the operator name matches your booking.
        </p>
      </section>
    </>
  );
}
