import React, { useState } from 'react';
import { Plus, Search, Edit, Trash2, Factory, Settings, Activity, Users } from 'lucide-react';
import Modal from '../components/Modal';
import WorkCenterForm from '../components/WorkCenterForm';

interface WorkCenter {
  id: string;
  code: string;
  name: string;
  description: string;
  capacity: number;
  currentLoad: number;
  efficiency: number;
  status: 'active' | 'maintenance' | 'inactive';
  operator: string;
  shift: string;
  location: string;
}

export default function WorkCenters() {
  const [workCenters, setWorkCenters] = useState<WorkCenter[]>([
    {
      id: '1',
      code: 'CT-001',
      name: 'Centro de Usinagem CNC',
      description: 'Centro de usinagem para peças de precisão',
      capacity: 24,
      currentLoad: 18,
      efficiency: 85,
      status: 'active',
      operator: 'Carlos Silva',
      shift: '1º Turno',
      location: 'Área A - Setor 1'
    },
    {
      id: '2',
      code: 'CT-002',
      name: 'Linha de Soldagem',
      description: 'Linha automatizada de soldagem MIG/MAG',
      capacity: 32,
      currentLoad: 28,
      efficiency: 92,
      status: 'active',
      operator: 'Ana Santos',
      shift: '1º Turno',
      location: 'Área B - Setor 2'
    },
    {
      id: '3',
      code: 'CT-003',
      name: 'Prensa Hidráulica',
      description: 'Prensa para estampagem de chapas',
      capacity: 16,
      currentLoad: 0,
      efficiency: 0,
      status: 'maintenance',
      operator: 'Em manutenção',
      shift: '-',
      location: 'Área C - Setor 1'
    },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingCenter, setEditingCenter] = useState<WorkCenter | null>(null);

  const filteredCenters = workCenters.filter(center =>
    center.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    center.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAdd = () => {
    setEditingCenter(null);
    setShowModal(true);
  };

  const handleEdit = (center: WorkCenter) => {
    setEditingCenter(center);
    setShowModal(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Tem certeza que deseja excluir este centro de trabalho?')) {
      setWorkCenters(workCenters.filter(c => c.id !== id));
    }
  };

  const handleSave = (centerData: Omit<WorkCenter, 'id'>) => {
    if (editingCenter) {
      setWorkCenters(workCenters.map(c => 
        c.id === editingCenter.id 
          ? { ...centerData, id: editingCenter.id }
          : c
      ));
    } else {
      const newCenter: WorkCenter = {
        ...centerData,
        id: Date.now().toString()
      };
      setWorkCenters([...workCenters, newCenter]);
    }
    setShowModal(false);
  };

  const getStatusColor = (status: WorkCenter['status']) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'maintenance': return 'bg-orange-100 text-orange-800';
      case 'inactive': return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: WorkCenter['status']) => {
    switch (status) {
      case 'active': return 'Ativo';
      case 'maintenance': return 'Manutenção';
      case 'inactive': return 'Inativo';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Centros de Trabalho</h1>
        <button
          onClick={handleAdd}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Novo Centro</span>
        </button>
      </div>

      {/* Cards de Resumo */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
              <Factory className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Centros Ativos</p>
              <p className="text-2xl font-bold text-gray-900">
                {workCenters.filter(c => c.status === 'active').length}
              </p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Eficiência Média</p>
              <p className="text-2xl font-bold text-gray-900">
                {Math.round(workCenters.reduce((acc, c) => acc + c.efficiency, 0) / workCenters.length)}%
              </p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center">
              <Settings className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Em Manutenção</p>
              <p className="text-2xl font-bold text-gray-900">
                {workCenters.filter(c => c.status === 'maintenance').length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Filtros */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar centros..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <select className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
            <option value="">Todos os status</option>
            <option value="active">Ativo</option>
            <option value="maintenance">Manutenção</option>
            <option value="inactive">Inativo</option>
          </select>
        </div>
      </div>

      {/* Lista de Centros */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredCenters.map((center) => (
          <div key={center.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Factory className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{center.name}</h3>
                  <p className="text-sm text-gray-500">{center.code}</p>
                </div>
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={() => handleEdit(center)}
                  className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(center.id)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <p className="text-gray-600 text-sm mb-4">{center.description}</p>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Status:</span>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(center.status)}`}>
                  {getStatusText(center.status)}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Carga de Trabalho:</span>
                <span className="text-sm font-medium">
                  {center.currentLoad}/{center.capacity}h ({Math.round((center.currentLoad / center.capacity) * 100)}%)
                </span>
              </div>

              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={`h-2 rounded-full ${
                    (center.currentLoad / center.capacity) > 0.8 ? 'bg-red-500' : 'bg-blue-500'
                  }`}
                  style={{ width: `${(center.currentLoad / center.capacity) * 100}%` }}
                ></div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Eficiência:</span>
                <span className={`text-sm font-medium ${
                  center.efficiency >= 80 ? 'text-green-600' : 'text-orange-600'
                }`}>
                  {center.efficiency}%
                </span>
              </div>

              <div className="pt-2 border-t border-gray-200">
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <div className="flex items-center space-x-1">
                    <Users className="w-4 h-4" />
                    <span>{center.operator}</span>
                  </div>
                  <div>
                    <span>{center.shift}</span>
                  </div>
                </div>
                <p className="text-xs text-gray-500 mt-1">{center.location}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={editingCenter ? 'Editar Centro de Trabalho' : 'Novo Centro de Trabalho'}
      >
        <WorkCenterForm
          workCenter={editingCenter}
          onSave={handleSave}
          onCancel={() => setShowModal(false)}
        />
      </Modal>
    </div>
  );
}