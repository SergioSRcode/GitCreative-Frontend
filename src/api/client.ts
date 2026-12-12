const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

function getToken(): string | null {
  return localStorage.getItem('authToken');
}

function authHeaders(): HeadersInit {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: authHeaders(),
  });

  if (!res.ok) throw new ApiError(`GET ${path} failed: ${res.status}`, res.status);
  return res.json();
}

async function post<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    method: 'POST',
    headers: { 
      ...authHeaders(), 
      'Content-Type': 'application/json' 
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) throw new ApiError(`POST ${path} failed: ${res.status}`, res.status);
  return res.json();
}

async function postBinary<T>(path: string, data: Blob): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    method: 'POST',
    headers: {
      ...authHeaders(),
      'Content-Type': 'application/octet-stream',
    },
    body: data,
  });

  if (!res.ok) throw new ApiError(`POST ${path} failed: ${res.status}`, res.status);
  return res.json();
}

async function getBinary(path: string): Promise<ArrayBuffer> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: authHeaders(),
  });

  if (!res.ok) throw new ApiError(`GET ${path} failed: ${res.status}`, res.status);
  return res.arrayBuffer();
}

async function del(path: string): Promise<void> {
  const res = await fetch(`${BASE_URL}${path}`, {
    method: 'DELETE',
    headers: authHeaders(),
  });

  if (!res.ok) throw new ApiError(`DELETE ${path} failed: ${res.status}`, res.status);
}

async function patch<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    method:  'PATCH',
    headers: { ...authHeaders(), 'Content-Type': 'application/json' },
    body:    JSON.stringify(body),
  });

  if (!res.ok) throw new ApiError(`PATCH ${path} failed: ${res.status}`, res.status);

  return res.json();
}

async function putBinary<T>(path: string, data: Blob): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    method:  'PUT',
    headers: { ...authHeaders(), 'Content-Type': 'application/octet-stream' },
    body:    data,
  });

  if (!res.ok) throw new ApiError(`PUT ${path} failed: ${res.status}`, res.status);
  return res.json();
}

export const apiClient = { get, post, patch, postBinary, putBinary, getBinary, del };