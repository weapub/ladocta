// Encabezados CORS compartidos: la app Android (origen https://localhost)
// y el servidor de desarrollo llaman a estas funciones desde otro origen.
// Devuelve true si la solicitud era un preflight y ya fue respondida.
export function applyCors(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return true;
  }
  return false;
}
