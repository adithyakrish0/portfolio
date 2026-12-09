type ProjectMockProps = {
  slug: string;
};

export function ProjectMock({ slug }: ProjectMockProps) {
  if (slug === "lakeview-clinic") {
    return <DashboardMock />;
  }
  if (slug === "document-agent") {
    return <DocumentMock />;
  }
  return <KanbanMock />;
}

function DashboardMock() {
  const bars = [42, 68, 55, 80, 62, 90, 72];
  return (
    <div className="flex h-full w-full flex-col gap-4 p-5">
      <div className="grid grid-cols-3 gap-3">
        <Kpi label="Total leads" value="1,284" />
        <Kpi label="Conversion rate" value="34%" />
        <Kpi label="Pipeline value" value="$48k" />
      </div>
      <div className="flex flex-1 items-end gap-2 rounded-lg border border-line bg-bg p-4">
        {bars.map((h, i) => (
          <div
            key={i}
            className="flex-1 rounded-t-md bg-accent"
            style={{ height: `${h}%`, opacity: 0.55 + i * 0.06 }}
          />
        ))}
      </div>
      <p className="text-xs text-muted">Weekly enquiries</p>
    </div>
  );
}

function Kpi({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-line bg-bg p-3">
      <p className="text-xs text-muted">{label}</p>
      <p className="mt-1 font-display text-lg font-semibold">{value}</p>
    </div>
  );
}

function DocumentMock() {
  return (
    <div className="flex h-full w-full items-center justify-center p-5">
      <div className="w-full max-w-sm rounded-lg border border-line bg-bg p-5 shadow-sm">
        <div className="mb-3 flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-accent" />
          <span className="text-xs text-muted">report-q3.pdf · page 3</span>
        </div>
        <div className="space-y-3 text-sm leading-relaxed text-fg/80">
          <p className="font-medium text-fg">What is the seed fund amount?</p>
          <p>
            The KSUM Seed Fund offers up to ₹15 lakh to early-stage Kerala startups for product
            development and market entry.
          </p>
          <p className="inline-flex items-center gap-1 rounded-md border border-line bg-accent-soft px-2 py-1 text-xs font-medium text-accent">
            [KSUM Seed Fund, p. 3]
          </p>
        </div>
      </div>
    </div>
  );
}

function KanbanMock() {
  const columns = [
    { title: "New", cards: ["Rahul — MBA enquiry", "Anita — B.Tech"] },
    { title: "Qualified", cards: ["Vikram — fees", "Sara — hostel"] },
    { title: "Replied", cards: ["Dev — callback"] },
  ];
  return (
    <div className="flex h-full w-full gap-3 p-5">
      {columns.map((col) => (
        <div key={col.title} className="flex flex-1 flex-col gap-2 rounded-lg border border-line bg-bg p-3">
          <p className="text-xs font-semibold text-muted">{col.title}</p>
          {col.cards.map((c) => (
            <div
              key={c}
              className="rounded-md border border-line bg-panel px-2.5 py-2 text-xs leading-snug"
            >
              {c}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}