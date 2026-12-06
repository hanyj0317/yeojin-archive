export function TechStackBadge({ name }: { name: string }) {
  return (
    <span className="inline-flex items-center rounded-md bg-cobalt-soft px-2 py-0.5 text-caption font-medium text-cobalt-deep">
      {name}
    </span>
  );
}

export function TechStackList({ items, max }: { items: string[]; max?: number }) {
  if (items.length === 0) return null;

  const visible = max ? items.slice(0, max) : items;
  const hidden = items.length - visible.length;

  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="주요 기술 스택">
      {visible.map((name) => (
        <li key={name}>
          <TechStackBadge name={name} />
        </li>
      ))}
      {hidden > 0 && (
        <li className="self-center text-caption text-muted">외 {hidden}개</li>
      )}
    </ul>
  );
}
