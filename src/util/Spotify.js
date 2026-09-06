
/* Code Verifier */
const generateRandomString = (length) => {
  const possible = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  const values = crypto.getRandomValues(new Uint8Array(length));
  return values.reduce((acc, x) => acc + possible[x % possible.length], "");
}

/* Code Challenge */
const sha256 = async (plain) => {
  const encoder = new TextEncoder()
  const data = encoder.encode(plain)
  return window.crypto.subtle.digest('SHA-256', data)
}

const base64encode = (input) => {
  return btoa(String.fromCharCode(...new Uint8Array(input)))
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');
}

/* Request User Authorization */
const clientId = '78d9b0c5b2a041158beb3e5938b41bfc';
const redirectUri = window.location.origin + '/';

const Spotify = {
    async redirectToSpotify() {
        const codeVerifier  = generateRandomString(64);
        const hashed = await sha256(codeVerifier)
        const codeChallenge = base64encode(hashed);

        window.localStorage.setItem('code_verifier', codeVerifier);

        const scope = 'playlist-modify-public playlist-modify-private';
        const authUrl = new URL("https://accounts.spotify.com/authorize");

        const params =  {
            response_type: 'code',
            client_id: clientId,
            scope: scope,
            code_challenge_method: 'S256',
            code_challenge: codeChallenge,
            redirect_uri: redirectUri,
        };

        authUrl.search = new URLSearchParams(params).toString();
        window.location.href = authUrl.toString();
    },

    async getAccessToken() {
        const accessToken = window.localStorage.getItem('access_token');
        const expiresAt = window.localStorage.getItem('expires_at');

        if (accessToken && Date.now() < Number(expiresAt)) {
            return accessToken;
        }

        
        const urlParams = new URLSearchParams(window.location.search);
        const code = urlParams.get('code');

        if (code) {
            const codeVerifier = localStorage.getItem('code_verifier');
            const url = "https://accounts.spotify.com/api/token";
        
            const payload = {
                method: 'POST',
                headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: new URLSearchParams({
                    client_id: clientId,
                    grant_type: 'authorization_code',
                    code,
                    redirect_uri: redirectUri,
                    code_verifier: codeVerifier,
                }),
            };

            const body = await fetch(url, payload);
            const response = await body.json();

            if (response.access_token) {
                const expirationTime = Date.now() + response.expires_in * 1000;

                window.localStorage.setItem('access_token', response.access_token);
                window.localStorage.setItem('expires_at', expirationTime);
                window.history.pushState('Access Token', null, '/');
                return response.access_token;
            } else {
                console.error("Token exchange failed:", response);
                window.history.pushState('Access Token', null, '/');
                return null;
            };
        } else {
            Spotify.redirectToSpotify();
            return null
        } 
    },

    async search(term) {
        const accessToken = await Spotify.getAccessToken();
        return fetch(`https://api.spotify.com/v1/search?type=track&q=${term}&limit=10`, {
            headers: { 
                Authorization: `Bearer ${accessToken}`
            }
        }).then(response => {
            return response.json();
        }).then(jsonResponse => {
            if(!jsonResponse.tracks) {
                return [];
            }
            return jsonResponse.tracks.items.map(track => ({
                id: track.id,
                name: track.name,
                artist: track.artists[0].name, 
                album: track.album.name,
                uri: track.uri,
            }))
        })
    },

    async savePlaylist(name, trackUris) {
        if (!name || !trackUris.length) {
            return;
        }

        const accessToken = await Spotify.getAccessToken();
        const headers = {
            Authorization: `Bearer ${accessToken}`,
            'Content-Type': 'application/json'
        };
        
        const playlistResponse = await fetch(`https://api.spotify.com/v1/me/playlists`, {
                headers: headers,
                method: 'POST',
                body: JSON.stringify({ name: name, description: "New playlist description", public: true })
        });
        const playlistData = await playlistResponse.json();
        const playlistId = playlistData.id;
            
        return await fetch(`https://api.spotify.com/v1/playlists/${playlistId}/items`, {
                headers: headers,
                method: 'POST',
                body: JSON.stringify({ uris: trackUris })    
        });
    }
};
    

export default Spotify;