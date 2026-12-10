import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Provider, useSelector } from 'react-redux';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuditorPortalPage } from './pages/AuditorPortalPage';
import { CoolingEngineerPortalPage } from './pages/CoolingEngineerPortalPage';
import { DcManagerPortalPage } from './pages/DcManagerPortalPage';
import { InfraEngineerPortalPage } from './pages/InfraEngineerPortalPage';
import { LandingLoginPage } from './pages/LandingLoginPage';
import { NetworkAdminPortalPage } from './pages/NetworkAdminPortalPage';
import { OpsTechnicianPortalPage } from './pages/OpsTechnicianPortalPage';
import { PowerEngineerPortalPage } from './pages/PowerEngineerPortalPage';
import { SecurityOfficerPortalPage } from './pages/SecurityOfficerPortalPage';
import { SuperAdminPortalPage } from './pages/SuperAdminPortalPage';
import { RootState, store, UserRole } from './store';

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: 1, refetchOnWindowFocus: false } },
});

function RoleGuard({ allowed, children }: { allowed: UserRole[]; children: JSX.Element }) {
  const user = useSelector((s: RootState) => s.auth.user);
  if (!user || !allowed.includes(user.role)) return <Navigate to="/" replace />;
  return children;
}

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingLoginPage />} />
      <Route path="/super-admin" element={<RoleGuard allowed={['SUPER_ADMIN']}><SuperAdminPortalPage /></RoleGuard>} />
      <Route path="/dc-manager" element={<RoleGuard allowed={['DC_MANAGER', 'SUPER_ADMIN']}><DcManagerPortalPage /></RoleGuard>} />
      <Route path="/infra-engineer" element={<RoleGuard allowed={['INFRA_ENGINEER', 'DC_MANAGER', 'SUPER_ADMIN']}><InfraEngineerPortalPage /></RoleGuard>} />
      <Route path="/network-admin" element={<RoleGuard allowed={['NETWORK_ADMIN', 'DC_MANAGER', 'SUPER_ADMIN']}><NetworkAdminPortalPage /></RoleGuard>} />
      <Route path="/power-engineer" element={<RoleGuard allowed={['POWER_ENGINEER', 'DC_MANAGER', 'SUPER_ADMIN']}><PowerEngineerPortalPage /></RoleGuard>} />
      <Route path="/cooling-engineer" element={<RoleGuard allowed={['COOLING_ENGINEER', 'DC_MANAGER', 'SUPER_ADMIN']}><CoolingEngineerPortalPage /></RoleGuard>} />
      <Route path="/security" element={<RoleGuard allowed={['SECURITY_OFFICER', 'DC_MANAGER', 'SUPER_ADMIN']}><SecurityOfficerPortalPage /></RoleGuard>} />
      <Route path="/technician" element={<RoleGuard allowed={['OPS_TECHNICIAN', 'DC_MANAGER', 'SUPER_ADMIN']}><OpsTechnicianPortalPage /></RoleGuard>} />
      <Route path="/auditor" element={<RoleGuard allowed={['AUDITOR', 'DC_MANAGER', 'SUPER_ADMIN']}><AuditorPortalPage /></RoleGuard>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export function App() {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </QueryClientProvider>
    </Provider>
  );
}

export default App;
