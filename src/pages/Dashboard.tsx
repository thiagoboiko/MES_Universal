import React from 'react';
import { TrendingUp, TrendingDown, Activity, AlertTriangle, CheckCircle, Clock, Factory, Users } from 'lucide-react';
import MetricCard from '../components/MetricCard';
import Chart from '../components/Chart';

export default function Dashboard() {
  const oeeData = [
    { name: 'Centro 1', value: 85 },
    { name: 'Centro 2', value: 92 },
    { name: 'Centro 3', value: 78 },
    { name: 'Centro 4', value: 88 },
  ];

  const productionData = [
    { time: '08:00', planned: 100, actual: 95 },
    { time: '10:00', planned: 200, actual: 185 },
    { time: '12:00', planned: 300, actual: 298 },
    { time: '14:00', planned: 400, actual: 385 },
    { time: '16:00', planned: 500, actual: 480 },
    { time: '18:00', planned: 600, actual: 575 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard de Produção</h1>
        <div className="flex items-center space-x-2 text-sm text-gray-500">
          <Clock className="w-4 h-4" />
          <span>Última atualização: {new Date().toLocaleTimeString('pt-BR')}</span>
        </div>
      </div>

      {/* Métricas Principais */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="OEE Geral"
          value="86.2%"
          change="+2.1%"
          trend="up"
          icon={Activity}
          color="blue"
        />
        <MetricCard
          title="Produção Hoje"
          value="1,247"
          change="+156"
          trend="up"
          icon={Factory}
          color="green"
        />
        <MetricCard
          title="Qualidade"
          value="98.7%"
          change="-0.3%"
          trend="down"
          icon={CheckCircle}
          color="emerald"
        />
        <MetricCard
          title="Alertas Ativos"
          value="3"
          change="+1"
          trend="up"
          icon={AlertTriangle}
          color="orange"
        />
      </div>

      {/* Gráficos */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">OEE por Centro de Trabalho</h3>
          <Chart data={oeeData} type="bar" />
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Produção Planejada vs Real</h3>
          <Chart data={productionData} type="line" />
        </div>
      </div>

      {/* Status dos Centros de Trabalho */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Status dos Centros de Trabalho</h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { name: 'Centro 1 - Corte', status: 'running', efficiency: 85, operator: 'Carlos Silva' },
              { name: 'Centro 2 - Montagem', status: 'running', efficiency: 92, operator: 'Ana Santos' },
              { name: 'Centro 3 - Pintura', status: 'maintenance', efficiency: 0, operator: 'Em manutenção' },
              { name: 'Centro 4 - Embalagem', status: 'running', efficiency: 88, operator: 'Pedro Costa' },
            ].map((center, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-gray-900">{center.name}</h4>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                    center.status === 'running' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-orange-100 text-orange-800'
                  }`}>
                    {center.status === 'running' ? 'Ativo' : 'Manutenção'}
                  </span>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Eficiência:</span>
                    <span className="font-medium">{center.efficiency}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${center.efficiency > 80 ? 'bg-green-500' : 'bg-orange-500'}`}
                      style={{ width: `${center.efficiency}%` }}
                    ></div>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Users className="w-4 h-4 mr-1" />
                    {center.operator}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}