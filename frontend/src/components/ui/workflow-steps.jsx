import { Fragment } from 'react';

function HorizontalLine() {
  return (
    <div
      className="is-hidden-touch is-flex is-align-items-center"
      aria-hidden="true"
      style={{
        alignSelf: 'center',
        flex: '1 1 3.5rem',
        minWidth: '2.5rem',
      }}
    >
      <span
        className="has-background-link-dark"
        style={{
          width: '100%',
          height: '3px',
          display: 'block',
        }}
      />
    </div>
  );
}

function VerticalLine() {
  return (
    <div
      className="is-hidden-desktop is-flex is-justify-content-center"
      aria-hidden="true"
      style={{ height: '2.75rem' }}
    >
      <span
        className="has-background-link-dark"
        style={{
          height: '100%',
          width: '3px',
          display: 'block',
        }}
      />
    </div>
  );
}

function StepCard({ step, index, style }) {
  const Icon = step.icon;

  return (
    <div
      className="box has-background-info-light has-text-dark p-4 is-flex is-flex-direction-column is-justify-content-space-between mb-0"
      style={{
        border: '1.5px solid rgba(37, 99, 235, 0.25)',
        ...style,
      }}
    >
      <div>
        <div className="is-flex is-align-items-center is-justify-content-space-between mb-3">
          <span className="tag is-info is-rounded has-background-info-dark has-text-info-light has-text-weight-bold is-size-7">
            {step.badge ?? `Step ${String(index + 1).padStart(2, '0')}`}
          </span>

          {Icon && (
            <span
              className="is-inline-flex is-align-items-center is-justify-content-center has-background-white"
              style={{
                width: '1.85rem',
                height: '1.85rem',
                borderRadius: '999px',
                border: '1px solid rgba(37, 99, 235, 0.2)',
                flexShrink: 0,
              }}
            >
              <Icon
                className="has-text-link-dark"
                style={{ width: '1rem', height: '1rem' }}
                aria-hidden="true"
              />
            </span>
          )}
        </div>

        <p className="has-text-weight-bold has-text-link-dark is-size-6 mb-1">
          {step.title}
        </p>

        {step.subtitle && (
          <p className="has-text-weight-semibold has-text-dark is-size-7 mb-2">
            {step.subtitle}
          </p>
        )}
      </div>

      {step.description && (
        <p className="has-text-info-dark is-size-7 mb-0">
          {step.description}
        </p>
      )}
    </div>
  );
}

export function WorkflowSteps({ steps = [] }) {
  if (!Array.isArray(steps) || steps.length === 0) return null;

  return (
    <>
      {/* Desktop: Horizontal line touching each box */}
      <div className="is-hidden-touch is-flex is-align-items-stretch is-justify-content-center">
        {steps.map((step, index) => (
          <Fragment key={step.id ?? index}>
            <StepCard
              step={step}
              index={index}
              style={{ width: '14rem', flexShrink: 0 }}
            />
            {index < steps.length - 1 && <HorizontalLine />}
          </Fragment>
        ))}
      </div>

      {/* Mobile & Tablet: Vertical line touching each box */}
      <div className="is-hidden-desktop is-flex is-flex-direction-column is-align-items-center">
        {steps.map((step, index) => (
          <Fragment key={step.id ?? index}>
            <StepCard
              step={step}
              index={index}
              style={{ width: '100%', maxWidth: '20rem' }}
            />
            {index < steps.length - 1 && <VerticalLine />}
          </Fragment>
        ))}
      </div>
    </>
  );
}

export default WorkflowSteps;
