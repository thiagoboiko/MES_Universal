import React, { useState } from 'react';
import { Plus, Search, Edit, Trash2, Package, AlertCircle } from 'lucide-react';
import Modal from '../components/Modal';
import MaterialForm from '../components/MaterialForm';

interface Material {
  id: string;
  code: string;
  name: string;
  category: string;
  unit: string;
  stock: number;
  minStock: number;
  supplier: string;
  status: 'active' | 'inactive';
}

export default function Materials() {
  const [materials, setMaterials] = useState<Material[]>([
    {
      id: '1',
      code: 'MAT-001',
      name: 'Chapa de Aço Carbono 1020',
      category: 'Matéria Prima',
      unit: 'kg',
      stock: 150,
      minStock: 50,
      supplier: 'Usiminas',
      status: 'active'
    },
    {
      id: '2',
      code: 'MAT-002',
      name: 'Parafuso M6x20',
      category: 'Componente',
      unit: 'un',
      stock: 25,
      minStock: 100,
      supplier: 'Parafusos Brasil',
      status: 'active'
    },
    {
      id: '3',
      code: 'MAT-003',
      name: 'Tinta Azul RAL 5015',
      category: 'Acabamento',
      unit: 'L',
      stock: 75,
      minStock: 30,
      supplier: 'Tintas São Paulo',
      status: 'active'
    },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingMaterial, setEditingMaterial] = useState<Material | null>(null);

  const filteredMaterials = materials.filter(material =>
    material.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    material.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAdd = () => {
    setEditingMaterial(null);
    setShowModal(true);
  };

  const handleEdit = (material: Material) => {
    setEditingMaterial(material);
    setShowModal(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Tem certeza que deseja excluir este material?')) {
      setMaterials(materials.filter(m => m.id !== id));
    }
  };

  const handleSave = (materialData: Omit<Material, 'id'>) => {
    if (editingMaterial) {
      setMaterials(materials.map(m => 
        m.id === editingMaterial.id 
          ? { ...materialData, id: editingMaterial.id }
          : m
      ));
    } else {
      const newMaterial: Material = {
        ...materialData,
        id: Date.now().toString()
      };
      setMaterials([...materials, newMaterial]);
    }
    setShowModal(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Gestão de Materiais</h1>
        <button
          onClick={handleAdd}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Novo Material</span>
        </button>
      </div>

      {/* Filtros */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar materiais..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div className="flex space-x-3">
            <select className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
              <option value="">Todas as categorias</option>
              <option value="Matéria Prima">Matéria Prima</option>
              <option value="Componente">Componente</option>
              <option value="Acabamento">Acabamento</option>
            </select>
            <select className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
              <option value="">Todos os status</option>
              <option value="active">Ativo</option>
              <option value="inactive">Inativo</option>
            </select>
          </div>
        </div>
      </div>

      {/* Lista de Materiais */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Código</th>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Material</th>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Categoria</th>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Estoque</th>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Fornecedor</th>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Status</th>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredMaterials.map((material) => (
                <tr key={material.id} className="hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-6 font-mono text-sm">{material.code}</td>
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-3">
                      <Package className="w-5 h-5 text-gray-400" />
                      <span className="font-medium text-gray-900">{material.name}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-gray-600">{material.category}</td>
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-2">
                      <span className={`font-medium ${
                        material.stock <= material.minStock ? 'text-red-600' : 'text-gray-900'
                      }`}>
                        {material.stock} {material.unit}
                      </span>
                      {material.stock <= material.minStock && (
                        <AlertCircle className="w-4 h-4 text-red-500" />
                      )}
                    </div>
                    <span className="text-xs text-gray-500">Min: {material.minStock} {material.unit}</span>
                  </td>
                  <td className="py-4 px-6 text-gray-600">{material.supplier}</td>
                  <td className="py-4 px-6">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      material.status === 'active' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {material.status === 'active' ? 'Ativo' : 'Inativo'}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleEdit(material)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(material.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={editingMaterial ? 'Editar Material' : 'Novo Material'}
      >
        <MaterialForm
          material={editingMaterial}
          onSave={handleSave}
          onCancel={() => setShowModal(false)}
        />
      </Modal>
    </div>
  );
}