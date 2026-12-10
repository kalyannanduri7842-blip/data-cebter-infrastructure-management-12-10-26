import { useQuery } from '@tanstack/react-query';
import { Download, FileCheck2 } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { api } from '../services/api';

export function AuditorPortalPage() {
  const { data: gov } = useQuery({ queryKey: ['auditor-gov'], queryFn: async () => (await api.get('/governance')).data.data });

  const exportCsv = async () => {
    const r = await api.get('/reports/export-csv', { responseType: 'blob' });
    const url = URL.createObjectURL(r.data);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'datacore-audit-assets.csv';
    a.click();
  };

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <main className="mx-auto max-w-7xl space-y-8 px-4 py-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div><h1 className="text-2xl font-bold text-white">Compliance &amp; Security Auditor Portal</h1><p className="text-sm text-slate-400">Read-only immutable audit logs, configuration change history &amp; compliance exports.</p></div>
          <button onClick={exportCsv} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-noc-900 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-800">
            <Download className="h-4 w-4 text-cyan-400" /> Export Compliance CSV
          </button>
        </div>
        <section className="rounded-2xl border border-slate-800 bg-noc-900 p-5 text-xs">
          <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-white"><FileCheck2 className="h-5 w-5 text-emerald-400" /> Immutable Audit Trail ({gov?.auditLogs?.length || 0})</h2>
          <div className="space-y-2">
            {(gov?.auditLogs || []).map((a: { _id: string; action: string; actorRole: string; resource: string; details?: string; createdAt: string }) => (
              <div key={a._id} className="flex flex-wrap justify-between rounded-xl bg-slate-950 px-3 py-2.5">
                <span className="font-semibold text-white">{a.action} ({a.resource}) {a.details ? `— ${a.details}` : ''}</span>
                <span className="text-cyan-300">{a.actorRole} • {new Date(a.createdAt).toLocaleString()}</span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
