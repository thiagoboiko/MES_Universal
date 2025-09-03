import React from 'react';

interface ChartProps {
  data: any[];
  type: 'bar' | 'line';
}

export default function Chart({ data, type }: ChartProps) {
  if (type === 'bar') {
    const maxValue = Math.max(...data.map(item => item.value));
    
    return (
      <div className="space-y-3">
        {data.map((item, index) => (
          <div key={index} className="flex items-center space-x-3">
            <span className="text-sm font-medium text-gray-600 w-20">{item.name}</span>
            <div className="flex-1 bg-gray-200 rounded-full h-3">
              <div
                className="bg-blue-500 h-3 rounded-full transition-all duration-300"
                style={{ width: `${(item.value / maxValue) * 100}%` }}
              ></div>
            </div>
            <span className="text-sm font-medium text-gray-900 w-12">{item.value}%</span>
          </div>
        ))}
      </div>
    );
  }

  if (type === 'line') {
    const maxValue = Math.max(...data.map(item => Math.max(item.planned, item.actual)));
    
    return (
      <div className="space-y-4">
        <div className="flex space-x-6 text-sm">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
            <span>Planejado</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
            <span>Real</span>
          </div>
        </div>
        
        <div className="space-y-2">
          {data.map((item, index) => (
            <div key={index} className="flex items-center space-x-3">
              <span className="text-sm font-medium text-gray-600 w-12">{item.time}</span>
              <div className="flex-1 relative">
                <div className="bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-500 h-2 rounded-full"
                    style={{ width: `${(item.planned / maxValue) * 100}%` }}
                  ></div>
                </div>
                <div className="bg-gray-200 rounded-full h-2 mt-1">
                  <div
                    className="bg-green-500 h-2 rounded-full"
                    style={{ width: `${(item.actual / maxValue) * 100}%` }}
                  ></div>
                </div>
              </div>
              <div className="text-sm text-gray-600 w-16 text-right">
                {item.planned}/{item.actual}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return null;
}