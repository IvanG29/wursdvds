import React from 'react';

interface ServerCardProps {
  server: IServer;
}

const ServerCard: React.FC<ServerCardProps> = ({ server }) => {
  // Динамический цвет статуса
  const statusColors = {
    online: 'bg-green-500/10 text-green-500 border-green-500/20',
    offline: 'bg-red-500/10 text-red-500 border-red-500/20',
    maintenance: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
  };

  return (
    <div className="bg-[#161b22] p-6 rounded-2xl border border-slate-800 hover:border-blue-500/50 transition-all cursor-pointer group">
      <div className="flex justify-between items-start mb-4">
        <div className="p-3 bg-blue-500/10 rounded-xl group-hover:bg-blue-500/20 transition-colors">
          <span className="text-blue-500 text-xl">⚡</span>
        </div>
        <span className={`px-2 py-1 text-[10px] uppercase font-bold rounded border ${statusColors[server.status]}`}>
          {server.status}
        </span>
      </div>
      
      <h3 className="text-white font-semibold text-lg">{server.name} ({server.os})</h3>
      <p className="text-sm text-slate-500 mb-4 tracking-wide">IP: {server.ip}</p>
      
      {/* Прогресс-бар нагрузки */}
      <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
        <div 
          className={`h-full transition-all duration-500 ${server.cpuUsage > 80 ? 'bg-red-500' : 'bg-blue-500'}`}
          style={{ width: `${server.cpuUsage}%` }}
        ></div>
      </div>
      <div className="flex justify-between mt-2">
        <p className="text-[11px] text-slate-400">Нагрузка CPU</p>
        <p className="text-[11px] text-slate-300 font-medium">{server.cpuUsage}%</p>
      </div>
    </div>
  );
};

export default ServerCard;
