import type { Metadata } from 'next';
import Image from '@/components/ui/SiteImage';
import { PHOTO_CREDITS } from '@/lib/photo-credits';

export const metadata: Metadata = {
  title: 'Photo Credits',
  description: 'Attribution for the photographs used on this website.',
};

const UNSPLASH_HOME = 'https://unsplash.com/?utm_source=sri_lanka_tourism_site&utm_medium=referral';

const CC_URLS: Record<string, string> = {
  CC0: 'https://creativecommons.org/publicdomain/zero/1.0/',
  'CC BY 2.0': 'https://creativecommons.org/licenses/by/2.0/',
  'CC BY 3.0': 'https://creativecommons.org/licenses/by/3.0/',
  'CC BY 4.0': 'https://creativecommons.org/licenses/by/4.0/',
  'CC BY-SA 2.0': 'https://creativecommons.org/licenses/by-sa/2.0/',
  'CC BY-SA 3.0': 'https://creativecommons.org/licenses/by-sa/3.0/',
  'CC BY-SA 4.0': 'https://creativecommons.org/licenses/by-sa/4.0/',
};

export default function CreditsPage() {
  return (
    <div className="container-wide section-padding">
      <h1 className="font-display mb-3 text-4xl font-bold text-primary-900">Photo credits</h1>
      <p className="mb-10 max-w-2xl text-text-muted">
        Thank you to the photographers whose work brings Sri Lanka to life on this site. Most photos come from{' '}
        <a href={UNSPLASH_HOME} target="_blank" rel="noopener noreferrer" className="text-primary-700 hover:underline">
          Unsplash
        </a>
        ; the rest come from Wikimedia Commons.
      </p>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {PHOTO_CREDITS.map((c) => {
          const licenseUrl = c.licenseUrl ?? CC_URLS[c.license];
          return (
            <li key={c.key} className="flex gap-4 rounded-xl border border-gray-200 bg-white p-3">
              <div className={`relative h-20 w-28 shrink-0 overflow-hidden rounded-lg bg-gray-100`}>
                <Image src={c.image} alt={c.title} fill sizes="112px" className="object-cover" />
              </div>
              <div className="min-w-0 text-sm">
                <p className="truncate font-medium text-primary-900" title={c.title}>
                  {c.title}
                </p>
                {c.provider === 'Unsplash' ? (
                  <p className="text-text-muted">
                    Photo by{' '}
                    <a href={c.authorUrl ?? c.source} target="_blank" rel="noopener noreferrer" className="text-primary-700 hover:underline">
                      {c.author}
                    </a>{' '}
                    on{' '}
                    <a href={c.source} target="_blank" rel="noopener noreferrer" className="text-primary-700 hover:underline">
                      Unsplash
                    </a>
                  </p>
                ) : (
                  <p className="text-text-muted">
                    <a href={c.source} target="_blank" rel="noopener noreferrer" className="text-primary-700 hover:underline">
                      {c.author}
                    </a>{' '}
                    via {c.provider}
                  </p>
                )}
                {licenseUrl ? (
                  <a href={licenseUrl} target="_blank" rel="noopener noreferrer license" className="text-xs text-text-muted hover:underline">
                    {c.license}
                  </a>
                ) : (
                  <span className="text-xs text-text-muted">{c.license}</span>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
