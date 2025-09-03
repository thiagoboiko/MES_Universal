import React, { useState, useEffect } from 'react';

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

interface WorkCenterFormProps {
  workCenter?: WorkCenter | null;
  onSave: (workCenter: Omit<WorkCenter, 'id'>) => void;
  onCancel: () => void;
}

export default function WorkCenterForm({ workCenter, onSave, onCancel }: WorkCenterFormProps) {
  const [formData, setFormData] = useState({
    code: '',
    name: '',
    description: '',
    capacity: 8,
    currentLoad: 0,
    efficiency: 0,
    status: 'active' as WorkCenter['status'],
    operator: '',
    shift: '',
    location: ''
  });

  useEffect(() => {
    if (workCenter) {
      setFormData({
        code: workCenter.code,
        name: workCenter.name,
        description: workCenter.description,
        capacity: workCenter.capacity,
        currentLoad: workCenter.currentLoad,
        efficiency: workCenter.efficiency,
        status: workCenter.status,
        operator: workCenter.operator,
        shift: workCenter.shift,
        location: workCenter.location
      });
    } else {
      // Generate new center code
      const centerCode = `CT-${String(Date.now()).slice(-3)}`;
      setFormData(prev => ({ ...prev, code: centerCode }));
    }
  }, [workCenter]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'capacity' || name === 'currentLoad' || name === 'efficiency' ? Number(value) : value
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Código
          </label>
          <input
            type="text"
            name="code"
            value={formData.code}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
            readOnly={!!workCenter}
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Status
          </label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="active">Ativo</option>
            <option value="maintenance">Manutenção</option>
            <option value="inactive">Inativo</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Nome do Centro
        </label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Descrição
        </label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Localização
        </label>
        <input
          type="text"
          name="location"
          value={formData.location}
          onChange={handleChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Área A - Setor 1"
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Capacidade (horas/dia)
          </label>
          <input
            type="number"
            name="capacity"
            value={formData.capacity}
            onChange={handleChange}
            min="1"
            max="24"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Carga Atual (horas)
          </label>
          <input
            type="number"
            name="currentLoad"
            value={formData.currentLoad}
            onChange={handleChange}
            min="0"
            max={formData.capacity}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Operador
          </label>
          <input
            type="text"
            name="operator"
            value={formData.operator}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Turno
          </label>
          <select
            name="shift"
            value={formData.shift}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            required
          >
            <option value="">Selecione...</option>
            <option value="1º Turno">1º Turno (06:00-14:00)</option>
            <option value="2º Turno">2º Turno (14:00-22:00)</option>
            <option value="3º Turno">3º Turno (22:00-06:00)</option>
          </select>
        </div>
      </div>

      {workCenter && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Eficiência Atual (%)
          </label>
          <input
            type="number"
            name="efficiency"
            value={formData.efficiency}
            onChange={handleChange}
            min="0"
            max="100"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      )}

      <div className="flex space-x-3 pt-4">
        <button
          type="submit"
          className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
        >
          {workCenter ? 'Atualizar' : 'Criar'}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-400 transition-colors"
        >
          Cancelar
        </button>
      </div>
    </form>
  );
}