import { useEffect, useMemo } from 'react';
import { Link, useNavigate } from 'react-router';
import { EyeIcon, PlusIcon } from '@heroicons/react/24/outline';
import { Button } from '../../components/ui/button';
import DataTable from '../../components/table/data-table';
import { useStages } from '../../hooks/use-stages';
import { formatShortDatetimeEnGB } from '../../utils/stageDate';

const STAGE_TYPE_BADGE = {
  HEAT: 'is-info',
  SEMIFINAL: 'is-warning',
  FINAL: 'is-success',
};

export function StageList() {
  const navigate = useNavigate();
  const { stages, loading, error, fetchStages } = useStages();

  useEffect(() => {
    fetchStages().catch(() => {});
  }, [fetchStages]);

  const columns = useMemo(
    () => [
      {
        key: 'stage_id',
        label: '#',
        width: '4.5rem',
        render: (row) => (
          <span className="has-text-weight-semibold has-text-dark">{row.stage_id}</span>
        ),
      },
      {
        key: 'stage_name',
        label: 'Name',
        render: (row) => (
          <span className="has-text-weight-semibold has-text-link-dark">
            {row.stage_name}
          </span>
        ),
      },
      {
        key: 'stage_type',
        label: 'Type',
        width: '8.5rem',
        render: (row) => (
          <span className={`tag is-light has-text-weight-semibold ${STAGE_TYPE_BADGE[row.stage_type] || 'is-info'}`}>
            {row.stage_type}
          </span>
        ),
      },
      {
        key: 'season_name',
        label: 'Season',
        render: (row) => row.season_name || `Season #${row.season_id}`,
      },
      {
        key: 'route',
        label: 'Course',
        render: (row) => (
          <span>
            {row.starting_port} → {row.finishing_port}
          </span>
        ),
      },
      {
        key: 'distance',
        label: 'Distance',
        render: (row) => (
          <span>
            {row.distance_nm ? ` ${row.distance_nm} NM` : ''}
          </span>
        ),
      },
      {
        key: 'scheduled_at',
        label: 'Scheduled',
        render: (row) => formatShortDatetimeEnGB(row.scheduled_at),
      },
      {
        key: 'actions',
        label: 'Actions',
        align: 'right',
        width: '8.5rem',
        render: (row) => (
          <Button
            variant="secondary"
            size="is-small"
            icon={EyeIcon}
            onClick={() => navigate(`/stages/${row.stage_id}`)}
          >
            View
          </Button>
        ),
      },
    ],
    [navigate]
  );

  return (
    <section className="section py-5 px-0">
      <div className="container">
        <div className="level mb-5">
          <div className="level-left">
            <div>
              <span className="tag is-info is-rounded has-text-link has-text-weight-semibold mb-2">
                Race Schedule
              </span>
              <h1 className="title is-3 has-text-link-dark mb-1">Stages</h1>
              <p className="has-text-info-dark">
                Heats, semifinals, and finals across active and upcoming regatta seasons.
              </p>
            </div>
          </div>

          <div className="level-right">
            <Link to="/stages/new" className="button is-link">
              <span className="icon is-small">
                <PlusIcon />
              </span>
              <span>New Stage</span>
            </Link>
          </div>
        </div>

        {error && (
          <div className="notification is-danger is-light mb-4">
            {error}
          </div>
        )}

        <div className="box has-background-info has-text-dark p-2">
          <DataTable
            columns={columns}
            rows={stages}
            getRowKey={(row) => row.stage_id}
            loading={loading}
            emptyMessage="No stages scheduled yet."
          />
        </div>
      </div>
    </section>
  );
}

export default StageList;
