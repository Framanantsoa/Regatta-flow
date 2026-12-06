import { useEffect, useState } from 'react';
import { ArrowsRightLeftIcon, MapPinIcon } from '@heroicons/react/24/outline';
import { Button } from '../ui/button';
import { usePortDistance } from '../../hooks/use-ports';

/**
 * Queries `/api/ports/distance?from=A&to=B` via `usePortDistance` and displays
 * `portA`, `portB`, and distance in NM & km.
 *
 * @param {object} props
 * @param {Array<{ port_id: number, port_name: string, image_url?: string | null }>} props.ports
 */
export function PortDistanceCard({ ports }) {
  const [fromId, setFromId] = useState('');
  const [toId, setToId] = useState('');

  // Default to first two ports once loaded
  useEffect(() => {
    if (ports.length >= 2 && !fromId && !toId) {
      setFromId(String(ports[0].port_id));
      setToId(String(ports[1].port_id));
    }
  }, [ports, fromId, toId]);

  const { result, loading, error } = usePortDistance(fromId, toId);

  const handleSwap = () => {
    setFromId(toId);
    setToId(fromId);
  };

  const distanceNm = result?.distance != null ? Number(result.distance) : null;
  const distanceKm = distanceNm != null ? (distanceNm * 1.852).toFixed(2) : null;

  return (
    <div className="box has-background-info-light p-5">
      <div className="is-flex is-align-items-center mb-3" style={{ gap: '0.5rem' }}>
        <MapPinIcon
          style={{ width: '1.25rem', height: '1.25rem' }}
          className="has-text-link"
          strokeWidth={2}
          aria-hidden="true"
        />
        <h2 className="title is-5 has-text-link-dark mb-0">
          Distance Calculator
        </h2>
      </div>

      <p className="is-size-7 has-text-info-dark mb-4">
        Check stage leg length in nautical miles and kilometers between any two piers or river ports.
      </p>

      <div className="columns is-vcentered is-multiline">
        <div className="column is-12-mobile is-5-tablet">
          <label className="label is-small has-text-link-dark" htmlFor="port-from-select">
            Starting Port (A)
          </label>
          <div className="select is-fullwidth is-info">
            <select
              id="port-from-select"
              value={fromId}
              onChange={(e) => setFromId(e.target.value)}
            >
              {ports.map((port) => (
                <option key={port.port_id} value={port.port_id}>
                  {port.port_name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="column is-12-mobile is-2-tablet has-text-centered">
          <label className="label is-small is-hidden-mobile">&nbsp;</label>
          <Button
            variant="secondary"
            size="is-small"
            icon={ArrowsRightLeftIcon}
            onClick={handleSwap}
            title="Swap ports"
          >
            Swap
          </Button>
        </div>

        <div className="column is-12-mobile is-5-tablet">
          <label className="label is-small has-text-link-dark" htmlFor="port-to-select">
            Finishing Port (B)
          </label>
          <div className="select is-fullwidth is-info">
            <select
              id="port-to-select"
              value={toId}
              onChange={(e) => setToId(e.target.value)}
            >
              {ports.map((port) => (
                <option key={port.port_id} value={port.port_id}>
                  {port.port_name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {error && (
        <div className="notification is-warning is-light py-2 px-3 mt-3 mb-0 is-size-7">
          {error}
        </div>
      )}

      {loading && (
        <p className="is-size-7 has-text-info-dark mt-3 mb-0">
          Calculating course distance...
        </p>
      )}

      {!loading && !error && result && (
        <div
          className="box has-background-white mt-4 mb-0 p-4 is-flex is-justify-content-space-between is-align-items-center is-flex-wrap-wrap"
          style={{ gap: '1rem' }}
        >
          <div>
            <p
              className="has-text-weight-semibold has-text-link-dark is-inline-flex is-align-items-center mb-0"
              style={{ gap: '0.7rem' }}
            >
              <span>{result.portA?.port_name}</span>
              <span className="has-text-grey" aria-hidden="true">→</span>
              <span>{result.portB?.port_name}</span>
            </p>
          </div>

          <div className="has-text-right">
            {distanceNm != null ? (
              <>
                <p className="title is-4 has-text-link mb-0">
                  {distanceNm.toFixed(2)} NM
                </p>
                <span className="is-size-7 has-text-grey">
                  {distanceKm} km
                </span>
              </>
            ) : (
              <span className="tag is-light has-text-grey">Distance unavailable</span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default PortDistanceCard;
