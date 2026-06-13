import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Activity } from 'lucide-react';
import { useClinic } from '../store/ClinicContext';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Role } from '../store/types';
import { api } from '../api';
export const Login = () => {
  const { dispatch } = useClinic();
  const navigate = useNavigate();
  const handleLogin = async (role: Role) => {
    try {
      const { user } = await api.login(role);
      dispatch({
        type: 'LOGIN',
        payload: user
      });
      navigate('/');
    } catch (err) {
      console.error('Kirishda xatolik:', err);
      // Fallback: local login if server is down
      const user = {
        id: `u-${Date.now()}`,
        name: `Demo ${role}`,
        role
      };
      dispatch({ type: 'LOGIN', payload: user });
      navigate('/');
    }
  };
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <div className="h-12 w-12 bg-medical-700 rounded-xl flex items-center justify-center">
            <Activity className="h-8 w-8 text-white" />
          </div>
        </div>
        <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-slate-900">
          CareTrack Klinika
        </h2>
        <p className="mt-2 text-center text-sm text-slate-600">
          Tibbiy Yozuvlarni Boshqarish Tizimi
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <Card>
          <CardContent className="space-y-6">
            <div className="text-center mb-6">
              <h3 className="text-lg font-medium text-slate-900">
                Davom etish uchun rolni tanlang
              </h3>
              <p className="text-sm text-slate-500 mt-1">
                Bu demo uchun parol talab qilinmaydi
              </p>
            </div>

            <div className="space-y-3">
              <Button
                className="w-full justify-start text-left h-14 px-4"
                variant="outline"
                onClick={() => handleLogin('Administrator')}>
                
                <div>
                  <div className="font-semibold text-slate-900">
                    Administrator
                  </div>
                  <div className="text-xs text-slate-500 font-normal">
                    Barcha modullarga va sozlamalarga to'liq kirish
                  </div>
                </div>
              </Button>

              <Button
                className="w-full justify-start text-left h-14 px-4"
                variant="outline"
                onClick={() => handleLogin('Clinician')}>
                
                <div>
                  <div className="font-semibold text-slate-900">Shifokor</div>
                  <div className="text-xs text-slate-500 font-normal">
                    Bemorlar va tashxislarni boshqarish
                  </div>
                </div>
              </Button>

              <Button
                className="w-full justify-start text-left h-14 px-4"
                variant="outline"
                onClick={() => handleLogin('Receptionist')}>
                
                <div>
                  <div className="font-semibold text-slate-900">
                    Qabulxona xodimi
                  </div>
                  <div className="text-xs text-slate-500 font-normal">
                    Bemorlarni ro'yxatga olish, jadvallarni ko'rish
                  </div>
                </div>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>);

};