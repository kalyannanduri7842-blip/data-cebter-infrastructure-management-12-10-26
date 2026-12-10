import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Download, Gauge, Wrench } from 'lucide-react';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Navbar } from '../components/Navbar';
import { api } from '../services/api';

export function DcManagerPortalPage() {
  const qc = useQueryClient();
  const { data: analytics } = useQuery({ queryKey: ['dc-analytics'], queryFn: async () => (await api.get('/analytics')).data.data });
  const { data: amData } = useQuery({ queryKey: ['dc-am'], queryFn: async () => (await api.get('/alerts-maintenance')).data.data });

  const approveMut = useMutation({
    mutationFn: (id: string) => api.patch(`/maintenance/${id}`, { status: 'APPROVED' }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['dc-am'] }),
  });

  const exportCsv = async () => {
    const r = await api.get('/reports/export-csv', { responseType: 'blob' });
    const url = URL.createObjectURL(r.data);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'datacore-assets.csv';
    a.click();
  };

  const kpis = analytics?.kpis;

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <main className="mx-auto max-w-7xl space-y-8 px-4 py-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div><h1 className="text-2xl font-bold text-white">Data Center Facility &amp; Capacity Manager</h1><p className="text-sm text-slate-400">Rack utilization, PUE efficiency, maintenance approvals &amp; capacity forecast.</p></div>
          <button onClick={exportCsv} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-noc-900 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-800">
            <Download className="h-4 w-4 text-cyan-400" /> Export Asset Inventory CSV
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-4">
          {[
            { label: 'Rack Unit Occupancy', val: `${kpis?.rackUtilPct ?? 0}%` },
            { label: 'Current PUE Ratio', val: kpis?.currentPue ?? '1.42' },
            { label: 'Open Alerts', val: kpis?.openAlerts ?? 0 },
            { label: 'Capacity Forecast Days', val: `${kpis?.capacityForecastDays ?? 95}d (Est)` },
          ].map((k) => (
            <div key={k.label} className="rounded-2xl border border-slate-800 bg-noc-900 p-4">
              <div className="text-xs text-slate-400">{k.label}</div>
              <div className="mt-1 text-2xl font-bold text-white">{k.val}</div>
            </div>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <section className="rounded-2xl border border-slate-800 bg-noc-900 p-5 lg:col-span-7">
            <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-white"><Gauge className="h-5 w-5 text-cyan-400" /> Historical PUE Efficiency Trend</h2>
            <div className="h-60 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={analytics?.pueTrendSeries || []}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="period" stroke="#94a3b8" fontSize={12} />
                  <YAxis domain={[1, 2]} stroke="#94a3b8" fontSize={12} />
                  <Tooltip contentStyle={{ backgroundColor: '#0b1220', borderColor: '#334155', color: '#f8fafc' }} />
                  <Area type="monotone" dataKey="pue" stroke="#06b6d4" fill="#06b6d433" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </section>

          <section className="rounded-2xl border border-slate-800 bg-noc-900 p-5 lg:col-span-5 text-xs">
            <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-white"><Wrench className="h-5 w-5 text-amber-400" /> Maintenance Approval Queue</h2>
            <div className="space-y-2">
              {(amData?.maintenanceRequests || []).map((m: { _id: string; title: string; status: string; maintenanceType: string }) => (
                <div key={m._id} className="flex items-center justify-between rounded-xl bg-slate-950 p-3">
                  <div><div className="font-bold text-white">{m.title}</div><div className="text-slate-400">{m.maintenanceType} • {m.status}</div></div>
                  {m.status === 'REQUESTED' && <button onClick={() => approveMut.mutate(m._id)} className="rounded bg-emerald-600 px-3 py-1 font-semibold text-white">Approve</button>}
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
