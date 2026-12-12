import { spawn } from 'node:child_process';

const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
const children = [];
let isStopping = false;

const stop = (exitCode = 0) => {
  if (isStopping) return;
  isStopping = true;
  children.forEach((child) => child.kill('SIGTERM'));
  process.exit(exitCode);
};

const run = (args) => {
  const child = spawn(npm, args, {
    stdio: 'inherit',
    env: process.env,
  });

  children.push(child);
  child.on('error', () => stop(1));
  child.on('exit', (code) => {
    if (!isStopping) stop(code ?? 1);
  });
};

process.on('SIGINT', () => stop(0));
process.on('SIGTERM', () => stop(0));

run(['run', 'dev', '--workspace', 'backend']);
run(['run', 'dev', '--workspace', 'frontend', '--', ...process.argv.slice(2)]);
