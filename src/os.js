import { EOL, cpus, homedir, userInfo, arch } from 'os';

// Вывод информации об операционной системе
export const osInfo = (flag) => {
  switch (flag) {
    // Системный разделитель строк (End Of Line)
    case '--EOL':
      console.log(JSON.stringify(EOL));
      break;

    // Информация о процессорах: количество, модель, частота в ГГц
    case '--cpus': {
      const cpuList = cpus();
      console.log(`Total CPUs: ${cpuList.length}`);
      cpuList.forEach((cpu, i) => {
        const ghz = (cpu.speed / 1000).toFixed(2);
        console.log(`CPU ${i + 1}: ${cpu.model} — ${ghz} GHz`);
      });
      break;
    }

    // Домашняя директория текущего пользователя системы
    case '--homedir':
      console.log(homedir());
      break;

    // Системное имя пользователя (не то, что передаётся при запуске)
    case '--username':
      console.log(userInfo().username);
      break;

    // Архитектура процессора, под которую скомпилирован Node.js
    case '--architecture':
      console.log(arch());
      break;

    default:
      console.log('Invalid input');
  }
};
