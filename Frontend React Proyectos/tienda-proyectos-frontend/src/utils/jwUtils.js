export function decodificarToken(token) {
    const payload = token.split('.')[1];
    const payloadDecodificado = atob(payload.replace(/-/g, '+').replace(/_/g, '/'));
    return JSON.parse(payloadDecodificado);
}