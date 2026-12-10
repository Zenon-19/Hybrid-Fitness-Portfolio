import { useEffect, useRef, useState } from 'react';
import {
  APIProvider,
  APILoadingStatus,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin } from 'lucide-react';
import { CONTACT_CONFIG } from '../data/coachData';

interface LatLngLiteral {
  lat: number;
  lng: number;
}

interface PlaceSearchResult {
  id: string;
  displayName?: string | null;
  formattedAddress?: string | null;
  location?: { lat: () => number; lng: () => number } | null;
  viewport?: Parameters<NonNullable<ReturnType<typeof useMap>>['fitBounds']>[0] | null;
}

interface ResolvedPlace {
  id: string;
  displayName: string;
  formattedAddress: string;
  location: LatLngLiteral;
  viewport?: PlaceSearchResult['viewport'];
}

const LOCATION_QUERY = 'Safdarjung Enclave, New Delhi 110029, India';

function triggerQuotaNoticeIfExhausted(err: unknown) {
  const errObj = err as { status?: unknown; code?: unknown; message?: unknown } | null;
  const text = `${String(errObj?.status ?? '')} ${String(errObj?.code ?? '')} ${String(
    errObj?.message ?? err ?? ''
  )}`;
  if (
    text.includes('RESOURCE_EXHAUSTED') ||
    text.includes('OVER_QUERY_LIMIT') ||
    text.includes('429')
  ) {
    window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
  }
}

