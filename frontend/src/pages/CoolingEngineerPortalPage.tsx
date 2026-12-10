import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Thermometer } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Navbar } from '../components/Navbar';
import { api } from '../services/api';

export function CoolingEngineerPortalPage() {
  const qc = useQueryClient();
  const [msg, setMsg] = useState('');
  const [roomId, setRoomId] = useState('');
  const [temperatureC, setTemperatureC] = useState(23.5);
  const [humidityPct, setHumidityPct] = useState(49);

  const { data: infra } = useQuery({ queryKey: ['dc-infra'], queryFn: async () => (await api.get('/infrastructure')).data.data });
  const { data: pcData } = useQuery({ queryKey: ['dc-pc'], queryFn: async () => (await api.get('/power-cooling')).data.data });

  useEffect(() => {
    if (!roomId && infra?.rooms?.length > 0) setRoomId(infra.rooms[0]._id);
  }, [infra, roomId]);

  const logEnvMut = useMutation({
    mutationFn: () => api.post('/cooling/readings', { roomId, temperatureC, humidityPct, sourceMode: 'SIMULATED' }),
    onSuccess: (r) => {
      const alt = r.data.data.alert ? ` — ALERT: ${r.data.data.alert.alert.title}` : '';
      setMsg(`Environment recorded (${temperatureC}C, ${humidityPct}% RH)${alt}`);
      qc.invalidateQueries({ queryKey: ['dc-pc'] });
    },
  });

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <main className="mx-auto max-w-7xl space-y-8 px-4 py-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div><h1 className="text-2xl font-bold text-white">Cooling, CRAC &amp; Environmental Telemetry</h1><p className="text-sm text-slate-400">Cold-aisle temperature sensors, humidity bounds, CRAC units &amp; automatic hotspot alerts.</p></div>
          {msg && <div className="rounded-lg border border-cyan-500/40 bg-cyan-500/10 px-4 py-2 text-xs text-cyan-200">{msg}</div>}
        </div>
        <div className="grid gap-6 lg:grid-cols-2 text-xs">
          <section className="rounded-2xl border border-slate-800 bg-noc-900 p-5">
            <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-white"><Thermometer className="h-5 w-5 text-cyan-400" /> Record Room Thermal Sample (Sim Mode)</h2>
            <form onSubmit={(e) => { e.preventDefault(); logEnvMut.mutate(); }} className="space-y-3">
              <select value={roomId} onChange={(e) => setRoomId(e.target.value)} className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white">
                {(infra?.rooms || []).map((r: { _id: string; name: string; tempThresholdC: number }) => <option key={r._id} value={r._id}>{r.name} (Limit {r.tempThresholdC}°C)</option>)}
              </select>
              <div className="grid grid-cols-2 gap-2">
                <input type="number" step="0.5" value={temperatureC} onChange={(e) => setTemperatureC(Number(e.target.value))} className="rounded border border-slate-700 bg-slate-950 px-3 py-2 text-white" placeholder="Temp C" />
                <input type="number" value={humidityPct} onChange={(e) => setHumidityPct(Number(e.target.value))} className="rounded border border-slate-700 bg-slate-950 px-3 py-2 text-white" placeholder="RH %" />
              </div>
              <button disabled={!roomId} type="submit" className="w-full rounded-lg bg-cyanops-600 py-2 font-semibold text-white">Ingest Environmental Reading</button>
            </form>
          </section>
          <section className="rounded-2xl border border-slate-800 bg-noc-900 p-5">
            <h2 className="mb-4 text-base font-semibold text-white">CRAC Units &amp; Thermal Feed</h2>
            <div className="space-y-2">
              {(pcData?.coolingUnits || []).map((c: { _id: string; unitName: string; setpointC: number; status: string }) => (
                <div key={c._id} className="flex justify-between rounded-xl bg-slate-950 p-3"><span className="font-bold text-white">{c.unitName}</span><span className="text-emerald-300">{c.status} (Setpoint {c.setpointC}°C)</span></div>
              ))}
              {(pcData?.envReadings || []).slice(0, 4).map((er: { _id: string; temperatureC: number; humidityPct: number; sourceMode: string; roomId?: { name?: string } }) => (
                <div key={er._id} className="flex justify-between rounded-lg bg-slate-950 px-3 py-2 text-slate-300">
                  <span>{er.roomId?.name} [{er.sourceMode}]</span>
                  <span className="text-cyan-300">{er.temperatureC}°C • {er.humidityPct}% RH</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
