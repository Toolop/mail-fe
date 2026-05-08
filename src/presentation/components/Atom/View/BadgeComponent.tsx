interface BadgeComponentProps {
  children: React.ReactNode;
  badgeColor: string;
  textColor: string;
}

export const BadgeComponent: React.FC<BadgeComponentProps> = ({
  children,
  badgeColor,
  textColor,
}) => {
  return (
    <span
      className="inline-flex items-center rounded-md px-2 py-1"
      style={{ backgroundColor: badgeColor }}
    >
      <p
        style={{ color: textColor }}
        className="font-semibold text-nowrap"
      >
        {" "}
        {children}
      </p>
    </span>
  );
};