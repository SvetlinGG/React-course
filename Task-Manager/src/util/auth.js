const apiKey = 'sb_publishable_tBMYUVi_TybPjWKRBoPjSQ_K34DJiEd';
const AUTH_URL = 'https://vzchkiwbtnsuuvrzlwnu.supabase.co/auth/v1';

async function authRequest(path, body, token) {
    const response = await fetch(`${AUTH_URL}${path}`, {
        method: 'POST',
        headers: {
            'apikeys': apiKey,
            'Content-Type': 'application/json',
            ...(token && { 'Authorization': `Bearer ${token}` }),
        },
        body: body ? JSON.stringify(body) : undefined,
    });

    if (response.status === 204) return null;

    const result = await response.json();
    if (!response.ok) {
        throw new Error(result.msg || result.error_description || result.message || 'Auth error');
    }
    return result;
}

export function signUp(email, password, fullName) {
    return authRequest('/signup', { email, password, data: { full_name: fullName } });
}

export function signIn(email, password) {
    return authRequest('/token?grant_type=password', { email, password });
}

export function signOut(accessToken) {
    return authRequest('/logout', null, accessToken);
}