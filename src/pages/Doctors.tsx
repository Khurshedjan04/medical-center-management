import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Search, ChevronRight, Mail, Clock } from 'lucide-react';
import { useClinic } from '../store/ClinicContext';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Badge } from '../components/ui/Badge';
import { canManageDoctors } from '../lib/rbac';
export const Doctors = () => {
  const { state } = useClinic();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const filteredDoctors = state.doctors.filter(
    (d) =>
    d.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.specialty.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.department.toLowerCase().includes(searchTerm.toLowerCase())
  );
  const canManage = canManageDoctors(state.currentUser?.role);
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Shifokorlar</h1>
          <p className="text-sm text-slate-500 mt-1">
            Tibbiy xodimlar va jadvallarni boshqarish
          </p>
        </div>
        {canManage &&
        <Button>
            <Plus className="h-4 w-4 mr-2" />
            Shifokor qo'shish
          </Button>
        }
      </div>

      <Card>
        <div className="p-4 border-b border-slate-200">
          <div className="relative max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-slate-400" />
            </div>
            <Input
              type="text"
              placeholder="Ism, ixtisoslik yoki bo'lim bo'yicha qidirish..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)} />
            
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4 bg-slate-50">
          {filteredDoctors.length === 0 ?
          <div className="col-span-full py-8 text-center text-slate-500">
              Qidiruvingizga mos shifokor topilmadi.
            </div> :

          filteredDoctors.map((doctor) =>
          <Card
            key={doctor.id}
            className="hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => navigate(`/doctors/${doctor.id}`)}>
            
                <div className="p-5">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="h-10 w-10 rounded-full bg-medical-700 text-white flex items-center justify-center font-bold text-lg">
                        {doctor.fullName.replace('Dr. ', '').charAt(0)}
                      </div>
                      <div>
                        <h3 className="font-semibold text-slate-900">
                          {doctor.fullName}
                        </h3>
                        <p className="text-sm text-medical-600 font-medium">
                          {doctor.specialty}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 space-y-2">
                    <div className="flex items-center text-sm text-slate-600">
                      <Badge variant="outline" className="mr-2">
                        {doctor.department}
                      </Badge>
                    </div>
                    <div className="flex items-center text-sm text-slate-600">
                      <Mail className="h-4 w-4 mr-2 text-slate-400" />
                      {doctor.contactDetails}
                    </div>
                    <div className="flex items-center text-sm text-slate-600">
                      <Clock className="h-4 w-4 mr-2 text-slate-400" />
                      {doctor.availability}
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100 flex justify-end">
                    <Button
                  variant="ghost"
                  size="sm"
                  className="text-medical-700">
                  
                      Profilni ko'rish <ChevronRight className="h-4 w-4 ml-1" />
                    </Button>
                  </div>
                </div>
              </Card>
          )
          }
        </div>
      </Card>
    </div>);

};