import React, { useState } from 'react';
import { Database, Search } from 'lucide-react';
import { useClinic } from '../store/ClinicContext';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Badge } from '../components/ui/Badge';
import { formatDateTime } from '../lib/format';
import { canViewAuditLog } from '../lib/rbac';
import { Navigate } from 'react-router-dom';
export const AuditLog = () => {
  const { state } = useClinic();
  const [searchTerm, setSearchTerm] = useState('');
  if (!canViewAuditLog(state.currentUser?.role)) {
    return <Navigate to="/" replace />;
  }
  const filteredLogs = state.auditLog.filter(
    (log) =>
    log.actorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.resource.toLowerCase().includes(searchTerm.toLowerCase()) ||
    log.details.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const getActionColor = (action: string) => {
    switch (action) {
      case 'CREATE':
        return 'success';
      case 'UPDATE':
        return 'warning';
      case 'DELETE':
        return 'danger';
      case 'LOGIN':
        return 'info';
      default:
        return 'default';
    }
  };
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Tizim audit jurnali</h1>
        <p className="text-sm text-slate-500 mt-1">
          Barcha tizim amaliyotlarining o'zgarmas yozuvi (Faqat Admin)
        </p>
      </div>

      <Card>
        <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-slate-50 rounded-t-xl">
          <div className="relative max-w-md w-full">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-slate-400" />
            </div>
            <Input
              type="text"
              placeholder="Audit jurnallarini qidirish..."
              className="pl-10 bg-white"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)} />
            
          </div>
          <div className="flex items-center text-sm text-slate-500">
            <Database className="h-4 w-4 mr-2" />
            {state.auditLog.length} Jami yozuvlar
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-600">
            <thead className="bg-white text-slate-700 uppercase text-xs font-semibold border-b border-slate-200">
              <tr>
                <th className="px-6 py-4">Vaqt</th>
                <th className="px-6 py-4">Foydalanuvchi</th>
                <th className="px-6 py-4">Amaliyot</th>
                <th className="px-6 py-4">Resurs</th>
                <th className="px-6 py-4">Tafsilotlar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {filteredLogs.length === 0 ?
              <tr>
                  <td
                  colSpan={5}
                  className="px-6 py-8 text-center text-slate-500">
                  
                    Qidiruvingizga mos audit yozuvlari topilmadi.
                  </td>
                </tr> :

              filteredLogs.map((log) =>
              <tr
                key={log.id}
                className="hover:bg-slate-50 transition-colors font-mono text-xs">
                
                    <td className="px-6 py-3 whitespace-nowrap text-slate-500">
                      {formatDateTime(log.timestamp)}
                    </td>
                    <td className="px-6 py-3">
                      <div className="font-medium text-slate-900 font-sans">
                        {log.actorName}
                      </div>
                      <div className="text-slate-500 font-sans text-xs">
                        {log.actorRole}
                      </div>
                    </td>
                    <td className="px-6 py-3">
                      <Badge variant={getActionColor(log.action) as any}>
                        {log.action}
                      </Badge>
                    </td>
                    <td className="px-6 py-3 font-semibold text-slate-700">
                      {log.resource}
                    </td>
                    <td
                  className="px-6 py-3 font-sans text-sm max-w-md truncate"
                  title={log.details}>
                  
                      {log.details}
                    </td>
                  </tr>
              )
              }
            </tbody>
          </table>
        </div>
      </Card>
    </div>);

};