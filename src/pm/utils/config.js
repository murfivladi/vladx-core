/**
 * VladPM Config Utilities
 */

const fs = require('fs');
const path = require('path');
const os = require('os');

const CONFIG_DIR = path.join(os.homedir(), '.vladpm');
const CONFIG_FILE = path.join(CONFIG_DIR, 'config.json');
const VLADX_JSON = 'vladx.json';
const VLADX_LOCK = 'vladx-lock.json';
const MODULES_DIR = 'vladx_modules';

// Default registry URL
const DEFAULT_REGISTRY = 'http://185.105.108.233:6789';

function ensureConfigDir() {
    if (!fs.existsSync(CONFIG_DIR)) {
        fs.mkdirSync(CONFIG_DIR, { recursive: true });
    }
}

function getConfig() {
    ensureConfigDir();
    if (fs.existsSync(CONFIG_FILE)) {
        return JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf8'));
    }
    return { registry: DEFAULT_REGISTRY };
}

function saveConfig(config) {
    ensureConfigDir();
    fs.writeFileSync(CONFIG_FILE, JSON.stringify(config, null, 2));
}

function getToken() {
    const config = getConfig();
    return config.token || null;
}

function setToken(token, username) {
    const config = getConfig();
    config.token = token;
    config.username = username;
    saveConfig(config);
}

function clearToken() {
    const config = getConfig();
    delete config.token;
    delete config.username;
    saveConfig(config);
}

function getRegistry() {
    const config = getConfig();
    return config.registry || DEFAULT_REGISTRY;
}

function getVladxJson(dir = process.cwd()) {
    const filePath = path.join(dir, VLADX_JSON);
    if (fs.existsSync(filePath)) {
        return JSON.parse(fs.readFileSync(filePath, 'utf8'));
    }
    return null;
}

function saveVladxJson(data, dir = process.cwd()) {
    const filePath = path.join(dir, VLADX_JSON);
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + '\n');
}

function getVladxLock(dir = process.cwd()) {
    const filePath = path.join(dir, VLADX_LOCK);
    if (fs.existsSync(filePath)) {
        return JSON.parse(fs.readFileSync(filePath, 'utf8'));
    }
    return { lockfileVersion: 1, dependencies: {} };
}

function saveVladxLock(data, dir = process.cwd()) {
    const filePath = path.join(dir, VLADX_LOCK);
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + '\n');
}

function getModulesDir(dir = process.cwd()) {
    return path.join(dir, MODULES_DIR);
}

function ensureModulesDir(dir = process.cwd()) {
    const modulesDir = getModulesDir(dir);
    if (!fs.existsSync(modulesDir)) {
        fs.mkdirSync(modulesDir, { recursive: true });
    }
    return modulesDir;
}

module.exports = {
    CONFIG_DIR,
    VLADX_JSON,
    VLADX_LOCK,
    MODULES_DIR,
    DEFAULT_REGISTRY,
    getConfig,
    saveConfig,
    getToken,
    setToken,
    clearToken,
    getRegistry,
    getVladxJson,
    saveVladxJson,
    getVladxLock,
    saveVladxLock,
    getModulesDir,
    ensureModulesDir
};
