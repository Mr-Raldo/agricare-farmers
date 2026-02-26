import { Shield } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const ActivityPage = () => (
  <div className="animate-fade-in">
    <div className="mb-6">
      <div className="flex items-center gap-3">
        <Shield className="h-6 w-6 text-primary" />
        <h1 className="font-display text-3xl font-bold text-foreground">Activity Log</h1>
      </div>
      <p className="text-muted-foreground mt-1">System activity and audit trail</p>
    </div>
    <div className="rounded-xl border border-border bg-card shadow-card overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>User</TableHead>
            <TableHead>Action</TableHead>
            <TableHead>Resource</TableHead>
            <TableHead>Time</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell colSpan={4} className="text-center text-muted-foreground py-8 text-sm">
              No activity recorded yet.
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  </div>
);

export default ActivityPage;
