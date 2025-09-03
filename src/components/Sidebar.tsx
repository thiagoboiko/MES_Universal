import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  ClipboardList,
  Settings,
  BarChart3,
  Factory,
  LogOut
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface SidebarProps {
  isOpen: boolean;
}

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Materiais', href: '/materials', icon: Package },
  { name: 'Ordens de Produção', href: '/production-orders', icon: ClipboardList },
  { name: 'Centros de Trabalho', href: '/work-centers', icon: Factory },
  { name: 'Relatórios', href: '/reports', icon: BarChart3 },
  { name: 'Configurações', href: '/settings', icon: Settings },
];

export default function Sidebar({ isOpen }: SidebarProps) {
  const { logout } = useAuth();

  return (
    <div className={`fixed left-0 top-0 h-full bg-slate-900 text-white transition-all duration-300 z-30 ${
      isOpen ? 'w-64' : 'w-16'
    }`}>
      <div className="p-4">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <Factory className="w-5 h-5" />
          </div>
          {isOpen && <span className="font-bold text-lg">MES Universal</span>}
        </div>
      </div>

      <nav className="mt-8">
        {navigation.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.name}
              to={item.href}
              className={({ isActive }) =>
                `flex items-center px-4 py-3 text-sm font-medium transition-colors hover:bg-slate-800 ${
                  isActive ? 'bg-blue-600 border-r-2 border-blue-400' : ''
                }`
              }
            >
              <Icon className="w-5 h-5" />
              {isOpen && <span className="ml-3">{item.name}</span>}
            </NavLink>
          );
        })}
      </nav>

      <div className="absolute bottom-4 left-0 right-0 px-4">
        <button
          onClick={logout}
          className="flex items-center w-full px-4 py-3 text-sm font-medium text-red-300 hover:bg-slate-800 hover:text-red-200 rounded-lg transition-colors"
        >
          <LogOut className="w-5 h-5" />
          {isOpen && <span className="ml-3">Sair</span>}
        </button>
      </div>
    </div>
  );
}