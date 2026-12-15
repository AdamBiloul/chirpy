interface BadgeProps {
  count: number;
}

function Badge({ count }: BadgeProps) {
  return <span>{count}</span>;
}

export function Notifications({ count }: BadgeProps) {
  return (
    <div>
      Notifications
      {count > 0 && <Badge count={count} />}
    </div>
  );
}