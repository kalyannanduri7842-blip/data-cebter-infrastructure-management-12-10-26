import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Building2, PlusCircle, ShieldAlert } from 'lucide-react';
import { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { api } from '../services/api';

export function SuperAdminPortalPage() {
  const qc = useQueryClient();
  const [msg, setMsg] = useState('');
  const [orgName, setOrgName] = useState('');
  const [code, setCode] = useState('');
  const [city, setCity] = useState('Mumbai');
  const [dcName, setDcName] = useState('Mumbai Edge DC-01');

  const { data: analytics } = useQuery({ queryKey: ['dc-sa-analytics'], queryFn: async () => (await api.get('/analytics')).data.data });
  const { data: gov } = useQuery({ queryKey: ['dc-sa-gov'], queryFn: async () => (await api.get('/governance')).data.data });

  const provMut = useMutation({
    mutationFn: () => api.post('/organizations', { orgName, code, city, dcName }),
    onSuccess: (r) => {
      setOrgName('');
      setCode('');
      setMsg(`Provisioned ${r.data.data.org.name} with 42U Rack ${r.data.data.rack.rackCode}`);
      qc.invalidateQueries({ queryKey: ['dc-sa-gov'] });
      qc.invalidateQueries({ queryKey: ['dc-sa-analytics'] });
    },
  });

  const kpis = analytics?.kpis;

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <main className="mx-auto max-w-7xl space-y-8 px-4 py-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div><h1 className="text-2xl font-bold text-white">DATACORE Global Super Admin</h1><p className="text-sm text-slate-400">Multi-tenant organization onboarding, global infrastructure health &amp; security audit trail.</p></div>
          {msg && <div className="rounded-lg border border-cyan-500/40 bg-cyan-500/10 px-4 py-2 text-xs text-cyan-200">{msg}</div>}
        </div>
        <div className="grid gap-4 sm:grid-cols-5">
          {[
            { label: 'Organizations', val: kpis?.orgsCount ?? 0 },
            { label: 'Data Centers', val: kpis?.dcsCount ?? 0 },
            { label: 'Total Assets', val: kpis?.totalAssets ?? 0 },
            { label: 'Active Users', val: kpis?.activeUsers ?? 0 },
            { label: 'Critical Alerts', val: kpis?.criticalAlerts ?? 0 },
          ].map((k) => (
            <div key={k.label} className="rounded-2xl border border-slate-800 bg-noc-900 p-4">
              <div className="text-xs text-slate-400">{k.label}</div>
              <div className="mt-1 text-xl font-bold text-white">{k.val}</div>
            </div>
          ))}
        </div>
        <div className="grid gap-6 lg:grid-cols-2 text-xs">
          <section className="rounded-2xl border border-slate-800 bg-noc-900 p-5">
            <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-white"><PlusCircle className="h-5 w-5 text-cyan-400" /> Provision Tenant Org &amp; Data Center</h2>
            <form onSubmit={(e) => { e.preventDefault(); provMut.mutate(); }} className="space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <input required placeholder="Organization Name" value={orgName} onChange={(e) => setOrgName(e.target.value)} className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white" />
                <input required placeholder="Code (NOVA)" value={code} onChange={(e) => setCode(e.target.value)} className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white" />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input required placeholder="City" value={city} onChange={(e) => setCity(e.target.value)} className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white" />
                <input required placeholder="DC Name" value={dcName} onChange={(e) => setDcName(e.target.value)} className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white" />
              </div>
              <button type="submit" className="w-full rounded-lg bg-cyanops-600 py-2 font-semibold text-white">Provision Org, Building, Room &amp; 42U Rack</button>
            </form>
          </section>
          <section className="rounded-2xl border border-slate-800 bg-noc-900 p-5">
            <h2 className="mb-3 flex items-center gap-2 text-base font-semibold text-white"><Building2 className="h-5 w-5 text-emerald-400" /> Organizations ({gov?.orgs?.length || 0})</h2>
            <div className="space-y-2">
              {(gov?.orgs || []).map((o: { _id: string; name: string; code: string; city: string }) => (
                <div key={o._id} className="flex justify-between rounded-xl bg-slate-950 p-3">
                  <span className="font-bold text-white">{o.name} ({o.code})</span>
                  <span className="text-slate-400">{o.city}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
        <section className="rounded-2xl border border-slate-800 bg-noc-900 p-5 text-xs">
          <h2 className="mb-3 flex items-center gap-2 text-base font-semibold text-white"><ShieldAlert className="h-5 w-5 text-amber-400" /> Platform Audit Trail ({gov?.auditLogs?.length || 0})</h2>
          <div className="max-h-56 space-y-1.5 overflow-y-auto">
            {(gov?.auditLogs || []).map((a: { _id: string; action: string; actorRole: string; resource: string; details?: string }) => (
              <div key={a._id} className="flex justify-between rounded bg-slate-950 px-3 py-2">
                <span className="text-slate-200">{a.action} on {a.resource} {a.details ? `— ${a.details}` : ''}</span>
                <span className="text-cyan-300">{a.actorRole}</span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
