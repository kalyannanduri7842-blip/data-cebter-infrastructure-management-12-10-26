import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Lock } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { api } from '../services/api';

export function SecurityOfficerPortalPage() {
  const qc = useQueryClient();
  const { data: sec } = useQuery({ queryKey: ['dc-sec'], queryFn: async () => (await api.get('/access/overview')).data.data });

  const reviewMut = useMutation({
    mutationFn: ({ id, decision }: { id: string; decision: 'APPROVED' | 'DENIED' }) => api.patch(`/access/requests/${id}`, { decision }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['dc-sec'] }),
  });

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <main className="mx-auto max-w-7xl space-y-8 px-4 py-8">
        <div><h1 className="text-2xl font-bold text-white">Physical Data Center Access &amp; Visitor Governance</h1><p className="text-sm text-slate-400">Approve cage entry requests &amp; review badge logs (integration-ready without unclaimed door relay control).</p></div>
        <div className="grid gap-6 lg:grid-cols-2 text-xs">
          <section className="rounded-2xl border border-slate-800 bg-noc-900 p-5">
            <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-white"><Lock className="h-5 w-5 text-cyan-400" /> Visitor Access Requests</h2>
            <div className="space-y-2">
              {(sec?.requests || []).map((r: { _id: string; visitorName: string; companyName: string; purpose: string; status: string }) => (
                <div key={r._id} className="rounded-xl bg-slate-950 p-3">
                  <div className="flex justify-between font-bold text-white"><span>{r.visitorName} ({r.companyName})</span><span className="text-cyan-300">{r.status}</span></div>
                  <div className="mt-1 text-slate-400">{r.purpose}</div>
                  {r.status === 'PENDING' && (
                    <div className="mt-2 flex gap-2">
                      <button onClick={() => reviewMut.mutate({ id: r._id, decision: 'APPROVED' })} className="rounded bg-emerald-600 px-3 py-1 font-semibold text-white">Approve Entry</button>
                      <button onClick={() => reviewMut.mutate({ id: r._id, decision: 'DENIED' })} className="rounded bg-rose-600 px-3 py-1 font-semibold text-white">Deny</button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
          <section className="rounded-2xl border border-slate-800 bg-noc-900 p-5">
            <h2 className="mb-4 text-base font-semibold text-white">Physical Access Audit Logs ({sec?.logs?.length || 0})</h2>
            <div className="space-y-2">
              {(sec?.logs || []).map((l: { _id: string; badgeCode: string; action: string; controllerNote: string }) => (
                <div key={l._id} className="flex justify-between rounded-lg bg-slate-950 px-3 py-2 text-slate-300">
                  <span>{l.badgeCode} — {l.controllerNote}</span>
                  <span className="font-semibold text-emerald-300">{l.action}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
