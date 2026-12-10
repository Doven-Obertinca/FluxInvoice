import {
  APP_NAME,
  PLANS,
  SEO_DEFAULT_TITLE,
  runtimeCapabilities,
} from '@flux/shared';
import { Homepage } from '../components/homepage';
import { StructuredData } from '../components/marketing';
import { APP_URL, publicMetadata, defaultDescription } from '../lib/brand';
export const metadata = {
  ...publicMetadata(SEO_DEFAULT_TITLE, defaultDescription, '/', [
    'E-Rechnung kostenlos erstellen',
    'XRechnung',
    'ERechno Autopilot',
    'Rechnungen verwalten',
  ]),
  title: { absolute: SEO_DEFAULT_TITLE },
};
export default function Home() {
  return (
    <>
      <Homepage
        beta={runtimeCapabilities().beta}
        freeLimit={PLANS.FREE.monthlyInvoiceLimit}
      />
      <StructuredData
        value={{
          '@context': 'https://schema.org',
          '@type': 'WebApplication',
          name: APP_NAME,
          url: APP_URL,
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web',
          description: defaultDescription,
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'EUR',
            description: `Bis zu ${PLANS.FREE.monthlyInvoiceLimit} ausgestellte Rechnungen pro Kalendermonat kostenlos`,
          },
        }}
      />
    </>
  );
}
