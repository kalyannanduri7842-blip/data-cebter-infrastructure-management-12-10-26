import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { BellRing, CheckSquare } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { api } from '../services/api';

export function OpsTechnicianPortalPage() {
  const qc = useQueryClient();
  const { data: amData } = useQuery({ queryKey: ['tech-am'], queryFn: async () => (await api.get('/alerts-maintenance')).data.data });

  const alertMut = useMutation({
    mutationFn: ({ id, status }: { id: string; status: 'ACKNOWLEDGED' | 'RESOLVED' }) =>
      api.patch(`/alerts/${id}`, { status, resolutionNotes: status === 'RESOLVED' ? 'Resolved by Ops Tech' : undefined }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['tech-am'] }),
  });

  const maintMut = useMutation({
    mutationFn: (id: string) => api.patch(`/maintenance/${id}`, { status: 'COMPLETED', completionNotes: 'Checklist signed off cleanly' }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['tech-am'] }),
  });

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <main className="mx-auto max-w-7xl space-y-8 px-4 py-8">
        <div><h1 className="text-2xl font-bold text-white">Operations Technician Alert &amp; Repair Desk</h1><p className="text-sm text-slate-400">Acknowledge &amp; resolve threshold alerts and execute preventive maintenance tasks.</p></div>
        <div className="grid gap-6 lg:grid-cols-2 text-xs">
          <section className="rounded-2xl border border-slate-800 bg-noc-900 p-5">
            <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-white"><BellRing className="h-5 w-5 text-rose-400" /> Active NOC Alerts ({amData?.alerts?.length || 0})</h2>
            <div className="space-y-2">
              {(amData?.alerts || []).map((a: { _id: string; alertCode: string; title: string; severity: string; status: string }) => (
                <div key={a._id} className="rounded-xl bg-slate-950 p-3">
                  <div className="flex justify-between font-bold text-white"><span>{a.alertCode} • {a.title}</span><span className="text-amber-300">{a.severity} ({a.status})</span></div>
                  <div className="mt-2 flex gap-2">
                    {a.status === 'OPEN' && <button onClick={() => alertMut.mutate({ id: a._id, status: 'ACKNOWLEDGED' })} className="rounded bg-cyanops-600 px-3 py-1 font-semibold text-white">Acknowledge</button>}
                    {a.status !== 'RESOLVED' && <button onClick={() => alertMut.mutate({ id: a._id, status: 'RESOLVED' })} className="rounded bg-emerald-600 px-3 py-1 font-semibold text-white">Resolve</button>}
                  </div>
                </div>
              ))}
            </div>
          </section>
          <section className="rounded-2xl border border-slate-800 bg-noc-900 p-5">
            <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-white"><CheckSquare className="h-5 w-5 text-emerald-400" /> Assigned Maintenance Tasks</h2>
            <div className="space-y-2">
              {(amData?.maintenanceRequests || []).map((m: { _id: string; title: string; status: string; scheduledDate?: string }) => (
                <div key={m._id} className="flex items-center justify-between rounded-xl bg-slate-950 p-3">
                  <div><div className="font-bold text-white">{m.title}</div><div className="text-slate-400">{m.scheduledDate || 'Today'} • {m.status}</div></div>
                  {m.status !== 'COMPLETED' && <button onClick={() => maintMut.mutate(m._id)} className="rounded bg-emerald-600 px-3 py-1 font-semibold text-white">Complete</button>}
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
