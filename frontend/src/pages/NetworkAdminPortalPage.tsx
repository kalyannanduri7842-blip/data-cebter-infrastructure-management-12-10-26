import { useQuery } from '@tanstack/react-query';
import { Network } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { api } from '../services/api';

export function NetworkAdminPortalPage() {
  const { data: net } = useQuery({ queryKey: ['dc-network'], queryFn: async () => (await api.get('/network/topology')).data.data });

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <main className="mx-auto max-w-7xl space-y-8 px-4 py-8">
        <div><h1 className="text-2xl font-bold text-white">Network Topology, Switches &amp; IPAM Admin</h1><p className="text-sm text-slate-400">Core spine switches, edge firewalls, VLAN links &amp; management subnet allocations.</p></div>

        <div className="grid gap-6 lg:grid-cols-2 text-xs">
          <section className="rounded-2xl border border-slate-800 bg-noc-900 p-5">
            <h2 className="mb-4 flex items-center gap-2 text-base font-semibold text-white"><Network className="h-5 w-5 text-cyan-400" /> Active Network Devices ({net?.devices?.length || 0})</h2>
            <div className="space-y-2">
              {(net?.devices || []).map((d: { _id: string; hostname: string; deviceType: string; managementIp: string; bandwidthGbps: number; utilizationPct: number; status: string }) => (
                <div key={d._id} className="flex justify-between rounded-xl bg-slate-950 p-3">
                  <div><div className="font-bold text-white">{d.hostname} ({d.deviceType})</div><div className="text-slate-400">IP: {d.managementIp} • {d.bandwidthGbps} Gbps</div></div>
                  <span className="font-semibold text-emerald-300">{d.status} ({d.utilizationPct}% load)</span>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-slate-800 bg-noc-900 p-5">
            <h2 className="mb-4 text-base font-semibold text-white">Topology Links &amp; Subnet Allocations</h2>
            <div className="space-y-2">
              {(net?.connections || []).map((c: { _id: string; linkSpeedGbps: number; vlanTag: number; sourceDeviceId?: { hostname?: string }; targetDeviceId?: { hostname?: string } }) => (
                <div key={c._id} className="rounded-xl bg-slate-950 p-3 text-slate-200">
                  {c.sourceDeviceId?.hostname} ↔ {c.targetDeviceId?.hostname} <span className="text-cyan-300">({c.linkSpeedGbps}G • VLAN {c.vlanTag})</span>
                </div>
              ))}
              {(net?.ips || []).map((ip: { _id: string; address: string; subnet: string; status: string }) => (
                <div key={ip._id} className="flex justify-between rounded-lg bg-slate-950 px-3 py-2 text-slate-300">
                  <span className="font-mono">{ip.address} ({ip.subnet})</span>
                  <span className="text-emerald-300">{ip.status}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
