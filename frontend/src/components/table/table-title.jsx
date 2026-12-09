export function TabTitle({
    badgeText='', title='Data list', subtitle=''
}) {
    return (
        <div className="mb-5">
            <span className="tag is-info is-rounded has-text-link has-text-weight-semibold mb-2">
                {badgeText}
            </span>

            <h1 className="title is-3 has-text-link-dark mb-1">{title}</h1>
            <p className="has-text-info-dark">{subtitle}</p>
        </div>
    );
}
