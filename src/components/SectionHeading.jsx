
export default function SectionHeading({
    number,
    id,
    label,
    title,
    description,
    children
}) {
    return (
        <div className="section-heading">
            <div>
                <div className="eyebrow section-kicker">
                    <span>{number} /</span> {label}
                </div>

                <h2 id={id}>{title}</h2>

                {description && (
                    <p>{description}</p>
                )}
            </div>

            {children}
        </div>
    );
}