function SafdarjungMapContent() {
  const placesLib = useMapsLibrary('places');
  const map = useMap();
  const loadingStatus = useApiLoadingStatus();
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [resolvedPlace, setResolvedPlace] = useState<ResolvedPlace | null>(null);
  const [infoOpen, setInfoOpen] = useState(true);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const lastFetchedKeyRef = useRef<string | null>(null);
  const inFlightRef = useRef<{ key: string; promise: Promise<void> } | null>(null);

  useEffect(() => {
    if (loadingStatus === APILoadingStatus.AUTH_FAILURE) {
      window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
    }
  }, [loadingStatus]);

  useEffect(() => {
    if (!placesLib) return;
    if (lastFetchedKeyRef.current === LOCATION_QUERY) return;

    let cancelled = false;

    const runSearch = async () => {
      try {
        if (!inFlightRef.current || inFlightRef.current.key !== LOCATION_QUERY) {
          const p = placesLib.Place.searchByText({
            textQuery: LOCATION_QUERY,
            fields: ['id', 'displayName', 'formattedAddress', 'location', 'viewport'],
            language: 'en',
            region: 'IN',
            maxResultCount: 1,
          }).then(({ places }: { places: PlaceSearchResult[] }) => {
            if (!cancelled && places && places.length > 0) {
              const first = places[0];
              if (first.location) {
                setResolvedPlace({
                  id: first.id,
                  displayName: first.displayName ?? 'Safdarjung Enclave',
                  formattedAddress: first.formattedAddress ?? CONTACT_CONFIG.addressFull,
                  location: {
                    lat: first.location.lat(),
                    lng: first.location.lng(),
                  },
                  viewport: first.viewport,
                });
              } else {
                setLookupError('Location coordinates unavailable.');
              }
            } else if (!cancelled) {
              setLookupError('Safdarjung Enclave location could not be resolved.');
            }
          });
          inFlightRef.current = { key: LOCATION_QUERY, promise: p };
        }

        await inFlightRef.current.promise;
        if (!cancelled) {
          lastFetchedKeyRef.current = LOCATION_QUERY;
        }
      } catch (err) {
        if (!cancelled) {
          lastFetchedKeyRef.current = LOCATION_QUERY;
          triggerQuotaNoticeIfExhausted(err);
          setLookupError('Unable to load live map details right now.');
        }
      }
    };

    void runSearch();

    return () => {
      cancelled = true;
    };
  }, [placesLib]);

  useEffect(() => {
    if (map && resolvedPlace?.viewport) {
      map.fitBounds(resolvedPlace.viewport);
    }
  }, [map, resolvedPlace]);

  if (loadingStatus === APILoadingStatus.FAILED || loadingStatus === APILoadingStatus.AUTH_FAILURE) {
    return (
      <div className="flex h-[400px] w-full flex-col items-center justify-center border border-black/15 bg-[#F6F7F4] p-6 text-center sm:h-[440px]">
        <MapPin className="h-8 w-8 text-[#111312]" aria-hidden="true" />
        <p className="font-editorial mt-3 text-2xl font-medium text-[#111312]">
          Safdarjung Enclave, New Delhi – 110029
        </p>
        <p className="mt-1 max-w-sm text-sm text-[#525C4F]">
          Interactive map preview is temporarily unavailable. Use the link below to open the
          location directly in Google Maps.
        </p>
        <a
          href="https://www.google.com/maps/search/?api=1&query=Safdarjung+Enclave+New+Delhi+110029+India"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 bg-[#C8F31D] px-5 py-2.5 text-xs font-bold tracking-wider text-[#111312] uppercase hover:bg-[#b8e312]"
        >
          Open in Google Maps
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    );
  }

  if (lookupError) {
    return (
      <div className="flex h-[400px] w-full flex-col items-center justify-center border border-black/15 bg-[#F6F7F4] p-6 text-center sm:h-[440px]">
        <MapPin className="h-8 w-8 text-[#111312]" aria-hidden="true" />
        <p className="font-editorial mt-3 text-2xl font-medium text-[#111312]">
          {CONTACT_CONFIG.locationLabel}
        </p>
        <p className="mt-1 text-sm text-[#525C4F]">{lookupError}</p>
        <a
          href="https://www.google.com/maps/search/?api=1&query=Safdarjung+Enclave+New+Delhi+110029+India"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 border border-black/20 bg-white px-5 py-2.5 text-xs font-bold tracking-wider text-[#111312] uppercase hover:border-black hover:bg-[#C8F31D]"
        >
          Open in Google Maps
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    );
  }

  if (!resolvedPlace) {
    return (
      <div className="flex h-[400px] w-full items-center justify-center border border-black/15 bg-[#F6F7F4] sm:h-[440px]">
        <p className="font-mono text-xs tracking-wider text-[#525C4F] uppercase">
          Loading Safdarjung Enclave Map...
        </p>
      </div>
    );
  }

  const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    resolvedPlace.formattedAddress
  )}&query_place_id=${encodeURIComponent(resolvedPlace.id)}`;

  return (
    <div className="space-y-3">
      <div className="h-[400px] w-full overflow-hidden border border-black/15 sm:h-[440px]">
        <GoogleMap
          defaultCenter={resolvedPlace.location}
          defaultZoom={15}
          mapId="DEMO_MAP_ID"
          gestureHandling="cooperative"
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          style={{ width: '100%', height: '100%' }}
        >
          <AdvancedMarker
            ref={markerRef}
            position={resolvedPlace.location}
            title="Suraj Kanojiya — Safdarjung Enclave, New Delhi"
            onClick={() => setInfoOpen((prev) => !prev)}
          >
            <Pin background="#111312" borderColor="#C8F31D" glyphColor="#C8F31D" scale={1.15} />
          </AdvancedMarker>

          {infoOpen && marker && (
            <InfoWindow
              anchor={marker}
              maxWidth={260}
              onCloseClick={() => setInfoOpen(false)}
            >
              <div className="p-1 text-[#111312]">
                <p className="text-xs font-bold tracking-wide text-[#2D4A22] uppercase">
                  Coaching Base · New Delhi
                </p>
                <p className="mt-0.5 text-sm font-bold">{resolvedPlace.displayName}</p>
                <p className="mt-1 text-xs text-[#525C4F]">{resolvedPlace.formattedAddress}</p>
              </div>
            </InfoWindow>
          )}
        </GoogleMap>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border border-black/15 bg-[#F6F7F4] px-4 py-2.5 text-xs">
        <span className="font-mono text-[#525C4F]">{resolvedPlace.formattedAddress}</span>
        <a
          href={mapsLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-bold tracking-wider text-[#111312] uppercase hover:text-[#2D4A22]"
        >
          Open in Google Maps
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

export default function LocationMap() {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  if (!apiKey) {
    return (
      <div className="flex h-[400px] w-full flex-col items-center justify-center border border-black/15 bg-[#F6F7F4] p-6 text-center sm:h-[440px]">
        <MapPin className="h-8 w-8 text-[#111312]" aria-hidden="true" />
        <p className="font-editorial mt-3 text-2xl font-medium text-[#111312]">
          {CONTACT_CONFIG.locationLabel}
        </p>
        <p className="mt-1 max-w-sm text-sm text-[#525C4F]">
          In-person coaching available in Safdarjung Enclave, South Delhi.
        </p>
        <a
          href="https://www.google.com/maps/search/?api=1&query=Safdarjung+Enclave+New+Delhi+110029+India"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 bg-[#C8F31D] px-5 py-2.5 text-xs font-bold tracking-wider text-[#111312] uppercase hover:bg-[#b8e312]"
        >
          Open in Google Maps
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    );
  }

  return (
    <APIProvider apiKey={apiKey} language="en" region="IN">
      <SafdarjungMapContent />
    </APIProvider>
  );
}
