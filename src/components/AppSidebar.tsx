import { NavLink, useLocation } from 'react-router-dom';
import { LayoutDashboard, Zap, BedDouble, Users, Package, Brain, Bell, AlertTriangle, Activity, Shield, LogOut } from 'lucide-react';
import { useEmergency } from '@/context/EmergencyContext';
import { useAuth } from '@/context/AuthContext';

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard', desc: 'Overview' },
  { to: '/emergency-triage', icon: Zap, label: 'Emergency Triage', desc: 'Patient priority' },
  { to: '/icu-beds', icon: BedDouble, label: 'ICU & Beds', desc: 'Bed management' },
  { to: '/patients', icon: Users, label: 'Patients', desc: 'All records' },
  { to: '/resources', icon: Package, label: 'Resources', desc: 'Supply tracking' },
  { to: '/ai-predictions', icon: Brain, label: 'AI Predictions', desc: 'Forecasting' },
  { to: '/alerts', icon: Bell, label: 'Alerts Center', badge: true, desc: 'Notifications' },
  { to: '/special-emergency', icon: AlertTriangle, label: 'Special Emergency', emergency: true, desc: 'Mass casualty' },
];

export default function AppSidebar() {
  const location = useLocation();
  const { alerts, isEmergencyActive } = useEmergency();
  const { logout } = useAuth();
  const unreadAlerts = alerts.filter(a => !a.read).length;

  return (
    <aside className="w-[270px] h-screen sticky top-0 bg-gradient-to-b from-[hsl(20,95%,45%)] via-[hsl(24,95%,53%)] to-[hsl(24,95%,46%)] flex flex-col shrink-0 relative overflow-hidden shadow-2xl z-30">
      {/* Decorative background depth elements */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute -top-12 -right-12 w-44 h-44 rounded-full bg-white blur-3xl" />
        <div className="absolute top-1/2 -left-16 w-40 h-40 rounded-full bg-orange-300 blur-3xl" />
        <div className="absolute -bottom-12 -right-12 w-44 h-44 rounded-full bg-amber-400 blur-3xl" />
      </div>

      {/* Logo Header */}
      <div className="flex items-center gap-3.5 px-6 pt-7 pb-5 relative z-10 border-b border-white/10">
        <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md border border-white/25 flex items-center justify-center shadow-lg shadow-black/10">
          <Shield className="w-5.5 h-5.5 text-white drop-shadow" />
        </div>
        <div>
          <span className="text-xl font-black text-white tracking-tight leading-none block">UrHealth</span>
          <p className="text-[10px] text-white/70 font-bold tracking-widest uppercase mt-1">Command Center</p>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 px-3 py-4 space-y-1.5 relative z-10 overflow-y-auto scrollbar-thin">
        <p className="text-[10px] text-white/60 uppercase font-bold tracking-widest px-3 mb-2">Navigation</p>
        {navItems.map(item => {
          const isActive = location.pathname === item.to;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={`group relative flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                isActive
                  ? 'bg-white text-primary shadow-xl shadow-black/15 font-semibold'
                  : item.emergency
                  ? `text-white hover:bg-white/15 border border-white/30 ${isEmergencyActive ? 'bg-white/10' : ''}`
                  : 'text-white/85 hover:bg-white/15 hover:text-white'
              }`}
            >
              {/* Active left indicator bar */}
              {isActive && (
                <div className="absolute left-0 top-2 bottom-2 w-1.5 bg-primary rounded-r-full shadow-sm" />
              )}

              {/* Icon Badge */}
              <div
                className={`w-8.5 h-8.5 rounded-lg flex items-center justify-center shrink-0 transition-all duration-200 group-hover:scale-105 ${
                  isActive
                    ? 'bg-primary text-primary-foreground shadow-md shadow-primary/30'
                    : 'bg-white/15 border border-white/15 text-white group-hover:bg-white/25 group-hover:border-white/25'
                }`}
              >
                <item.icon className="w-4.5 h-4.5" />
              </div>

              {/* Label & Description */}
              <div className="flex-1 min-w-0">
                <span className={`block truncate ${isActive ? 'font-bold text-primary' : 'font-medium'}`}>{item.label}</span>
                <span className={`text-[10px] block truncate transition-colors ${isActive ? 'text-primary/70 font-medium' : 'text-white/65 group-hover:text-white/85'}`}>
                  {item.desc}
                </span>
              </div>

              {/* Badges & Indicators */}
              {item.badge && unreadAlerts > 0 && (
                <span className="bg-emergency text-emergency-foreground text-[10px] min-w-[20px] h-5 px-1.5 flex items-center justify-center rounded-full font-bold animate-pulse shadow-md">
                  {unreadAlerts}
                </span>
              )}
              {item.emergency && isEmergencyActive && (
                <span className="w-2.5 h-2.5 rounded-full bg-emergency animate-blink shadow-lg shadow-emergency/60" />
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Footer / Emergency Status / Logout */}
      <div className="px-4 py-3.5 relative z-10 border-t border-white/10 flex flex-col gap-2.5 bg-black/5">
        {isEmergencyActive ? (
          <div className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-emergency/25 border border-emergency/30 backdrop-blur-sm">
            <Activity className="w-4 h-4 text-white animate-pulse shrink-0" />
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold text-white tracking-wide uppercase">EMERGENCY ACTIVE</p>
              <p className="text-[10px] text-white/80 truncate">All systems on high alert</p>
            </div>
          </div>
        ) : (
          <p className="text-white/50 text-[11px] text-center font-medium py-1">UrHealth v2.0 — AI Command Center</p>
        )}
        <button
          onClick={logout}
          className="w-full py-2.5 text-xs font-bold text-red-600 bg-white hover:bg-red-50 hover:text-red-700 rounded-xl shadow-lg shadow-black/10 transition-all flex items-center justify-center gap-2 border border-red-100 active:scale-[0.98]"
        >
          <LogOut className="w-4 h-4" />
          Log out
        </button>
      </div>
    </aside>
  );
}
