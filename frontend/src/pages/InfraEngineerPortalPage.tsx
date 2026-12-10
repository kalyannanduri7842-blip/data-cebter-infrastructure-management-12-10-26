import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Activity, HardDrive, PlusSquare } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Navbar } from '../components/Navbar';
import { api } from '../services/api';

export function InfraEngineerPortalPage() {
  const qc = useQueryClient();
  const [msg, setMsg] = useState('');
  const [rackId, setRackId] = useState('');
  const [startUnitU, setStartUnitU] = useState(7);
  const [heightUnitsU, setHeightUnitsU] = useState(2);
  const [name, setName] = useState('Supermicro GPU Node-02');
  const [category, setCategory] = useState('SERVER');
  const [simAssetId, setSimAssetId] = useState('');

  const { data: infra } = useQuery({ queryKey: ['dc-infra'], queryFn: async () => (await api.get('/infrastructure')).data.data });

  useEffect(() => {
    if (!rackId && infra?.racks?.length > 0) setRackId(infra.racks[0]._id);
    if (!simAssetId && infra?.assets?.length > 0) setSimAssetId(infra.assets[0]._id);
  }, [infra, rackId, simAssetId]);

  const mountMut = useMutation({
    mutationFn: () => api.post('/assets/mount', { rackId, startUnitU, heightUnitsU, name, category }),
    onSuccess: (r) => {
      setMsg(`Mounted ${r.data.data.assetCode} into U${startUnitU}..U${startUnitU + heightUnitsU - 1}`);
      qc.invalidateQueries({ queryKey: ['dc-infra'] });
    },
    onError: (e: unknown) => setMsg((e as { response?: { data?: { message?: string } } })?.response?.data?.message || 'Rack collision error'),
  });

  const simTelemetryMut = useMutation({
    mutationFn: () => api.post('/telemetry', { assetId: simAssetId, cpuPct: 93, memoryPct: 81, tempC: 34, sourceMode: 'SIMULATED' }),
    onSuccess: (r) => {
      setMsg(`Simulated telemetry ingested (${r.data.data.telemetry.sourceMode}) • Alerts evaluated: ${r.data.data.alerts.length}`);
      qc.invalidateQueries({ queryKey: ['dc-infra'] });
    },
  });

  const units = (infra?.rackUnits || []).filter((u: { rackId: string }) => !rackId || String(u.rackId) === rackId);

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <main className="mx-auto max-w-7xl space-y-8 px-4 py-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div><h1 className="text-2xl font-bold text-white">Infrastructure Engineer &amp; 42U Rack Console</h1><p className="text-sm text-slate-400">Interactive rack elevation occupancy, collision-locked mounting &amp; separated simulation telemetry.</p></div>
          {msg && <div className="rounded-lg border border-cyan-500/40 bg-cyan-500/10 px-4 py-2 text-xs text-cyan-200">{msg}</div>}
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <section className="rounded-2xl border border-slate-800 bg-noc-900 p-5 lg:col-span-5 text-xs">
            <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-white"><PlusSquare className="h-5 w-5 text-cyan-400" /> Mount Asset into Rack U</h2>
            <form onSubmit={(e) => { e.preventDefault(); mountMut.mutate(); }} className="space-y-3">
              <select value={rackId} onChange={(e) => setRackId(e.target.value)} className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white">
                {(infra?.racks || []).map((r: { _id: string; rackCode: string; currentPowerKw: number; maxPowerKw: number }) => (
                  <option key={r._id} value={r._id}>{r.rackCode} ({r.currentPowerKw}/{r.maxPowerKw} kW)</option>
                ))}
              </select>
              <input required value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white" />
              <div className="grid grid-cols-3 gap-2">
                <div><label className="text-[10px] text-slate-400">Start U</label><input type="number" min={1} max={42} value={startUnitU} onChange={(e) => setStartUnitU(Number(e.target.value))} className="w-full rounded border border-slate-700 bg-slate-950 px-2 py-1.5 text-white" /></div>
                <div><label className="text-[10px] text-slate-400">Height (U)</label><input type="number" min={1} max={8} value={heightUnitsU} onChange={(e) => setHeightUnitsU(Number(e.target.value))} className="w-full rounded border border-slate-700 bg-slate-950 px-2 py-1.5 text-white" /></div>
                <div><label className="text-[10px] text-slate-400">Category</label><select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full rounded border border-slate-700 bg-slate-950 px-2 py-1.5 text-white"><option value="SERVER">SERVER</option><option value="STORAGE">STORAGE</option><option value="SWITCH">SWITCH</option></select></div>
              </div>
              <button type="submit" className="w-full rounded-lg bg-cyanops-600 py-2 font-semibold text-white">Mount &amp; Lock U Positions</button>
            </form>

            <div className="mt-5 border-t border-slate-800 pt-4">
              <h3 className="mb-2 flex items-center gap-1.5 font-semibold text-amber-300"><Activity className="h-4 w-4" /> Push Simulated Breach Telemetry</h3>
              <div className="flex gap-2">
                <select value={simAssetId} onChange={(e) => setSimAssetId(e.target.value)} className="flex-1 rounded border border-slate-700 bg-slate-950 px-2 py-1.5 text-white">
                  {(infra?.assets || []).map((a: { _id: string; assetCode: string }) => <option key={a._id} value={a._id}>{a.assetCode}</option>)}
                </select>
                <button onClick={() => simTelemetryMut.mutate()} className="rounded bg-amber-600 px-3 py-1.5 font-semibold text-white">Simulate High CPU/Temp</button>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-slate-800 bg-noc-900 p-5 lg:col-span-7 text-xs">
            <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-white"><HardDrive className="h-5 w-5 text-emerald-400" /> Interactive Rack Unit Elevation Map ({units.length}U)</h2>
            <div className="grid grid-cols-6 gap-1.5 sm:grid-cols-7">
              {units.slice(0, 42).map((u: { _id: string; uPosition: number; state: string }) => (
                <div
                  key={u._id}
                  onClick={() => u.state === 'AVAILABLE' && setStartUnitU(u.uPosition)}
                  className={`cursor-pointer rounded border px-2 py-1.5 text-center font-mono text-[10px] ${
                    u.state === 'OCCUPIED' ? 'border-cyan-500/40 bg-cyan-500/20 text-cyan-200 font-bold' : 'border-slate-800 bg-slate-950 text-slate-500 hover:border-emerald-500'
                  }`}
                >
                  U{u.uPosition} {u.state === 'OCCUPIED' ? '●' : ''}
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
