import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, Search, LogOut } from 'lucide-react';
import { useClinic } from '../../store/ClinicContext';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
export const Topbar = () => {
  const { state, dispatch } = useClinic();
  const navigate = useNavigate();
  const handleLogout = () => {
    dispatch({
      type: 'LOGOUT'
    });
    navigate('/login');
  };
  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 no-print">
      <div className="flex-1 flex items-center">
        <div className="max-w-md w-full relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-slate-400" />
          </div>
          <input
            type="text"
            placeholder="Bemorlar, shifokorlar yoki ICD kodlarini qidirish..."
            className="block w-full pl-10 pr-3 py-2 border border-slate-200 rounded-lg leading-5 bg-slate-50 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-medical-500 focus:border-medical-500 sm:text-sm transition-colors" />
          
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <button className="relative p-2 text-slate-400 hover:text-slate-500 transition-colors">
          <Bell className="h-5 w-5" />
          <span className="absolute top-1.5 right-1.5 block h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white" />
        </button>

        <div className="h-6 w-px bg-slate-200" />

        <div className="flex items-center space-x-3">
          <Badge variant="info" className="hidden sm:inline-flex">
            {state.currentUser?.role}
          </Badge>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleLogout}
            className="text-slate-500">
            
            <LogOut className="h-4 w-4 mr-2" />
            Chiqish
          </Button>
        </div>
      </div>
    </header>);

};