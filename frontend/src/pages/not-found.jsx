import { Link } from 'react-router';
import { MapIcon, HomeIcon, TrophyIcon } from '@heroicons/react/24/outline';
import { Button } from '../components/ui/button';

export function NotFound() {
  return (
    <section className="section py-6 px-0">
      <div className="container" style={{ maxWidth: '36rem' }}>
        <div className="box has-background-info-light has-text-centered p-5">
          <div
            className="is-inline-flex is-align-items-center is-justify-content-center has-background-info mb-3"
            style={{ width: '2.75rem', height: '2.75rem', borderRadius: '10px' }}
          >
            <MapIcon
              style={{ width: '1.45rem', height: '1.45rem' }}
              className="has-text-white"
              strokeWidth={1.75}
              aria-hidden="true"
            />
          </div>

          <div className="mb-3">
            <span className="tag is-info is-rounded has-text-white has-text-weight-semibold">
              Error 404 • Off Course
            </span>
          </div>

          <h1 className="title is-4 has-text-link-dark mb-2">
            404 — Page Not Found
          </h1>

          <p className="is-size-6 has-text-info-dark mb-5">
            The requested regatta page could not be found.
          </p>

          <div
            className="is-flex is-justify-content-center is-flex-wrap-wrap"
            style={{ gap: '2rem' }}
          >
            <Button to="/" variant="infoLink" icon={HomeIcon}>
                Back to Home
            </Button>

            <Button to="/standings" icon={TrophyIcon}
             colorClass="is-link is-light has-text-light has-background-grey-light"
            >
                View Standings
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default NotFound;
