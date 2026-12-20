const apiKey = 'sb_publishable_tBMYUVi_TybPjWKRBoPjSQ_K34DJiEd'
const BASE_URL = 'https://vzchkiwbtnsuuvrzlwnu.supabase.co/rest/v1/';

export default async function request( path = '/', method = 'GET', data = null){
    const options = {
        headers: {
            'apiKey': apiKey,
            'Authorization': `Bearer ${apiKey}`
        }
    }
}
