import React, { useState } from 'react';
import { FileText, Download, Calendar, Filter, BarChart3, TrendingUp, PieChart } from 'lucide-react';

export default function Reports() {
  const [selectedReport, setSelectedReport] = useState('production');
  const [dateRange, setDateRange] = useState('today');

  const reports = [
    {
      id: 'production',
      name: 'Relatório de Produção',
      description: 'Análise detalhada da produção por período',
      icon: BarChart3,
      color: 'blue'
    },
    {
      id: 'efficiency',
      name: 'Eficiência (OEE)',
      description: 'Overall Equipment Effectiveness por centro',
      icon: TrendingUp,
      color: 'green'
    },
    {
      id: 'quality',
      name: 'Controle de Qualidade',
      description: 'Indicadores de qualidade e não conformidades',
      icon: PieChart,
      color: 'purple'
    },
    {
      id: 'materials',
      name: 'Consumo de Materiais',
      description: 'Rastreabilidade e consumo de materiais',
      icon: FileText,
      color: 'orange'
    }
  ];

  const productionData = [
    { center: 'Centro 1 - Usinagem', planned: 500, produced: 485, efficiency: 97 },
    { center: 'Centro 2 - Soldagem', planned: 300, produced: 295, efficiency: 98 },
    { center: 'Centro 3 - Estampagem', planned: 800, produced: 720, efficiency: 90 },
    { center: 'Centro 4 - Montagem', planned: 200, produced: 198, efficiency: 99 },
  ];

  const qualityData = [
    { parameter: 'Taxa de Aprovação', value: '98.7%', status: 'good' },
    { parameter: 'Defeitos por Milhão', value: '13', status: 'good' },
    { parameter: 'Retrabalho', value: '1.2%', status: 'warning' },
    { parameter: 'Refugo', value: '0.1%', status: 'good' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Relatórios e Análises</h1>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
          <Download className="w-4 h-4" />
          <span>Exportar</span>
        </button>
      </div>

      {/* Filtros */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Calendar className="w-4 h-4 text-gray-400" />
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="today">Hoje</option>
                <option value="week">Esta Semana</option>
                <option value="month">Este Mês</option>
                <option value="quarter">Este Trimestre</option>
                <option value="custom">Período Personalizado</option>
              </select>
            </div>
            
            <div className="flex items-center space-x-2">
              <Filter className="w-4 h-4 text-gray-400" />
              <select className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                <option value="">Todos os Centros</option>
                <option value="centro1">Centro 1 - Usinagem</option>
                <option value="centro2">Centro 2 - Soldagem</option>
                <option value="centro3">Centro 3 - Estampagem</option>
                <option value="centro4">Centro 4 - Montagem</option>
              </select>
            </div>
          </div>
          
          <div className="text-sm text-gray-500">
            Última atualização: {new Date().toLocaleString('pt-BR')}
          </div>
        </div>
      </div>

      {/* Seleção de Relatórios */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {reports.map((report) => {
          const Icon = report.icon;
          return (
            <button
              key={report.id}
              onClick={() => setSelectedReport(report.id)}
              className={`p-4 rounded-xl border-2 transition-all text-left ${
                selectedReport === report.id
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 bg-white hover:border-gray-300'
              }`}
            >
              <div className="flex items-center space-x-3 mb-2">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  report.color === 'blue' ? 'bg-blue-500' :
                  report.color === 'green' ? 'bg-green-500' :
                  report.color === 'purple' ? 'bg-purple-500' : 'bg-orange-500'
                }`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">{report.name}</h3>
                </div>
              </div>
              <p className="text-sm text-gray-600">{report.description}</p>
            </button>
          );
        })}
      </div>

      {/* Conteúdo do Relatório */}
      {selectedReport === 'production' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Relatório de Produção - Hoje</h3>
          </div>
          <div className="p-6">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 font-medium text-gray-900">Centro de Trabalho</th>
                    <th className="text-left py-3 font-medium text-gray-900">Planejado</th>
                    <th className="text-left py-3 font-medium text-gray-900">Produzido</th>
                    <th className="text-left py-3 font-medium text-gray-900">Eficiência</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {productionData.map((item, index) => (
                    <tr key={index}>
                      <td className="py-3 font-medium text-gray-900">{item.center}</td>
                      <td className="py-3 text-gray-600">{item.planned} un</td>
                      <td className="py-3 text-gray-600">{item.produced} un</td>
                      <td className="py-3">
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                          item.efficiency >= 95 ? 'bg-green-100 text-green-800' : 
                          item.efficiency >= 85 ? 'bg-yellow-100 text-yellow-800' : 
                          'bg-red-100 text-red-800'
                        }`}>
                          {item.efficiency}%
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {selectedReport === 'quality' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Controle de Qualidade - Hoje</h3>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {qualityData.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <span className="font-medium text-gray-900">{item.parameter}</span>
                  <span className={`px-3 py-1 text-sm font-medium rounded-full ${
                    item.status === 'good' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {selectedReport === 'efficiency' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Eficiência (OEE) - Hoje</h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {productionData.map((item, index) => (
                <div key={index} className="flex items-center space-x-4">
                  <span className="text-sm font-medium text-gray-600 w-48">{item.center}</span>
                  <div className="flex-1 bg-gray-200 rounded-full h-3">
                    <div
                      className={`h-3 rounded-full ${
                        item.efficiency >= 90 ? 'bg-green-500' : 
                        item.efficiency >= 75 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${item.efficiency}%` }}
                    ></div>
                  </div>
                  <span className="text-sm font-medium text-gray-900 w-12">{item.efficiency}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {selectedReport === 'materials' && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Consumo de Materiais - Hoje</h3>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {[
                { material: 'Chapa de Aço Carbono 1020', consumed: '85 kg', cost: 'R$ 425,00' },
                { material: 'Parafuso M6x20', consumed: '450 un', cost: 'R$ 135,00' },
                { material: 'Tinta Azul RAL 5015', consumed: '12 L', cost: 'R$ 360,00' },
                { material: 'Solda MIG/MAG', consumed: '25 kg', cost: 'R$ 375,00' },
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <div>
                    <h4 className="font-medium text-gray-900">{item.material}</h4>
                    <p className="text-sm text-gray-600">Consumido: {item.consumed}</p>
                  </div>
                  <span className="font-medium text-gray-900">{item.cost}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <div className="flex justify-between items-center">
                <span className="font-medium text-gray-900">Total do Dia:</span>
                <span className="text-lg font-bold text-blue-600">R$ 1.295,00</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}