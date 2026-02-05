interface HeaderProps {
  title?: string;
  description?: string;
}

export function Header({ title, description }: HeaderProps) {
  return (
    <div className="flex items-center justify-between space-y-2 pb-6 pt-2">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">{title}</h2>
        {description && (
          <p className="text-muted-foreground">{description}</p>
        )}
      </div>
      <div className="flex items-center space-x-2">
        {/* Actions like UserProfile, Notifications can go here */}
        <div className="h-8 w-8 rounded-full bg-slate-200" />
      </div>
    </div>
  );
}
