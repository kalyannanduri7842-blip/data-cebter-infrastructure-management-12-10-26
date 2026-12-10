import { Cpu, Gauge, Lock, Server, ShieldAlert, Zap } from 'lucide-react';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Navbar, ROLE_ROUTES } from '../components/Navbar';
import { api } from '../services/api';
import { setSession, UserRole } from '../store';

const DEMO_ACCOUNTS: Array<{ label: string; email: string; password: string; role: UserRole }> = [
  { label: 'Super Admin', email: 'superadmin@datacore.com', password: 'SuperAdmin@123', role: 'SUPER_ADMIN' },
  { label: 'DC Manager', email: 'dcmanager@datacore.com', password: 'DcManager@123', role: 'DC_MANAGER' },
  { label: 'Infra Engineer', email: 'infra@datacore.com', password: 'Infra@123', role: 'INFRA_ENGINEER' },
  { label: 'Network Admin', email: 'network@datacore.com', password: 'Network@123', role: 'NETWORK_ADMIN' },
  { label: 'Power Engineer', email: 'power@datacore.com', password: 'Power@123', role: 'POWER_ENGINEER' },
  { label: 'Cooling Eng', email: 'cooling@datacore.com', password: 'Cooling@123', role: 'COOLING_ENGINEER' },
  { label: 'Security Officer', email: 'security@datacore.com', password: 'Security@123', role: 'SECURITY_OFFICER' },
  { label: 'Ops Technician', email: 'tech@datacore.com', password: 'Tech@123', role: 'OPS_TECHNICIAN' },
  { label: 'Auditor', email: 'auditor@datacore.com', password: 'Auditor@123', role: 'AUDITOR' },
];

export function LandingLoginPage() {
  const [email, setEmail] = useState('dcmanager@datacore.com');
  const [password, setPassword] = useState('DcManager@123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await api.post('/auth/login', { email, password });
      const { user, accessToken, refreshToken } = res.data.data;
      dispatch(setSession({ user, accessToken, refreshToken }));
      navigate(ROLE_ROUTES[user.role] || '/dc-manager');
    } catch (err: unknown) {
      setError((err as { response?: { data?: { message?: string } } })?.response?.data?.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  const quickLogin = async (acc: (typeof DEMO_ACCOUNTS)[number]) => {
    setEmail(acc.email);
    setPassword(acc.password);
    setError('');
    setLoading(true);
    try {
      const res = await api.post('/auth/login', { email: acc.email, password: acc.password });
      const { user, accessToken, refreshToken } = res.data.data;
      dispatch(setSession({ user, accessToken, refreshToken }));
      navigate(ROLE_ROUTES[user.role] || '/');
    } catch {
      setError('Failed demo login. Check backend port 8096.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <main className="mx-auto grid max-w-7xl gap-10 px-4 py-12 lg:grid-cols-12">
        <section className="space-y-7 lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-300">
            <Server className="h-3.5 w-3.5" /> Multi-Organization Hyperscale DCIM Operations
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Mission-Critical Racks, <span className="text-cyan-400">Power PUE &amp; Telemetry NOC</span>
          </h1>
          <p className="max-w-2xl text-base text-slate-300">
            Centralize multi-site Tier-IV data centers with interactive 42U rack unit collision locks, strictly separated
            simulation vs SNMP/MQTT telemetry, PUE efficiency calculations, deduplicated alerts, and immutable audit logs.
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { icon: Cpu, title: '42U Rack Elevation Locks', desc: 'Prevents overlapping equipment U-slot assignments while updating rack power loads.' },
              { icon: Zap, title: 'Real-Time PUE & Energy', desc: 'Computes Total Facility / IT Equipment kWh ratios with transparent tariff & CO2 assumptions.' },
              { icon: ShieldAlert, title: 'Threshold Alert Deduplication', desc: 'CPU, thermal & room hotspot breaches trigger Socket.IO alerts without duplicate spam.' },
              { icon: Lock, title: 'Tenant Isolation & Audit', desc: 'Strict organizationId data isolation verified across all 38 DCIM collections.' },
            ].map((f) => (
              <div key={f.title} className="rounded-xl border border-slate-800 bg-noc-900/70 p-4">
                <f.icon className="mb-2 h-5 w-5 text-cyan-400" />
                <h3 className="text-sm font-semibold text-white">{f.title}</h3>
                <p className="mt-1 text-xs text-slate-400">{f.desc}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 rounded-xl border border-amber-500/30 bg-amber-500/5 p-3 text-xs text-amber-200">
            <Gauge className="h-4 w-4 shrink-0 text-amber-400" />
            <span>Development Telemetry Notice: Seeded telemetry carries explicit <code>SIMULATED</code> labels until live SNMP/MQTT connectors are configured.</span>
          </div>
        </section>

        <section className="lg:col-span-5">
          <div className="rounded-2xl border border-slate-800 bg-noc-900 p-6 shadow-2xl">
            <h2 className="mb-4 text-lg font-bold text-white">NOC Role Sign In</h2>
            {error && <div className="mb-4 rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-300">{error}</div>}
            <form onSubmit={handleLogin} className="space-y-3">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-300">Work Email</label>
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white" />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-300">Password</label>
                <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white" />
              </div>
              <button disabled={loading} type="submit" className="w-full rounded-lg bg-cyanops-600 py-2.5 text-sm font-semibold text-white hover:bg-cyanops-500 disabled:opacity-50">
                {loading ? 'Authenticating...' : 'Access DCIM Console'}
              </button>
            </form>

            <div className="mt-5 border-t border-slate-800 pt-4">
              <p className="mb-2.5 text-[11px] font-bold uppercase tracking-wider text-cyan-300/80">
                1-Click NOC Role Dashboards (All 9 Roles)
              </p>
              <div className="grid grid-cols-3 gap-2">
                {DEMO_ACCOUNTS.map((acc) => (
                  <button key={acc.email} type="button" disabled={loading} onClick={() => quickLogin(acc)} className="rounded-lg border border-slate-700 bg-slate-950 px-2 py-2 text-left text-[11px] hover:border-cyanops-500 hover:bg-slate-800">
                    <div className="font-semibold text-white truncate">{acc.label}</div>
                    <div className="truncate text-[9px] text-slate-400">{acc.email}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
