import React, { useState } from 'react';
import { Plus, Search, Edit, Trash2, ClipboardList, Play, Pause, CheckCircle } from 'lucide-react';
import Modal from '../components/Modal';
import ProductionOrderForm from '../components/ProductionOrderForm';

interface ProductionOrder {
  id: string;
  orderNumber: string;
  product: string;
  quantity: number;
  plannedStart: string;
  plannedEnd: string;
  actualStart?: string;
  actualEnd?: string;
  status: 'planned' | 'running' | 'paused' | 'completed' | 'cancelled';
  priority: 'low' | 'normal' | 'high' | 'urgent';
  workCenter: string;
  progress: number;
}

export default function ProductionOrders() {
  const [orders, setOrders] = useState<ProductionOrder[]>([
    {
      id: '1',
      orderNumber: 'OP-2024-001',
      product: 'Peça Motor A320',
      quantity: 500,
      plannedStart: '2024-01-15T08:00',
      plannedEnd: '2024-01-15T16:00',
      actualStart: '2024-01-15T08:15',
      status: 'running',
      priority: 'high',
      workCenter: 'Centro 1 - Usinagem',
      progress: 65
    },
    {
      id: '2',
      orderNumber: 'OP-2024-002',
      product: 'Chassi B100',
      quantity: 200,
      plannedStart: '2024-01-16T07:00',
      plannedEnd: '2024-01-16T15:00',
      status: 'planned',
      priority: 'normal',
      workCenter: 'Centro 2 - Soldagem',
      progress: 0
    },
    {
      id: '3',
      orderNumber: 'OP-2024-003',
      product: 'Tampa Proteção C50',
      quantity: 1000,
      plannedStart: '2024-01-14T08:00',
      plannedEnd: '2024-01-14T18:00',
      actualStart: '2024-01-14T08:00',
      actualEnd: '2024-01-14T17:45',
      status: 'completed',
      priority: 'normal',
      workCenter: 'Centro 3 - Estampagem',
      progress: 100
    },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingOrder, setEditingOrder] = useState<ProductionOrder | null>(null);

  const filteredOrders = orders.filter(order =>
    order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.product.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAdd = () => {
    setEditingOrder(null);
    setShowModal(true);
  };

  const handleEdit = (order: ProductionOrder) => {
    setEditingOrder(order);
    setShowModal(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Tem certeza que deseja excluir esta ordem de produção?')) {
      setOrders(orders.filter(o => o.id !== id));
    }
  };

  const handleSave = (orderData: Omit<ProductionOrder, 'id'>) => {
    if (editingOrder) {
      setOrders(orders.map(o => 
        o.id === editingOrder.id 
          ? { ...orderData, id: editingOrder.id }
          : o
      ));
    } else {
      const newOrder: ProductionOrder = {
        ...orderData,
        id: Date.now().toString()
      };
      setOrders([...orders, newOrder]);
    }
    setShowModal(false);
  };

  const getStatusIcon = (status: ProductionOrder['status']) => {
    switch (status) {
      case 'running': return <Play className="w-4 h-4" />;
      case 'paused': return <Pause className="w-4 h-4" />;
      case 'completed': return <CheckCircle className="w-4 h-4" />;
      default: return <ClipboardList className="w-4 h-4" />;
    }
  };

  const getStatusColor = (status: ProductionOrder['status']) => {
    switch (status) {
      case 'running': return 'bg-green-100 text-green-800';
      case 'paused': return 'bg-yellow-100 text-yellow-800';
      case 'completed': return 'bg-blue-100 text-blue-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: ProductionOrder['status']) => {
    switch (status) {
      case 'planned': return 'Planejada';
      case 'running': return 'Em Execução';
      case 'paused': return 'Pausada';
      case 'completed': return 'Concluída';
      case 'cancelled': return 'Cancelada';
    }
  };

  const getPriorityColor = (priority: ProductionOrder['priority']) => {
    switch (priority) {
      case 'urgent': return 'bg-red-500';
      case 'high': return 'bg-orange-500';
      case 'normal': return 'bg-blue-500';
      case 'low': return 'bg-gray-500';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">Ordens de Produção</h1>
        <button
          onClick={handleAdd}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Nova Ordem</span>
        </button>
      </div>

      {/* Filtros */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar ordens..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div className="flex space-x-3">
            <select className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
              <option value="">Todos os status</option>
              <option value="planned">Planejada</option>
              <option value="running">Em Execução</option>
              <option value="completed">Concluída</option>
            </select>
            <select className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
              <option value="">Todas as prioridades</option>
              <option value="urgent">Urgente</option>
              <option value="high">Alta</option>
              <option value="normal">Normal</option>
              <option value="low">Baixa</option>
            </select>
          </div>
        </div>
      </div>

      {/* Lista de Ordens */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Ordem</th>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Produto</th>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Quantidade</th>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Centro de Trabalho</th>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Progresso</th>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Status</th>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Prioridade</th>
                <th className="text-left py-3 px-6 font-medium text-gray-900">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-6 font-mono text-sm">{order.orderNumber}</td>
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-3">
                      <ClipboardList className="w-5 h-5 text-gray-400" />
                      <span className="font-medium text-gray-900">{order.product}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6 text-gray-600">{order.quantity} un</td>
                  <td className="py-4 px-6 text-gray-600">{order.workCenter}</td>
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-2">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${order.progress}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium text-gray-600 w-12">{order.progress}%</span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full flex items-center space-x-1 ${getStatusColor(order.status)}`}>
                        {getStatusIcon(order.status)}
                        <span>{getStatusText(order.status)}</span>
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center">
                      <div className={`w-3 h-3 rounded-full ${getPriorityColor(order.priority)} mr-2`}></div>
                      <span className="text-sm text-gray-600 capitalize">{order.priority}</span>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleEdit(order)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(order.id)}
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
        title={editingOrder ? 'Editar Ordem de Produção' : 'Nova Ordem de Produção'}
      >
        <ProductionOrderForm
          order={editingOrder}
          onSave={handleSave}
          onCancel={() => setShowModal(false)}
        />
      </Modal>
    </div>
  );
}