const apiKey = 'sb_publishable_tBMYUVi_TybPjWKRBoPjSQ_K34DJiEd'
const BASE_URL = 'https://vzchkiwbtnsuuvrzlwnu.supabase.co/rest/v1/';

export default async function request( path = '/', method = 'GET', data = null, accessToken = null){
    const options = {
        headers: {
            'apiKey': apiKey,
            'Authorization': `Bearer ${accessToken ||apiKey}`
        }
    };

    if (method !== 'GET'){
        options.method = method
        options.headers['Prefer'] = 'return-minimal'
    }

    if (data){
        options.headers['Content-Type'] = 'application/json'
        options.body = JSON.stringify(data)
    }

    const response = await fetch(`${BASE_URL}${path}`, options);

    if (!response.ok){
        throw new Error(`Error: ${response.status}`);
    }

    if ([201, 204].includes(response.status)){
        return null;
    }

    return response.json();
}
