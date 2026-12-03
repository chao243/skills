import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { join } from 'node:path';

const marketplace = 'chao243';
const sharedPlugin = `chao243-skills@${marketplace}`;
const herdrPlugin = `herdr-omp@${marketplace}`;
const defaults = {
  'omp-fast': {
    modelRoles: { default: 'iplay/iplay-ds-v4-flash' },
    defaultThinkingLevel: 'high',
  },
  'omp-worker': {
    modelRoles: { default: 'magpie/codex/gpt-6.2-sol' },
    defaultThinkingLevel: 'high',
  },
};

function omp(args, capture = false) {
  const result = spawnSync('omp', args, {
    encoding: 'utf8',
    env: { ...process.env, FORCE_COLOR: '0', NO_COLOR: '1' },
    stdio: ['ignore', capture ? 'pipe' : 'inherit', 'inherit'],
  });
  if (result.error) throw result.error;
  if (result.status !== 0) {
    throw new Error(`omp ${args.slice(0, 2).join(' ')} 失败（${result.signal ?? result.status}）`);
  }
  return result.stdout;
}

function installPlugins(source) {
  const installed = JSON.parse(omp(['plugin', 'list', '--json'], true)).marketplace;
  const userEntry = id => installed.find(item => item.id === id)?.entries.find(entry => entry.scope === 'user');
  const missing = [sharedPlugin, herdrPlugin].filter(id => !userEntry(id));
  const shared = userEntry(sharedPlugin);
  const hasBundledHerdr = shared && existsSync(join(shared.installPath, 'skills', 'herdr-omp', 'SKILL.md'));
  if (missing.length === 0 && !hasBundledHerdr) return;

  // OMP 的 marketplace list 当前只输出纯文本列表。
  const markets = omp(['plugin', 'marketplace', 'list'], true);
  if (/^\s+chao243[ \t]+/m.test(markets)) {
    omp(['plugin', 'marketplace', 'update', marketplace]);
  } else {
    omp(['plugin', 'marketplace', 'add', source]);
  }

  if (missing.length > 0) omp(['plugin', 'install', '--scope', 'user', ...missing]);
  if (hasBundledHerdr) omp(['plugin', 'upgrade', '--scope', 'user', sharedPlugin]);
}

function registerPresets() {
  const globalSettings = JSON.parse(omp(['config', 'list', '--scope', 'global', '--json'], true));
  const presets = globalSettings.modelPresets?.value ?? {};
  if (typeof presets !== 'object' || Array.isArray(presets)) {
    throw new Error('OMP 全局配置的 modelPresets 必须是映射。');
  }

  const added = [];
  for (const [name, preset] of Object.entries(defaults)) {
    if (presets[name] != null) continue;
    presets[name] = preset;
    added.push(name);
  }

  if (added.length === 0) {
    console.log('OMP 预设 omp-fast 和 omp-worker 已存在。');
    return;
  }

  const { value: saved } = JSON.parse(omp(['config', 'set', 'modelPresets', JSON.stringify(presets), '--json'], true));
  if (added.some(name => saved?.[name] == null)) {
    throw new Error('OMP 未保存全部预设。请重新运行安装脚本。');
  }
  console.log(`已添加 OMP 预设 ${added.join('、')}。`);
}

try {
  const args = process.argv.slice(2);
  if (args.length > 0) {
    const [mode, source = 'chao243/skills'] = args;
    if (mode !== '--install' || args.length > 2 || !source || source.startsWith('-')) {
      throw new Error('用法：node setup-omp.mjs [--install [市场来源]]');
    }
    installPlugins(source);
  }
  registerPresets();
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
