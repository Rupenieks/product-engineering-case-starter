import { Card } from "./Card";

type MockPageProps = {
  title: string;
  description: string;
};

export function MockPage({ title, description }: MockPageProps) {
  return (
    <main className="page">
      <header className="topBar">
        <div>
          <p className="breadcrumb">Mock page</p>
          <div className="titleRow">
            <h1>{title}</h1>
          </div>
          <p className="metaLine">{description}</p>
        </div>
      </header>

      <div className="contentGrid">
        <div className="mainColumn">
          <Card title="Placeholder">
            <p className="emptyState">Nothing to see here. This page exists to show the cases widget persisting.</p>
          </Card>
        </div>
      </div>
    </main>
  );
}
