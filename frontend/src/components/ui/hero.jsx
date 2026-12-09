import { Button } from "./button";

export function Hero() {
    return (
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
                        Follow live championship leaderboards, stage schedules between ports, elapsed race times,
                        and fleet performance in one unified dashboard.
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
                    <img 
                     src="/images/hero-1.webp"
                     alt="Regatta boats racing across open sea water"
                     className="rf-hero-img"
                    />
                </div>
            </div>
        </section>
    );
}

export default Hero();
