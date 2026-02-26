import DiagnosisResults, { DiagnosisData } from "@/components/DiagnosisResults";
import { Badge } from "@/components/ui/badge";

interface ResultItem extends DiagnosisData {
  id: string;
  date: string;
  crop: string;
}

const ResultsPage = () => {
  const results: ResultItem[] = [];

  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <h1 className="font-display text-3xl font-bold text-foreground">Diagnosis History</h1>
        <p className="text-muted-foreground mt-1">View your past crop diagnoses</p>
      </div>
      {results.length === 0 ? (
        <div className="rounded-xl border border-border bg-card p-8 text-center text-sm text-muted-foreground">
          No diagnoses yet. <a href="/dashboard/diagnose" className="text-primary hover:underline">Start a new diagnosis</a>.
        </div>
      ) : (
        <div className="space-y-8">
          {results.map((r) => (
            <div key={r.id}>
              <div className="flex items-center gap-3 mb-4">
                <Badge variant="outline">{r.crop}</Badge>
                <span className="text-sm text-muted-foreground">{r.date}</span>
              </div>
              <DiagnosisResults data={r} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ResultsPage;
