import { NavLink } from "react-router";

export function MenuContainer({ label, items = [], onItemClick }) {
    return (
        <div className="mb-5">
            {label && <p className="rf-menu-label">{label}</p>}

            <ul className="rf-menu-list">
                {items.map((item) => (
                    <MenuItem key={item.to} to={item.to} label={item.label}
                     icon={item.icon}
                     onClick={onItemClick}
                    />
                ))}
            </ul>
        </div>
    );
}

export function MenuItem({ to, label, icon, onClick }) {
    return (
        <li>
            <NavLink to={to} onClick={onClick}
             className={({ isActive }) => `rf-menu-link ${isActive ? 'is-active' : ''}`}
            >
                {icon ? (
                    <span className="is-flex is-align-items-center">{icon}</span>
                ) : (
                    <span className="rf-menu-dot" />
                )}
                <span>{label}</span>
            </NavLink>
        </li>
    );
}
