import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useClinic } from '../store/ClinicContext';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { generateId } from '../lib/format';
import { api } from '../api';
export const PatientRegistration = () => {
  const navigate = useNavigate();
  const { state, dispatch } = useClinic();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: '',
    age: '',
    gender: 'Erkak',
    phoneNumber: '',
    address: '',
    assignedDoctorId: '',
    emergencyName: '',
    emergencyRelationship: '',
    emergencyPhone: ''
  });
  const handleChange = (
  e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
  {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
      return;
    }

    try {
      const newPatient = await api.createPatient({
        fullName: formData.fullName,
        age: parseInt(formData.age),
        gender: formData.gender,
        phoneNumber: formData.phoneNumber,
        address: formData.address,
        assignedDoctorId: formData.assignedDoctorId,
        emergencyContact: {
          name: formData.emergencyName,
          relationship: formData.emergencyRelationship,
          phone: formData.emergencyPhone
        },
        _actor: {
          name: state.currentUser?.name,
          role: state.currentUser?.role
        }
      });

      dispatch({
        type: 'ADD_PATIENT',
        payload: newPatient
      });

      navigate(`/patients/${newPatient.id}`);
    } catch (err) {
      console.error('Bemorni ro\'yxatga olishda xatolik:', err);
    }
  };
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Yangi bemorni ro'yxatga olish
        </h1>
        <p className="text-sm text-slate-500 mt-1">{step}-qadam (3 dan)</p>
      </div>

      <div className="flex items-center justify-between mb-8">
        {[1, 2, 3].map((s) =>
        <div key={s} className="flex flex-col items-center flex-1">
            <div
            className={`h-8 w-8 rounded-full flex items-center justify-center font-semibold text-sm ${step >= s ? 'bg-medical-600 text-white' : 'bg-slate-200 text-slate-500'}`}>
            
              {s}
            </div>
            <div className="text-xs mt-2 text-slate-500">
              {s === 1 ? "Shaxsiy ma'lumotlar" : s === 2 ? 'Favqulodda aloqa' : "Shifokor tayinlash"}
            </div>
          </div>
        )}
      </div>

      <Card>
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {step === 1 &&
            <div className="space-y-4">
                <Input
                label="To'liq ismi"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                required />
              
                <div className="grid grid-cols-2 gap-4">
                  <Input
                  label="Yoshi"
                  name="age"
                  type="number"
                  value={formData.age}
                  onChange={handleChange}
                  required />
                
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                      Jinsi
                    </label>
                    <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-medical-500">
                    
                      <option value="Erkak">Erkak</option>
                      <option value="Ayol">Ayol</option>
                      <option value="Boshqa">Boshqa</option>
                    </select>
                  </div>
                </div>
                <Input
                label="Telefon raqami"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleChange}
                required />
              
                <Input
                label="Manzil"
                name="address"
                value={formData.address}
                onChange={handleChange}
                required />
              
              </div>
            }

            {step === 2 &&
            <div className="space-y-4">
                <Input
                label="Favqulodda aloqa ismi"
                name="emergencyName"
                value={formData.emergencyName}
                onChange={handleChange}
                required />
              
                <Input
                label="Bemorga qarindoshligi"
                name="emergencyRelationship"
                value={formData.emergencyRelationship}
                onChange={handleChange}
                required />
              
                <Input
                label="Favqulodda telefon"
                name="emergencyPhone"
                value={formData.emergencyPhone}
                onChange={handleChange}
                required />
              
              </div>
            }

            {step === 3 &&
            <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Asosiy shifokorni tayinlash
                  </label>
                  <select
                  name="assignedDoctorId"
                  value={formData.assignedDoctorId}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-medical-500">
                  
                    <option value="">Shifokorni tanlang...</option>
                    {state.doctors.map((doc) =>
                  <option key={doc.id} value={doc.id}>
                        {doc.fullName} - {doc.specialty}
                      </option>
                  )}
                  </select>
                </div>

                <div className="bg-slate-50 p-4 rounded-lg mt-6">
                  <h4 className="font-medium text-slate-900 mb-2">Xulosa</h4>
                  <p className="text-sm text-slate-600">
                    Ismi: {formData.fullName}
                  </p>
                  <p className="text-sm text-slate-600">
                    Aloqa: {formData.phoneNumber}
                  </p>
                  <p className="text-sm text-slate-600">
                    Favqulodda: {formData.emergencyName} (
                    {formData.emergencyPhone})
                  </p>
                </div>
              </div>
            }

            <div className="flex justify-between pt-4 border-t border-slate-100">
              <Button
                type="button"
                variant="outline"
                onClick={() =>
                step > 1 ? setStep(step - 1) : navigate('/patients')
                }>
                
                {step === 1 ? 'Bekor qilish' : 'Orqaga'}
              </Button>
              <Button type="submit">
                {step === 3 ? "Ro'yxatga olishni yakunlash" : 'Keyingi qadam'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>);

};