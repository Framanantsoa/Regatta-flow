import { Link } from 'react-router';
import '../assets/css/home.css';
import { Button } from '../components/ui/button';
import { FeatureCard } from '../components/card/feature-card';

const HIGHLIGHTS = [
  {
    tag: 'Live Leaderboard',
    title: 'Real-Time Standings',
    description:
      'Track cumulative high-point totals, stage placements, and fleet rankings as boats cross the finish line.',
    to: '/standings',
    cta: 'View Standings',
    boxClass: 'has-background-info-light',
  },
  {
    tag: 'Race Schedule',
    title: 'Stages & Courses',
    description:
      'Follow upcoming heats, semifinals, and finals with scheduled start windows, ports, and nautical distances.',
    to: '/stages',
    cta: 'Explore Stages',
    boxClass: 'has-background-link-light',
  },
  {
    tag: 'Fleet Registry',
    title: 'Ships, Clubs & Skippers',
    description:
      'Browse registered yachts by class category, inspect club crews, and review skipper and sponsor profiles.',
    to: '/ships',
    cta: 'Browse Fleet',
    boxClass: 'has-background-info-light',
  },
];

const QUICK_STATS = [
  { label: 'Scoring Format', value: 'High-Point' },
  { label: 'Timing Precision', value: '0.001s' },
  { label: 'Course Tracking', value: 'Nautical Miles' },
  { label: 'Stage Types', value: 'Heat • Semi • Final' },
];

export function Home() {
    return (
        <div>
        {/* Hero Banner */}
            <section className="hero rf-hero-sea p-5 p-md-6">
                <div className="columns is-vcentered is-variable is-6">
                    <div className="column is-12-tablet is-7-desktop">
                        <span className="tag is-info is-light is-rounded is-medium mb-4 has-text-weight-semibold">
                            Regatta Management &amp; Live Standings
                        </span>

                        <h1 className="title is-1-desktop is-2-tablet is-3-mobile has-text-white mb-4">
                            Every Stage. Every Crossing.
                            <br />
                            <span className="has-text-info-light">Precision Regatta Standings.</span>
                        </h1>

                        <p className="subtitle is-5 has-text-light mb-5" style={{ maxWidth: '40rem' }}>
                            Follow live championship leaderboards, stage schedules between ports, elapsed race times, and fleet performance in one unified dashboard.
                        </p>

                        <div className="buttons are-medium">
                            <Button to="/standings" variant="infoLink">
                                View Live Standings
                            </Button>

                            <Button to="/stages" variant="lightOutlined">
                                Upcoming Stages
                            </Button>
                        </div>
                    </div>

                    <div className="column is-12-tablet is-5-desktop">
                        <img src="/images/hero-1.webp"
                        alt="Regatta boats racing across open sea water"
                        className="rf-hero-img"
                        />
                    </div>
                </div>
            </section>

            {/* Quick Telemetry Strip */}
            <section className="section py-5 px-0">
                <div className="columns is-multiline is-mobile">
                {QUICK_STATS.map((stat) => (
                    <div key={stat.label} className="column is-6-mobile is-3-desktop">
                        <div
                            className="box has-background-info-light has-text-centered py-4"
                            style={{ height: '100%' }}
                        >
                            <p className="heading has-text-info-dark">{stat.label}</p>
                            <p className="title is-5 has-text-link-dark mb-0">{stat.value}</p>
                        </div>
                    </div>
                ))}
                </div>
            </section>

            {/* Feature Cards */}
            <section className="section pt-3 pb-6 px-0">
                <div className="mb-5">
                    <h2 className="title is-3 has-text-link-dark mb-2">Championship Overview</h2>
                    <p className="subtitle is-6 has-text-info-dark">
                        Jump straight into standings, stage schedules, or registered ships and clubs.
                    </p>
                </div>

                <div className="columns is-multiline">
                    {HIGHLIGHTS.map((item) => (
                        <FeatureCard
                         key={item.title}
                         tag={item.tag}
                         title={item.title}
                         description={item.description}
                         cta={item.cta}
                         to={item.to}
                         boxClass={item.boxClass}
                        />
                    ))}
                </div>
            </section>
        </div>
    );
}

export default Home;