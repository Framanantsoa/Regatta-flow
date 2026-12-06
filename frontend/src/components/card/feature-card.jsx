import { Button } from '../ui/button';

/**
 * Reusable Bulma feature card with a rounded tag, title, description,
 * and full-width bottom CTA button.
 *
 * @param {object} props
 * @param {string} props.tag - Category or badge label
 * @param {string} props.title - Card heading
 * @param {string} props.description - Card body text
 * @param {string} props.cta - Action button text
 * @param {string} props.to - React Router destination path
 * @param {string} [props.boxClass='has-background-info-light'] - Bulma box color class
 * @param {string} [props.columnClass='column is-12-tablet is-4-desktop'] - Bulma grid column classes
 * @param {string} [props.buttonVariant='infoLink'] - Button color variant
 * @param {import('react').ComponentType<any>} [props.ctaIcon] - Optional Heroicon for the CTA button
 */
export function FeatureCard({
  tag,
  title,
  description,
  cta,
  to,
  boxClass = 'has-background-info-light',
  columnClass = 'column is-12-tablet is-4-desktop',
  buttonVariant = 'infoLink',
  ctaIcon,
}) {
    return (
        <div className={columnClass}>
            <div
             className={`box ${boxClass} is-flex is-flex-direction-column is-justify-content-space-between`}
             style={{ height: '100%' }}
            >
                <div>
                    <span className="tag is-info is-rounded mb-3 has-text-link has-text-weight-semibold">
                        {tag}
                    </span>
                    <h3 className="title is-4 has-text-link-dark mb-2">{title}</h3>
                    <p className="has-text-info-dark mb-5">{description}</p>
                </div>

                <Button to={to} variant={buttonVariant}
                 icon={ctaIcon}
                 className="is-fullwidth"
                >
                    {cta}
                </Button>
            </div>
        </div>
    );
}
