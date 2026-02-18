const cryptoGrid = document.getElementById('cryptoGrid');
const searchInput = document.getElementById('searchInput');
let cryptoData = [];

// Fetch top 20 coins from CoinGecko API
async function fetchCrypto() {
    try {
        const res = await fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=20&page=1&sparkline=false');
        const data = await res.json();
        cryptoData = data;
        displayCrypto(data);
    } catch (error) {
        cryptoGrid.innerHTML = `<p style="text-align:center;">Failed to load data. Try refreshing.</p>`;
        console.error(error);
    }
}

// Display crypto cards
function displayCrypto(coins) {
    cryptoGrid.innerHTML = '';
    coins.forEach(coin => {
        const card = document.createElement('div');
        card.className = 'crypto-card';
        card.innerHTML = `
            <img src="${coin.image}" alt="${coin.name}">
            <h2>${coin.name} (${coin.symbol.toUpperCase()})</h2>
            <p>Price: $<span class="${coin.price_change_percentage_24h >= 0 ? 'price-up' : 'price-down'}">${coin.current_price.toLocaleString()}</span></p>
            <p>24h Change: <span class="${coin.price_change_percentage_24h >= 0 ? 'price-up' : 'price-down'}">${coin.price_change_percentage_24h.toFixed(2)}%</span></p>
            <p>Market Cap: $${coin.market_cap.toLocaleString()}</p>
        `;
        cryptoGrid.appendChild(card);
    });
}

// Search functionality
searchInput.addEventListener('input', () => {
    const filtered = cryptoData.filter(c => 
        c.name.toLowerCase().includes(searchInput.value.toLowerCase()) ||
        c.symbol.toLowerCase().includes(searchInput.value.toLowerCase())
    );
    displayCrypto(filtered);
});

// Refresh data every 30 seconds
fetchCrypto();
setInterval(fetchCrypto, 30000);
