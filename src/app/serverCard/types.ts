// Тип для статуса сервера
type ServerStatus = 'online' | 'offline' | 'maintenance';

// Интерфейс данных сервера
interface IServer {
  id: string;
  name: string;
  os: string;
  ip: string;
  cpuUsage: number; // в процентах 0-100
  status: ServerStatus;
}
