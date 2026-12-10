import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { BatteryCharging, Zap } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Navbar } from '../components/Navbar';
import { api } from '../services/api';

export function PowerEngineerPortalPage() {
  const qc = useQueryClient();
  const [msg, setMsg] = useState('');
  const [dcId, setDcId] = useState('');
  const [totalFacilityKw, setTotalFacilityKw] = useState(1450);
  const [itEquipmentKw, setItEquipmentKw] = useState(1000);

  const { data: infra } = useQuery({ queryKey: ['dc-infra'], queryFn: async () => (await api.get('/infrastructure')).data.data });
  const { data: pcData } = useQuery({ queryKey: ['dc-pc'], queryFn: async () => (await api.get('/power-cooling')).data.data });

  useEffect(() => {
    if (!dcId && infra?.dataCenters?.length > 0) setDcId(infra.dataCenters[0]._id);
  }, [infra, dcId]);

  const logPwrMut = useMutation({
    mutationFn: () => api.post('/power/readings', { dataCenterId: dcId, totalFacilityKw, itEquipmentKw, sourceMode: 'SIMULATED' }),
    onSuccess: (r) => {
      setMsg(`Computed PUE = ${r.data.data.reading.pueRatio} (${r.data.data.energy.assumptionsNote})`);
      qc.invalidateQueries({ queryKey: ['dc-pc'] });
    },
  });

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <main className="mx-auto max-w-7xl space-y-8 px-4 py-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div><h1 className="text-2xl font-bold text-white">Power Systems, UPS, Generators &amp; PUE</h1><p className="text-sm text-slate-400">Monitor UPS battery health, diesel generators, PDUs, and Total Facility / IT energy PUE ratios.</p></div>
          {msg && <div className="rounded-lg border border-cyan-500/40 bg-cyan-500/10 px-4 py-2 text-xs text-cyan-200">{msg}</div>}
        </div>

        <div className="grid gap-6 lg:grid-cols-2 text-xs">
          <section className="rounded-2xl border border-slate-800 bg-noc-900 p-5">
            <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-white"><Zap className="h-5 w-5 text-amber-400" /> Record Power Telemetry &amp; Compute PUE</h2>
            <form onSubmit={(e) => { e.preventDefault(); logPwrMut.mutate(); }} className="space-y-3">
              <select value={dcId} onChange={(e) => setDcId(e.target.value)} className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white">
                {(infra?.dataCenters || []).map((d: { _id: string; name: string }) => <option key={d._id} value={d._id}>{d.name}</option>)}
              </select>
              <div className="grid grid-cols-2 gap-2">
                <div><label className="text-[10px] text-slate-400">Total Facility (kW)</label><input type="number" value={totalFacilityKw} onChange={(e) => setTotalFacilityKw(Number(e.target.value))} className="w-full rounded border border-slate-700 bg-slate-950 px-2 py-1.5 text-white" /></div>
                <div><label className="text-[10px] text-slate-400">IT Equipment (kW)</label><input type="number" value={itEquipmentKw} onChange={(e) => setItEquipmentKw(Number(e.target.value))} className="w-full rounded border border-slate-700 bg-slate-950 px-2 py-1.5 text-white" /></div>
              </div>
              <button disabled={!dcId} type="submit" className="w-full rounded-lg bg-cyanops-600 py-2 font-semibold text-white">Save Simulated Reading &amp; PUE</button>
            </form>
          </section>

          <section className="rounded-2xl border border-slate-800 bg-noc-900 p-5">
            <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-white"><BatteryCharging className="h-5 w-5 text-emerald-400" /> UPS, Generators &amp; Energy Ledger</h2>
            <div className="space-y-2">
              {(pcData?.ups || []).map((u: { _id: string; name: string; batteryHealthPct: number; loadPct: number }) => (
                <div key={u._id} className="flex justify-between rounded-xl bg-slate-950 p-3"><span className="font-bold text-white">{u.name}</span><span className="text-emerald-300">Battery {u.batteryHealthPct}% • Load {u.loadPct}%</span></div>
              ))}
              {(pcData?.energyRecords || []).slice(0, 3).map((er: { _id: string; periodDate: string; pue: number; estimatedCostInr: number; estimatedCarbonKg: number }) => (
                <div key={er._id} className="flex justify-between rounded-lg bg-slate-950 px-3 py-2 text-slate-300">
                  <span>{er.periodDate} • PUE {er.pue}</span>
                  <span>Est Cost ₹{er.estimatedCostInr.toLocaleString()} • {er.estimatedCarbonKg} kgCO2</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
