import React from 'react';
import { Users, Stethoscope, Activity, ClipboardList } from 'lucide-react';
import { useClinic } from '../store/ClinicContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { formatDateTime } from '../lib/format';
export const Dashboard = () => {
  const { state } = useClinic();
  const stats = [
  {
    name: 'Jami bemorlar',
    value: state.patients.length,
    icon: Users,
    color: 'text-blue-600',
    bg: 'bg-blue-100'
  },
  {
    name: 'Faol shifokorlar',
    value: state.doctors.length,
    icon: Stethoscope,
    color: 'text-emerald-600',
    bg: 'bg-emerald-100'
  },
  {
    name: 'Jami tashxislar',
    value: state.diagnoses.length,
    icon: Activity,
    color: 'text-purple-600',
    bg: 'bg-purple-100'
  },
  {
    name: "Kutilayotgan yo'llamalar",
    value: state.referrals.filter((r) => r.status === 'Pending').length,
    icon: ClipboardList,
    color: 'text-amber-600',
    bg: 'bg-amber-100'
  }];

  const recentActivity = state.auditLog.slice(0, 5);
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Boshqaruv paneli</h1>
        <p className="text-sm text-slate-500 mt-1">
          Xush kelibsiz, {state.currentUser?.name}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) =>
        <Card key={stat.name}>
            <CardContent className="p-5 flex items-center">
              <div className={`${stat.bg} p-3 rounded-lg`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-slate-500">
                  {stat.name}
                </p>
                <p className="text-2xl font-semibold text-slate-900">
                  {stat.value}
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Tizim umumiy ko'rinishi</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-center justify-center text-slate-400 bg-slate-50 rounded-lg border border-dashed border-slate-200">
              <div className="text-center">
                <Activity className="h-12 w-12 mx-auto text-slate-300 mb-3" />
                <p className="text-sm">Tizim statistikasi yuklanmoqda...</p>
                <p className="text-xs mt-1 text-slate-400">Bemorlar: {state.patients.length} | Shifokorlar: {state.doctors.length} | Tashxislar: {state.diagnoses.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>So'nggi faoliyat</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <ul className="divide-y divide-slate-100">
              {recentActivity.length === 0 ?
                <li className="p-4 text-center text-slate-500 text-sm">
                  Hozircha faoliyat yo'q
                </li>
              :
              recentActivity.map((activity) =>
              <li
                key={activity.id}
                className="p-4 hover:bg-slate-50 transition-colors">
                
                  <div className="flex space-x-3">
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-medium text-slate-900">
                          {activity.action} {activity.resource}
                        </h3>
                        <p className="text-xs text-slate-500">
                          {formatDateTime(activity.timestamp)}
                        </p>
                      </div>
                      <p className="text-sm text-slate-500">
                        {activity.details}
                      </p>
                      <p className="text-xs text-slate-400">
                        {activity.actorName} ({activity.actorRole})
                      </p>
                    </div>
                  </div>
                </li>
              )}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>);

};