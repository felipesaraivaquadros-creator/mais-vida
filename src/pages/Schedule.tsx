import React, { useState } from 'react';
import Layout from '../components/Layout';
import { useApp } from '../context/AppContext';
import { Doctor, Procedure } from '../types';
import { CLINIC_WHATSAPP } from '../constants';
import { CheckCircle, Calendar, Clock, ArrowLeft, Send } from 'lucide-react';

const steps = ['Especialidade', 'Médico', 'Procedimento', 'Data & Hora', 'Confirmar'];

const Schedule: React.FC = () => {
  const { doctors, procedures, currentUser, addAppointment } = useApp();
  const [currentStep, setCurrentStep] = useState(0);
  const [completed, setCompleted] = useState(false);

  // Form State
  const [selectedSpecialty, setSelectedSpecialty] = useState('');
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [selectedProcedure, setSelectedProcedure] = useState<Procedure | null>(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [notes, setNotes] = useState('');

  // Derived Data
  const specialties = Array.from(new Set(doctors.map(d => d.specialty)));
  const filteredDoctors = doctors.filter(d => !selectedSpecialty || d.specialty === selectedSpecialty);
  const filteredProcedures = procedures.filter(p => !selectedSpecialty || p.specialtyLinked === selectedSpecialty || p.specialtyLinked === 'Todas');

  const handleNext = () => {
    if (currentStep < steps.length - 1) setCurrentStep(currentStep + 1);
  };

  const handleBack = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  const handleFinish = () => {
    if (!currentUser || !selectedDoctor || !selectedProcedure) return;

    // Save internally
    addAppointment({
      id: Date.now().toString(),
      userId: currentUser.id,
      doctorId: selectedDoctor.id,
      procedureId: selectedProcedure.name,
      date: selectedDate,
      time: selectedTime,
      notes,
      status: 'pending'
    });

    setCompleted(true);

    // Prepare WhatsApp Message
    const message = `
*Olá, gostaria de confirmar um agendamento via App Mais Vida!* 🏥

👤 *Paciente:* ${currentUser.name}
🆔 *CPF:* ${currentUser.cpf}
🩺 *Médico:* ${selectedDoctor.name} (${selectedDoctor.specialty})
📋 *Procedimento:* ${selectedProcedure.name}
💰 *Valor:* R$ ${selectedProcedure.price.toFixed(2)}
📅 *Data:* ${selectedDate}
⏰ *Horário:* ${selectedTime}
📝 *Obs:* ${notes || 'Nenhuma'}

_Aguardo a confirmação._
    `.trim();

    const encoded = encodeURIComponent(message);
    const url = `https://wa.me/${CLINIC_WHATSAPP}?text=${encoded}`;
    
    // Open WhatsApp
    setTimeout(() => {
        window.open(url, '_blank');
    }, 1500);
  };

  if (completed) {
    return (
      <Layout>
        <div className="h-full flex flex-col items-center justify-center p-6 text-center">
          <div className="bg-green-100 p-6 rounded-full mb-6 animate-bounce">
             <CheckCircle size={64} className="text-green-600" />
          </div>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Solicitação Enviada!</h2>
          <p className="text-gray-500 max-w-md mb-8">
            Os dados foram enviados para o WhatsApp da nossa recepção. 
            Por favor, finalize a confirmação por lá.
          </p>
          <button 
            onClick={() => window.location.reload()}
            className="px-8 py-3 bg-brand text-white rounded-lg font-semibold shadow-lg hover:shadow-xl hover:bg-brand-dark transition-all"
          >
            Novo Agendamento
          </button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-4xl mx-auto p-4 md:p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Novo Agendamento</h2>
        
        {/* Progress Bar */}
        <div className="flex justify-between mb-8 relative">
           <div className="absolute top-1/2 left-0 right-0 h-1 bg-gray-200 -z-10 transform -translate-y-1/2"></div>
           {steps.map((step, idx) => (
             <div key={idx} className="flex flex-col items-center bg-white px-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${idx <= currentStep ? 'bg-brand text-white' : 'bg-gray-200 text-gray-500'}`}>
                   {idx + 1}
                </div>
                <span className="hidden md:block text-xs mt-1 text-gray-500">{step}</span>
             </div>
           ))}
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 min-h-[400px]">
          
          {/* Step 1: Specialty */}
          {currentStep === 0 && (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
               {specialties.map(spec => (
                 <button 
                   key={spec}
                   onClick={() => { setSelectedSpecialty(spec); handleNext(); }}
                   className="p-6 rounded-xl border-2 border-transparent bg-gray-50 hover:border-brand hover:bg-blue-50 transition-all text-center"
                 >
                   <span className="font-semibold text-gray-700">{spec}</span>
                 </button>
               ))}
            </div>
          )}

          {/* Step 2: Doctor */}
          {currentStep === 1 && (
            <div className="grid md:grid-cols-2 gap-4">
               {filteredDoctors.map(doc => (
                 <button 
                   key={doc.id}
                   onClick={() => { setSelectedDoctor(doc); handleNext(); }}
                   className={`flex items-center gap-4 p-4 rounded-xl border text-left transition-all ${selectedDoctor?.id === doc.id ? 'border-brand bg-blue-50 ring-1 ring-brand' : 'border-gray-100 hover:border-gray-300'}`}
                 >
                   <img src={doc.photoUrl} alt={doc.name} className="w-16 h-16 rounded-full object-cover bg-gray-200" />
                   <div>
                     <p className="font-bold text-gray-800">{doc.name}</p>
                     <p className="text-sm text-brand">{doc.specialty}</p>
                     <p className="text-xs text-gray-400 mt-1">{doc.crm}</p>
                   </div>
                 </button>
               ))}
            </div>
          )}

          {/* Step 3: Procedure */}
          {currentStep === 2 && (
             <div className="space-y-3">
               {filteredProcedures.map(proc => (
                 <button
                   key={proc.id}
                   onClick={() => { setSelectedProcedure(proc); handleNext(); }}
                   className={`w-full flex justify-between items-center p-4 rounded-xl border text-left transition-all ${selectedProcedure?.id === proc.id ? 'border-brand bg-blue-50 ring-1 ring-brand' : 'border-gray-100 hover:border-gray-300'}`}
                 >
                    <div>
                      <p className="font-bold text-gray-800">{proc.name}</p>
                      <p className="text-sm text-gray-500">{proc.description}</p>
                    </div>
                    <span className="font-semibold text-brand">
                      R$ {proc.price.toFixed(2)}
                    </span>
                 </button>
               ))}
             </div>
          )}

          {/* Step 4: Date & Time */}
          {currentStep === 3 && (
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                 <label className="block text-sm font-medium text-gray-700 mb-2">Selecione a Data</label>
                 <input 
                   type="date" 
                   className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-brand"
                   min={new Date().toISOString().split('T')[0]}
                   onChange={(e) => setSelectedDate(e.target.value)}
                   value={selectedDate}
                 />
                 <div className="mt-4 p-4 bg-yellow-50 text-yellow-800 text-sm rounded-lg">
                   Selecione uma data para ver os horários do {selectedDoctor?.name}.
                 </div>
              </div>
              <div className={`${!selectedDate ? 'opacity-50 pointer-events-none' : ''}`}>
                 <label className="block text-sm font-medium text-gray-700 mb-2">Horários Disponíveis</label>
                 <div className="grid grid-cols-3 gap-2">
                    {selectedDoctor?.availableHours.map(time => (
                      <button
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`py-2 px-1 rounded border text-sm transition-all ${selectedTime === time ? 'bg-brand text-white border-brand' : 'border-gray-200 hover:border-gray-400'}`}
                      >
                        {time}
                      </button>
                    ))}
                 </div>
              </div>
            </div>
          )}

          {/* Step 5: Summary */}
          {currentStep === 4 && selectedDoctor && selectedProcedure && (
            <div className="space-y-6">
               <div className="bg-gray-50 p-6 rounded-xl space-y-4">
                  <div className="flex justify-between border-b pb-2">
                    <span className="text-gray-500">Médico</span>
                    <span className="font-semibold">{selectedDoctor.name}</span>
                  </div>
                  <div className="flex justify-between border-b pb-2">
                    <span className="text-gray-500">Procedimento</span>
                    <span className="font-semibold">{selectedProcedure.name}</span>
                  </div>
                  <div className="flex justify-between border-b pb-2">
                    <span className="text-gray-500">Data e Hora</span>
                    <span className="font-semibold">{selectedDate} às {selectedTime}</span>
                  </div>
                  <div className="flex justify-between text-lg">
                    <span className="text-gray-500">Valor Total</span>
                    <span className="font-bold text-brand">R$ {selectedProcedure.price.toFixed(2)}</span>
                  </div>
               </div>

               <div>
                 <label className="block text-sm font-medium text-gray-700 mb-2">Observações (Opcional)</label>
                 <textarea 
                   rows={3}
                   className="w-full p-3 border rounded-lg outline-none focus:ring-2 focus:ring-brand"
                   placeholder="Ex: Tenho alergia a dipirona..."
                   value={notes}
                   onChange={e => setNotes(e.target.value)}
                 />
               </div>
            </div>
          )}
        </div>

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-6">
           <button 
             onClick={handleBack}
             disabled={currentStep === 0}
             className="flex items-center gap-2 px-6 py-3 text-gray-600 font-medium hover:bg-gray-100 rounded-lg disabled:opacity-50 transition"
           >
             <ArrowLeft size={20} /> Voltar
           </button>

           {currentStep === steps.length - 1 ? (
             <button 
               onClick={handleFinish}
               disabled={!selectedDate || !selectedTime}
               className="flex items-center gap-2 px-8 py-3 bg-green-600 text-white font-semibold rounded-lg shadow hover:bg-green-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
             >
               <Send size={20} /> Enviar Agendamento
             </button>
           ) : (
             <button 
               onClick={handleNext}
               disabled={
                 (currentStep === 0 && !selectedSpecialty) ||
                 (currentStep === 1 && !selectedDoctor) ||
                 (currentStep === 2 && !selectedProcedure) ||
                 (currentStep === 3 && (!selectedDate || !selectedTime))
               }
               className="flex items-center gap-2 px-8 py-3 bg-brand text-white font-semibold rounded-lg shadow hover:bg-brand-dark transition disabled:opacity-50 disabled:cursor-not-allowed"
             >
               Continuar
             </button>
           )}
        </div>

      </div>
    </Layout>
  );
};

export default Schedule;