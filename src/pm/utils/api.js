/**
 * VladPM API Client
 */

const http = require('http');
const https = require('https');
const { URL } = require('url');
const { getRegistry, getToken } = require('./config.js');

function request(method, endpoint, data = null, options = {}) {
    return new Promise((resolve, reject) => {
        const registry = options.registry || getRegistry();
        const url = new URL(endpoint, registry);
        const isHttps = url.protocol === 'https:';
        const client = isHttps ? https : http;

        const reqOptions = {
            hostname: url.hostname,
            port: url.port || (isHttps ? 443 : 80),
            path: url.pathname + url.search,
            method: method,
            headers: {
                'Content-Type': 'application/json',
                'User-Agent': 'VladPM/1.0.0'
            }
        };

        // Add auth token if available
        const token = options.token || getToken();
        if (token) {
            reqOptions.headers['Authorization'] = `Bearer ${token}`;
        }

        // Add custom headers
        if (options.headers) {
            Object.assign(reqOptions.headers, options.headers);
        }

        const req = client.request(reqOptions, (res) => {
            let body = '';
            res.on('data', chunk => body += chunk);
            res.on('end', () => {
                try {
                    const parsed = body ? JSON.parse(body) : {};
                    if (res.statusCode >= 200 && res.statusCode < 300) {
                        resolve({ status: res.statusCode, data: parsed });
                    } else {
                        reject(new Error(parsed.error || parsed.message || `HTTP ${res.statusCode}`));
                    }
                } catch (e) {
                    if (res.statusCode >= 200 && res.statusCode < 300) {
                        resolve({ status: res.statusCode, data: body });
                    } else {
                        reject(new Error(`HTTP ${res.statusCode}: ${body}`));
                    }
                }
            });
        });

        req.on('error', (e) => {
            if (e.code === 'ECONNREFUSED') {
                reject(new Error('Impossibile connettersi al registry. Verifica che vladpm-server sia in esecuzione.'));
            } else {
                reject(e);
            }
        });

        if (data) {
            const payload = typeof data === 'string' ? data : JSON.stringify(data);
            req.write(payload);
        }

        req.end();
    });
}

async function get(endpoint, options = {}) {
    return request('GET', endpoint, null, options);
}

async function post(endpoint, data, options = {}) {
    return request('POST', endpoint, data, options);
}

async function put(endpoint, data, options = {}) {
    return request('PUT', endpoint, data, options);
}

async function del(endpoint, options = {}) {
    return request('DELETE', endpoint, null, options);
}

// Package-specific API calls
async function login(username, password) {
    return post('/auth/login', { username, password });
}

async function register(username, email, password) {
    return post('/auth/register', { username, email, password });
}

async function getPackage(name) {
    return get(`/packages/${encodeURIComponent(name)}`);
}

async function getPackageVersion(name, version) {
    return get(`/packages/${encodeURIComponent(name)}/${encodeURIComponent(version)}`);
}

async function publishPackage(packageData) {
    return put(`/packages/${encodeURIComponent(packageData.name)}`, packageData);
}

async function searchPackages(query) {
    return get(`/search?q=${encodeURIComponent(query)}`);
}

async function unpublishPackage(name) {
    return del(`/packages/${encodeURIComponent(name)}`);
}

module.exports = {
    request,
    get,
    post,
    put,
    del,
    login,
    register,
    getPackage,
    getPackageVersion,
    publishPackage,
    searchPackages,
    unpublishPackage
};
