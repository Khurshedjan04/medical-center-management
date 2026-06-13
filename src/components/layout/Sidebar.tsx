import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Stethoscope,
  FileText,
  Activity,
  ClipboardList,
  Settings,
  Database } from
'lucide-react';
import { useClinic } from '../../store/ClinicContext';
import {
  canViewDiagnoses,
  canViewAuditLog,
  canViewArchitecture } from
'../../lib/rbac';
export const Sidebar = () => {
  const { state } = useClinic();
  const role = state.currentUser?.role;
  const navItems = [
  {
    name: 'Boshqaruv paneli',
    path: '/',
    icon: LayoutDashboard,
    show: true
  },
  {
    name: 'Bemorlar',
    path: '/patients',
    icon: Users,
    show: true
  },
  {
    name: 'Shifokorlar',
    path: '/doctors',
    icon: Stethoscope,
    show: true
  },
  {
    name: 'Tashxislar',
    path: '/diagnoses',
    icon: Activity,
    show: canViewDiagnoses(role)
  },
  {
    name: "Yo'llamalar",
    path: '/referrals',
    icon: ClipboardList,
    show: true
  },
  {
    name: 'Hisobotlar',
    path: '/reports',
    icon: FileText,
    show: true
  },
  {
    name: 'Audit jurnali',
    path: '/audit',
    icon: Database,
    show: canViewAuditLog(role)
  },
  {
    name: 'Arxitektura',
    path: '/architecture',
    icon: Settings,
    show: canViewArchitecture(role)
  }];

  return (
    <div className="w-64 bg-slate-900 text-slate-300 flex flex-col h-full no-print">
      <div className="h-16 flex items-center px-6 bg-slate-950">
        <Activity className="h-6 w-6 text-medical-400 mr-2" />
        <span className="text-white font-bold text-lg tracking-wide">
          CareTrack
        </span>
      </div>

      <nav className="flex-1 py-4 space-y-1 px-3 overflow-y-auto">
        {navItems.
        filter((item) => item.show).
        map((item) =>
        <NavLink
          key={item.name}
          to={item.path}
          className={({ isActive }) =>
          `flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-colors ${isActive ? 'bg-medical-700 text-white' : 'hover:bg-slate-800 hover:text-white'}`
          }>
          
              <item.icon className="h-5 w-5 mr-3 flex-shrink-0" />
              {item.name}
            </NavLink>
        )}
      </nav>

      <div className="p-4 bg-slate-950">
        <div className="flex items-center">
          <div className="h-8 w-8 rounded-full bg-medical-800 flex items-center justify-center text-white font-medium text-sm">
            {state.currentUser?.name.charAt(0)}
          </div>
          <div className="ml-3">
            <p className="text-sm font-medium text-white">
              {state.currentUser?.name}
            </p>
            <p className="text-xs text-slate-400">{state.currentUser?.role}</p>
          </div>
        </div>
      </div>
    </div>);

};