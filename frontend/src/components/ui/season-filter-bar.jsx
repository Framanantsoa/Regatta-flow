import { Button } from './button';

const STATUS_OPTIONS = [
  { value: '', label: 'All Statuses' },
  { value: 'UPCOMING', label: 'Upcoming' },
  { value: 'ACTIVE', label: 'Active' },
  { value: 'COMPLETED', label: 'Completed' },
  { value: 'ARCHIVED', label: 'Archived' },
];

export function SeasonFilterBar({
  search = '',
  seasonYear = '',
  status = '',
  onSearchChange,
  onSeasonYearChange,
  onStatusChange,
  onReset,
}) {
  const hasFilters = Boolean(search.trim() || String(seasonYear).trim() || status);

  return (
    <div className="box has-background-light mb-4 py-4 px-4">
      <div className="columns is-variable is-3 is-multiline is-vcentered">
        <div className="column is-4-desktop is-6-tablet">
          <label className="label is-small has-text-dark">Season Name</label>
          <div className="control">
            <input
              className="input is-small"
              type="text"
              placeholder="Search by season name..."
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </div>
        </div>

        <div className="column is-3-desktop is-6-tablet">
          <label className="label is-small has-text-dark">Year</label>
          <div className="control">
            <input
              className="input is-small"
              type="number"
              min="1900"
              max="2100"
              placeholder="e.g. 2025"
              value={seasonYear}
              onChange={(e) => onSeasonYearChange(e.target.value)}
            />
          </div>
        </div>

        <div className="column is-3-desktop is-6-tablet">
          <label className="label is-small has-text-dark">Status</label>
          <div className="control">
            <div className="select is-small is-fullwidth">
              <select
                value={status}
                onChange={(e) => onStatusChange(e.target.value)}
              >
                {STATUS_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="column is-2-desktop is-6-tablet has-text-right-desktop">
          <label className="label is-small is-invisible is-hidden-mobile">Reset</label>
          <Button
            type="button"
            variant="secondary"
            size="is-small"
            disabled={!hasFilters}
            onClick={onReset}
          >
            Reset
          </Button>
        </div>
      </div>
    </div>
  );
}

export default SeasonFilterBar;