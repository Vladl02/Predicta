// The only place that talks to the Go API. Vite forwards /api to localhost:8080 (see vite.config.js),
// and the browser sends the session cookie by itself.
async function request(method, path, body) {
  let res
  try {
    res = await fetch(`/api${path}`, {
      method,
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    })
  } catch {
    throw new Error('Serverul nu răspunde. Încearcă din nou.')
  }

  // Some responses have no JSON body: 204, or the proxy's 500 when the backend is stopped.
  const data = await res.json().catch(() => null)

  if (!res.ok) {
    const err = new Error(data?.error ?? `A apărut o eroare la server (${res.status}). Încearcă din nou.`)
    err.status = res.status
    throw err
  }
  return data
}

export const api = {
  get: (path) => request('GET', path),
  post: (path, body) => request('POST', path, body),
}
