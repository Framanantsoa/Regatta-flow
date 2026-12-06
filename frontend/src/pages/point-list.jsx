import { useMemo } from 'react';
import {
  UserGroupIcon,
  ArrowsRightLeftIcon,
  FunnelIcon,
  TrophyIcon,
} from '@heroicons/react/24/outline';
import { Button } from '../components/ui/button';
import { WorkflowSteps } from '../components/ui/workflow-steps';
import DataTable from '../components/table/data-table';
import { usePoints } from '../hooks/use-points';

const RACE_RULE_STEPS = [
  {
    id: 'field',
    badge: 'Step 01 · 16 Clubs',
    title: 'Season Entry',
    subtitle: '16 clubs per season',
    description: 'Full season field competing across heats, semifinal, and final.',
    icon: UserGroupIcon,
  },
  {
    id: 'heats',
    badge: 'Step 02 · 16 → 10',
    title: 'Heats (2 races)',
    subtitle: 'Top 5 per heat advance to semifinal',
    description: 'Two heat races narrow the 16-club entry to 10 semifinalists.',
    icon: ArrowsRightLeftIcon,
  },
  {
    id: 'semifinal',
    badge: 'Step 03 · 10 → 7',
    title: 'Semifinal (1 race)',
    subtitle: 'Top 7 advance to final',
    description: 'Single semifinal race decides the 7 finalists.',
    icon: FunnelIcon,
  },
  {
    id: 'final',
    badge: 'Step 04 · 7 Finalists',
    title: 'Final (1 race)',
    subtitle: 'Championship decider',
    description: 'Single final race determines top finishing positions and points.',
    icon: TrophyIcon,
  },
];

export function PointList() {
  const { points, loading, error, refetch } = usePoints();

  const sortedPoints = useMemo(() => {
    if (!Array.isArray(points)) return [];
    return points;
  }, [points]);

  const pointColumns = useMemo(
    () => [
      {
        key: 'position',
        label: 'Position',
        width: '8rem',
        render: (item) => (
          <span className="has-text-weight-semibold has-text-dark">
            #{item.point_id}
          </span>
        ),
      },
      {
        key: 'point_value',
        label: 'Points',
        align: 'right',
        width: '8rem',
        render: (item) => (
          <span className="tag is-info is-rounded has-background-info-dark has-text-info-light has-text-weight-bold">
            {item.point_value} pts
          </span>
        ),
      },
    ],
    []
  );

  return (
    <section className="section py-5 px-0">
      <div className="container">
        <div className="mb-5">
          <span className="tag is-info is-rounded has-text-link has-text-weight-semibold mb-2">
            Format & Scoring
          </span>
          <h1 className="title is-3 has-text-link-dark mb-1">Race Rules & Points</h1>
          <p className="has-text-info-dark">
            Season progression format (16 clubs → heats → semifinal → final) and finishing points table.
          </p>
        </div>

        <div className="mb-5">
          <h2 className="title is-5 has-text-link-dark mb-3">Game Rules</h2>
          <WorkflowSteps steps={RACE_RULE_STEPS} />
        </div>

        {error && (
          <div className="notification is-danger is-light mb-4">
            <div className="level is-mobile mb-0">
              <div className="level-left">
                <span>{error}</span>
              </div>
              {typeof refetch === 'function' && (
                <div className="level-right">
                  <Button
                    type="button"
                    variant="secondary"
                    size="is-small"
                    onClick={refetch}
                  >
                    Retry
                  </Button>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="box has-background-info has-text-dark p-2 mb-5">
          <div className="px-3 pt-2 pb-1">
            <h2 className="title is-5 has-text-link-dark mb-0">Points Scale</h2>
          </div>
          <DataTable
            columns={pointColumns}
            rows={sortedPoints}
            getRowKey={(item) => item.point_id}
            loading={loading}
            emptyMessage="No points configured yet."
          />
        </div>
      </div>
    </section>
  );
}

export default PointList;
