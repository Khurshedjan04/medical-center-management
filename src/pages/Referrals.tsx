import React from 'react';
import { ClipboardList, ArrowRight } from 'lucide-react';
import { useClinic } from '../store/ClinicContext';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { formatDate } from '../lib/format';
import { Button } from '../components/ui/Button';
export const Referrals = () => {
  const { state } = useClinic();
  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'Pending':
        return 'warning';
      case 'Approved':
        return 'info';
      case 'Completed':
        return 'success';
      case 'Cancelled':
        return 'danger';
      default:
        return 'default';
    }
  };
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Yo'llamalar</h1>
          <p className="text-sm text-slate-500 mt-1">
            Bo'limlararo bemor yo'llamalari
          </p>
        </div>
        <Button>
          <ClipboardList className="h-4 w-4 mr-2" />
          Yo'llama yaratish
        </Button>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-600">
            <thead className="bg-slate-50 text-slate-700 uppercase text-xs font-semibold border-b border-slate-200">
              <tr>
                <th className="px-6 py-4">Sana</th>
                <th className="px-6 py-4">Bemor</th>
                <th className="px-6 py-4">Kimdan</th>
                <th className="px-6 py-4">Qaysi bo'lim/shifokorga</th>
                <th className="px-6 py-4">Sabab</th>
                <th className="px-6 py-4">Holati</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {state.referrals.length === 0 ?
              <tr>
                  <td
                  colSpan={6}
                  className="px-6 py-8 text-center text-slate-500">
                  
                    Faol yo'llamalar yo'q.
                  </td>
                </tr> :

              state.referrals.map((referral) => {
                const patient = state.patients.find(
                  (p) => p.id === referral.patientId
                );
                const fromDoctor = state.doctors.find(
                  (d) => d.id === referral.fromDoctorId
                );
                const toDoctor = state.doctors.find(
                  (d) => d.id === referral.toDoctorId
                );
                return (
                  <tr
                    key={referral.id}
                    className="hover:bg-slate-50 transition-colors">
                    
                      <td className="px-6 py-4 whitespace-nowrap">
                        {formatDate(referral.date)}
                      </td>
                      <td className="px-6 py-4 font-medium text-slate-900">
                        {patient?.fullName}
                      </td>
                      <td className="px-6 py-4">{fromDoctor?.fullName}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-2">
                          <span className="font-medium text-slate-700">
                            {referral.toDepartment}
                          </span>
                          {toDoctor &&
                        <>
                              <ArrowRight className="h-3 w-3 text-slate-400" />
                              <span className="text-slate-500">
                                {toDoctor.fullName}
                              </span>
                            </>
                        }
                        </div>
                      </td>
                      <td
                      className="px-6 py-4 max-w-xs truncate"
                      title={referral.reason}>
                      
                        {referral.reason}
                      </td>
                      <td className="px-6 py-4">
                        <Badge
                        variant={getStatusVariant(referral.status) as any}>
                        
                          {referral.status === 'Pending' ? 'Kutilmoqda' :
                           referral.status === 'Approved' ? 'Tasdiqlangan' :
                           referral.status === 'Completed' ? 'Tugallangan' :
                           referral.status === 'Cancelled' ? 'Bekor qilingan' : referral.status}
                        </Badge>
                      </td>
                    </tr>);

              })
              }
            </tbody>
          </table>
        </div>
      </Card>
    </div>);

};