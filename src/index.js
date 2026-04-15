import { createInterface } from 'readline';
import { homedir } from 'os';
import { handleCommand } from './commands.js';

// Получаем имя пользователя из аргументов запуска --username=Name
const args = process.argv.slice(2);
const usernameArg = args.find((a) => a.startsWith('--username='));
const username = usernameArg ? usernameArg.split('=')[1] : 'Anonymous';

// Начальная директория — домашняя папка пользователя
let currentDir = homedir();

// Приветствие при запуске
console.log(`Welcome to the File Manager, ${username}!`);
console.log(`You are currently in ${currentDir}`);

// Создаём интерфейс для чтения команд из консоли
const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
});

// Обработка команды .exit и Ctrl+C
const exit = () => {
  console.log(`\nThank you for using File Manager, ${username}, goodbye!`);
  process.exit(0);
};

rl.on('SIGINT', exit);

// Читаем команды от пользователя в цикле
rl.on('line', async (line) => {
  const input = line.trim();

  if (input === '.exit') {
    exit();
  }

  if (!input) {
    console.log(`You are currently in ${currentDir}`);
    return;
  }

  // Передаём команду обработчику и получаем новую директорию
  currentDir = await handleCommand(input, currentDir);
  console.log(`You are currently in ${currentDir}`);
});
