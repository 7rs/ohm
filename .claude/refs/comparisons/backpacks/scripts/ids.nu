let ids = '["tagwiZkJ","vRYk0bv7","DMu0oBKf","SaCpeal4","fRiHVvU7","vvuO3ImH","u6dRKJwZ","nfn13YXA","nmoqTijg","b1fMg6sH","BAscRYKm"]' | url encode
http get -H {User-Agent: "modpack-research/1.0"} $"https://api.modrinth.com/v2/projects?ids=($ids)" | select id slug | to md
