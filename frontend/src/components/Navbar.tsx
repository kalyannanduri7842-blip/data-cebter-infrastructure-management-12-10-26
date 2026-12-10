import { Bell, LogOut, Server, ShieldCheck } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { logout, RootState } from '../store';

export const ROLE_ROUTES: Record<string, string> = {
  SUPER_ADMIN: '/super-admin',
  DC_MANAGER: '/dc-manager',
  INFRA_ENGINEER: '/infra-engineer',
  NETWORK_ADMIN: '/network-admin',
  POWER_ENGINEER: '/power-engineer',
  COOLING_ENGINEER: '/cooling-engineer',
  SECURITY_OFFICER: '/security',
  OPS_TECHNICIAN: '/technician',
  AUDITOR: '/auditor',
};

export function Navbar({ unreadCount = 0 }: { unreadCount?: number }) {
  const user = useSelector((s: RootState) => s.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-cyan-900/50 bg-noc-950/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <Link to={user ? ROLE_ROUTES[user.role] || '/' : '/'} className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyanops-600 text-white shadow">
            <Server className="h-5 w-5" />
          </div>
          <div>
            <span className="text-lg font-extrabold tracking-tight text-white">DATACORE</span>
            <span className="ml-2 rounded bg-cyan-500/20 px-2 py-0.5 text-[10px] font-bold text-cyan-300">
              ENTERPRISE DCIM
            </span>
          </div>
        </Link>

        {user ? (
          <div className="flex items-center gap-4">
            <div className="hidden items-center gap-2 rounded-lg border border-slate-700 bg-noc-900 px-3 py-1.5 text-xs md:flex">
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
              <span className="font-medium text-slate-200">{user.fullName}</span>
              <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] font-semibold text-cyan-300">
                {user.role.replace(/_/g, ' ')}
              </span>
            </div>
            <div className="relative flex items-center text-slate-300" title="Alerts">
              <Bell className="h-5 w-5" />
              {unreadCount > 0 && (
                <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white">
                  {unreadCount}
                </span>
              )}
            </div>
            <button onClick={handleLogout} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-noc-900 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-800">
              <LogOut className="h-3.5 w-3.5" /> Sign Out
            </button>
          </div>
        ) : (
          <div className="hidden text-xs font-medium text-slate-400 sm:block">
            9 NOC Portals • 42U Rack Elevation • Separated Simulation &amp; SNMP/MQTT Telemetry • PUE Analytics
          </div>
        )}
      </div>
    </header>
  );
}
