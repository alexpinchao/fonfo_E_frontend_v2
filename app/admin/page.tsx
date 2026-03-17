import React from 'react';

export default function AdminDashboardPage() {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
      <h2 className="text-2xl font-bold text-[#002030] mb-4">
        Bienvenido al Panel de Control
      </h2>
      <p className="text-gray-600">
        Desde aquí podrás gestionar las noticias, becas y usuarios de Fondo Educar.
        Esta es un área protegida, ¡solo los administradores pueden ver esto!
      </p>
      
      {/* Aquí luego agregaremos las tarjetas de resumen y estadísticas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <div className="p-6 bg-blue-50 rounded-xl border border-blue-100">
          <h3 className="font-semibold text-blue-900">Total Usuarios</h3>
          <p className="text-3xl font-bold text-brand-primary mt-2">150</p>
        </div>
        <div className="p-6 bg-green-50 rounded-xl border border-green-100">
          <h3 className="font-semibold text-green-900">Becas Activas</h3>
          <p className="text-3xl font-bold text-green-600 mt-2">12</p>
        </div>
        <div className="p-6 bg-purple-50 rounded-xl border border-purple-100">
          <h3 className="font-semibold text-purple-900">Noticias Publicadas</h3>
          <p className="text-3xl font-bold text-purple-600 mt-2">45</p>
        </div>
      </div>
    </div>
  );
}