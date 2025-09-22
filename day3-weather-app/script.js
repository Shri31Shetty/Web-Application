// ======================================== 

// ADVANCED JAVASCRIPT CONCEPTS 

// ======================================== 

 

console.log(' Advanced JavaScript Learning Started!'); 

 

// 1. PROMISES - Handle asynchronous operations 

function demonstratePromises() { 

    console.log('=== PROMISES DEMO ==='); 

     

    // Creating a Promise 

    function simulateAsyncOperation(shouldSucceed = true, delay = 1000) { 

        return new Promise((resolve, reject) => { 

            setTimeout(() => { 

                if (shouldSucceed) { 

                    resolve(` Operation completed after ${delay}ms`); 

                } else { 

                    reject(new Error(' Operation failed')); 

                } 

            }, delay); 

        }); 

    } 

     

    // Using Promises with .then() and .catch() 

    console.log('Starting async operation...'); 

     

    simulateAsyncOperation(true, 2000) 

        .then(result => { 

            console.log('Success:', result); 

            return 'Chained result'; 

        }) 

        .then(chainedResult => { 

            console.log('Chained:', chainedResult); 

        }) 

        .catch(error => { 

            console.error('Error:', error.message); 

        }) 

        .finally(() => { 

            console.log('Promise completed (finally block)'); 

        }); 

} 

 

// 2. ASYNC/AWAIT - Modern way to handle promises 

async function demonstrateAsyncAwait() { 

    console.log('=== ASYNC/AWAIT DEMO ==='); 

     

    function simulateAsyncOperation(shouldSucceed = true, delay = 1000) { 

        return new Promise((resolve, reject) => { 

            setTimeout(() => { 

                if (shouldSucceed) { 

                    resolve(` Operation completed after ${delay}ms`); 

                } else { 

                    reject(new Error(' Operation failed')); 

                } 

            }, delay); 

        }); 

    } 

     

    try { 

        console.log('Starting async/await operation...'); 

         

        const result1 = await simulateAsyncOperation(true, 1000); 

        console.log('First result:', result1); 

         

        const result2 = await simulateAsyncOperation(true, 500); 

        console.log('Second result:', result2); 

         

        // Multiple promises in parallel 

        const [result3, result4] = await Promise.all([ 

            simulateAsyncOperation(true, 800), 

            simulateAsyncOperation(true, 600) 

        ]); 

         

        console.log('Parallel results:', result3, result4); 

         

    } catch (error) { 

        console.error('Async/await error:', error.message); 

    } 

} 

 

// 3. FETCH API - Getting data from the internet 

async function demonstrateFetchAPI() { 

    console.log('=== FETCH API DEMO ==='); 

     

    try { 

        // Fetch from a free public API 

        console.log('Fetching data from API...'); 

         

        const response = await fetch('https://jsonplaceholder.typicode.com/posts/1'); 

         

        // Check if request was successful 

        if (!response.ok) { 

            throw new Error(`HTTP error! status: ${response.status}`); 

        } 

         

        const data = await response.json(); 

        console.log('API Response:', data); 

         

        return data; 

         

    } catch (error) { 

        console.error('Fetch error:', error.message); 

        throw error; 

    } 

} 

 

// 4. ES6+ FEATURES 

function demonstrateES6Features() { 

    console.log('=== ES6+ FEATURES DEMO ==='); 

     

    // Destructuring 

    const weatherData = { 

        city: 'London', 

        temperature: 15, 

        humidity: 80, 

        wind: { speed: 10, direction: 'NW' }, 

        forecast: [ 

            { day: 'Mon', temp: 16 }, 

            { day: 'Tue', temp: 18 }, 

            { day: 'Wed', temp: 14 } 

        ] 

    }; 

     

    // Object destructuring 

    const { city, temperature, wind: { speed } } = weatherData; 

    console.log(`${city}: ${temperature}°C, Wind: ${speed} km/h`); 

     

    // Array destructuring 

    const [today, tomorrow] = weatherData.forecast; 

    console.log('Today:', today, 'Tomorrow:', tomorrow); 

     

    // Template literals 

    const weatherReport = ` 

        Weather Report for ${city}: 

        🌡️ Temperature: ${temperature}°C 

        💨 Wind Speed: ${speed} km/h 

         Tomorrow: ${tomorrow.temp}°C 

    `; 

    console.log(weatherReport); 

     

    // Spread operator 

    const newForecast = [...weatherData.forecast, { day: 'Thu', temp: 20 }]; 

    console.log('Extended forecast:', newForecast); 

     

    // Rest parameters 

    function calculateAverage(...temperatures) { 

        const sum = temperatures.reduce((total, temp) => total + temp, 0); 

        return sum / temperatures.length; 

    } 

     

    const avgTemp = calculateAverage(15, 18, 14, 20, 16); 

    console.log('Average temperature:', avgTemp); 

} 

 

// 5. CLASSES 

class WeatherStation { 

    constructor(name, location) { 

        this.name = name; 

        this.location = location; 

        this.readings = []; 

    } 

     

    addReading(temperature, humidity, pressure) { 

        const reading = { 

            timestamp: new Date(), 

            temperature, 

            humidity, 

            pressure 

        }; 

        this.readings.push(reading); 

        console.log(`📊 New reading added to ${this.name}:`, reading); 

    } 

     

    getLatestReading() { 

        return this.readings[this.readings.length - 1] || null; 

    } 

     

    getAverageTemperature() { 

        if (this.readings.length === 0) return null; 

         

        const sum = this.readings.reduce((total, reading) => total + reading.temperature, 0); 

        return sum / this.readings.length; 

    } 

     

    // Static method 

    static convertCelsiusToFahrenheit(celsius) { 

        return (celsius * 9/5) + 32; 

    } 

} 

 

// Demo the class 

function demonstrateClasses() { 

    console.log('=== CLASSES DEMO ==='); 

     

    const station = new WeatherStation('London Central', { lat: 51.5074, lon: -0.1278 }); 

     

    station.addReading(15, 80, 1013); 

    station.addReading(18, 75, 1015); 

    station.addReading(14, 85, 1010); 

     

    const latest = station.getLatestReading(); 

    const average = station.getAverageTemperature(); 

     

    console.log('Latest reading:', latest); 

    console.log('Average temperature:', average.toFixed(1) + '°C'); 

    console.log('In Fahrenheit:', WeatherStation.convertCelsiusToFahrenheit(average).toFixed(1) + '°F'); 

} 

 

// Set up demo buttons 

document.addEventListener('DOMContentLoaded', function() { 

    const demoBtn = document.getElementById('demoBtn'); 

    const demoOutput = document.getElementById('demoOutput'); 

    const apiTestBtn = document.getElementById('apiTestBtn'); 

    const apiOutput = document.getElementById('apiOutput'); 

     

    demoBtn.addEventListener('click', async function() { 

        demoOutput.textContent = 'Running async demos... Check console for detailed output!\n\n'; 

         

        // Run all demos 

        demonstratePromises(); 

        await new Promise(resolve => setTimeout(resolve, 100)); 

         

        await demonstrateAsyncAwait(); 

        demonstrateES6Features(); 

        demonstrateClasses(); 

         

        demoOutput.textContent += ` All demos completed! 

         

 Open browser console (F12) to see detailed output 

📚 Each demo shows different async concepts`; 

    }); 

     

    apiTestBtn.addEventListener('click', async function() { 

        apiOutput.textContent = 'Testing API call...\n'; 

         

        try { 

            const data = await demonstrateFetchAPI(); 

            apiOutput.textContent += ` 

 API Test Successful! 

 

📡 Fetched data from JSONPlaceholder API: 

📝 Title: ${data.title} 

👤 User ID: ${data.userId} 

🆔 Post ID: ${data.id} 

 

🔗 API Used: https://jsonplaceholder.typicode.com/posts/1`; 

             

        } catch (error) { 

            apiOutput.textContent += ` API Test Failed: ${error.message}`; 

        } 

    }); 

}); 

 

console.log('📚 Advanced concepts loaded. Click the demo buttons to see them in action!'); 
// ======================================== 

// WEATHER DASHBOARD APPLICATION 

// ======================================== 

 

// Weather API configuration 

const WEATHER_API_KEY = '051ae45a8fdb62dc70ac7aded9f219f9'; // In real apps, you'd get this from OpenWeatherMap 

const WEATHER_BASE_URL = 'https://api.openweathermap.org/data/2.5'; 

 

// For this demo, we'll use a mock API that simulates weather data 

const MOCK_WEATHER_API = false; // Set to false when you have a real API key 

 

// Application state 

let favorites = []; 

let currentWeatherData = null; 

 

// DOM elements 

const cityInput = document.getElementById('cityInput'); 

const weatherForm = document.getElementById('weatherForm'); 

const loadingIndicator = document.getElementById('loadingIndicator'); 

const errorMessage = document.getElementById('errorMessage'); 

const weatherResults = document.getElementById('weatherResults'); 

const currentWeather = document.getElementById('currentWeather'); 

const forecast = document.getElementById('forecast'); 

const favoritesList = document.getElementById('favoritesList'); 

 

// Utility functions 

function showElement(element) { 

    element.classList.remove('hidden'); 

} 

 

function hideElement(element) { 

    element.classList.add('hidden'); 

} 

 

function showLoading() { 

    hideElement(errorMessage); 

    hideElement(weatherResults); 

    showElement(loadingIndicator); 

} 

 

function hideLoading() { 

    hideElement(loadingIndicator); 

} 

 

function showError(message) { 

    hideLoading(); 

    hideElement(weatherResults); 

    errorMessage.textContent = message; 

    showElement(errorMessage); 

} 

 

function showWeatherResults() { 

    hideLoading(); 

    hideElement(errorMessage); 

    showElement(weatherResults); 

} 

 

// Mock weather data for demo purposes 

function generateMockWeatherData(cityName) { 

    const conditions = ['sunny', 'cloudy', 'rainy', 'snowy', 'foggy']; 

    const randomCondition = conditions[Math.floor(Math.random() * conditions.length)]; 

     

    const baseTemp = Math.floor(Math.random() * 30) + 5; // 5-35°C 

     

    const weatherIcons = { 

        sunny: '☀️', 

        cloudy: '☁️', 

        rainy: '🌧️', 

        snowy: '❄️', 

        foggy: '🌫️' 

    }; 

     

    return { 

        current: { 

            city: cityName, 

            country: 'Demo Country', 

            temperature: baseTemp, 

            condition: randomCondition, 

            description: `${randomCondition} weather`, 

            icon: weatherIcons[randomCondition], 

            humidity: Math.floor(Math.random() * 40) + 40, // 40-80% 

            windSpeed: Math.floor(Math.random() * 20) + 5, // 5-25 km/h 

            pressure: Math.floor(Math.random() * 50) + 1000, // 1000-1050 hPa 

            visibility: Math.floor(Math.random() * 15) + 5, // 5-20 km 

            uvIndex: Math.floor(Math.random() * 11), // 0-10 

            feelsLike: baseTemp + Math.floor(Math.random() * 6) - 3 // ±3°C 

        }, 

        forecast: Array.from({ length: 5 }, (_, i) => { 

            const date = new Date(); 

            date.setDate(date.getDate() + i + 1); 

             

            return { 

                date: date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }), 

                high: baseTemp + Math.floor(Math.random() * 10) - 5, 

                low: baseTemp - Math.floor(Math.random() * 10) - 5, 

                condition: conditions[Math.floor(Math.random() * conditions.length)], 

                icon: weatherIcons[conditions[Math.floor(Math.random() * conditions.length)]], 

                humidity: Math.floor(Math.random() * 40) + 40 

            }; 

        }) 

    }; 

} 

 

// API functions 

async function getCurrentWeather(cityName) { 

    try { 

        if (MOCK_WEATHER_API) { 

            // Simulate API delay 

            await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000)); 

             

            // Simulate occasional API errors 

            if (Math.random() < 0.1) { 

                throw new Error('API temporarily unavailable'); 

            } 

             

            // Check for invalid city names 

            if (cityName.length < 2) { 

                throw new Error('City name too short'); 

            } 

             

            return generateMockWeatherData(cityName); 

        } else { 

            // Real API call (requires valid API key) 

            const response = await fetch( 

                `${WEATHER_BASE_URL}/weather?q=${encodeURIComponent(cityName)}&appid=${WEATHER_API_KEY}&units=metric` 

            ); 

             

            if (!response.ok) { 

                throw new Error(`Weather data not found for ${cityName}`); 

            } 

             

            const data = await response.json(); 

            return processRealWeatherData(data); 

        } 

    } catch (error) { 

        console.error('Weather API error:', error); 

        throw error; 

    } 

} 

 

function processRealWeatherData(apiData) { 

    // Convert real API data to our format 

    return { 

        current: { 

            city: apiData.name, 

            country: apiData.sys.country, 

            temperature: Math.round(apiData.main.temp), 

            condition: apiData.weather[0].main.toLowerCase(), 

            description: apiData.weather[0].description, 

            icon: getWeatherIcon(apiData.weather[0].main), 

            humidity: apiData.main.humidity, 

            windSpeed: Math.round(apiData.wind.speed * 3.6), // Convert m/s to km/h 

            pressure: apiData.main.pressure, 

            visibility: apiData.visibility ? Math.round(apiData.visibility / 1000) : 'N/A', 

            uvIndex: 'N/A', // Not available in current weather endpoint 

            feelsLike: Math.round(apiData.main.feels_like) 

        } 

    }; 

} 

 

function getWeatherIcon(condition) { 

    const iconMap = { 

        'Clear': '☀️', 

        'Clouds': '☁️', 

        'Rain': '🌧️', 

        'Snow': '❄️', 

        'Mist': '🌫️', 

        'Fog': '🌫️', 

        'Haze': '🌫️', 

        'Thunderstorm': '⛈️', 

        'Drizzle': '🌦️' 

    }; 

    return iconMap[condition] || '🌤️'; 

} 

 

// Weather display functions 

function displayCurrentWeather(weatherData) { 

    const { current } = weatherData; 

     

    currentWeather.innerHTML = ` 

        <h3>📍 ${current.city}, ${current.country}</h3> 

         

        <div class="weather-main"> 

            <div class="temperature">${current.temperature}°C</div> 

            <div class="weather-icon">${current.icon}</div> 

        </div> 

         

        <div class="weather-description">${current.description}</div> 

         

        <div class="weather-details"> 

            <div class="weather-detail"> 

                <div class="detail-label">Feels like</div> 

                <div class="detail-value">${current.feelsLike}°C</div> 

            </div> 

            <div class="weather-detail"> 

                <div class="detail-label">Humidity</div> 

                <div class="detail-value">${current.humidity}%</div> 

            </div> 

            <div class="weather-detail"> 

                <div class="detail-label">Wind Speed</div> 

                <div class="detail-value">${current.windSpeed} km/h</div> 

            </div> 

            <div class="weather-detail"> 

                <div class="detail-label">Pressure</div> 

                <div class="detail-value">${current.pressure} hPa</div> 

            </div> 

            <div class="weather-detail"> 

                <div class="detail-label">Visibility</div> 

                <div class="detail-value">${current.visibility} km</div> 

            </div> 

            <div class="weather-detail"> 

                <div class="detail-label">UV Index</div> 

                <div class="detail-value">${current.uvIndex}</div> 

            </div> 

        </div> 

         

        <button onclick="addToFavorites('${current.city}')" class="add-favorite-btn"  

                style="margin-top: 1rem; background: rgba(255,255,255,0.2); color: white; border: none; padding: 10px 20px; border-radius: 5px; cursor: pointer;"> 

             Add to Favorites 

        </button> 

    `; 

} 

 

function displayForecast(weatherData) { 

    if (!weatherData.forecast) { 

        forecast.innerHTML = '<p>5-day forecast not available with current API</p>'; 

        return; 

    } 

     

    const forecastHTML = ` 

        <h3> 5-Day Forecast</h3> 

        <div class="forecast-grid"> 

            ${weatherData.forecast.map(day => ` 

                <div class="forecast-item"> 

                    <div class="forecast-date">${day.date}</div> 

                    <div class="weather-icon" style="font-size: 2rem; margin: 0.5rem 0;">${day.icon}</div> 

                    <div class="forecast-temps"> 

                        <span class="temp-high">${day.high}°</span> /  

                        <span class="temp-low">${day.low}°</span> 

                    </div> 

                    <div style="font-size: 0.9rem; color: #666; text-transform: capitalize;"> 

                        ${day.condition} 

                    </div> 

                    <div style="font-size: 0.8rem; color: #999;"> 

                        ${day.humidity}% humidity 

                    </div> 

                </div> 

            `).join('')} 

        </div> 

    `; 

     

    forecast.innerHTML = forecastHTML; 

} 

 

// Favorites management 

function loadFavorites() { 

    try { 

        const saved = localStorage.getItem('weatherFavorites'); 

        favorites = saved ? JSON.parse(saved) : []; 

        updateFavoritesDisplay(); 

    } catch (error) { 

        console.error('Error loading favorites:', error); 

        favorites = []; 

    } 

} 

 

function saveFavorites() { 

    try { 

        localStorage.setItem('weatherFavorites', JSON.stringify(favorites)); 

    } catch (error) { 

        console.error('Error saving favorites:', error); 

    } 

} 

 

function addToFavorites(cityName) { 

    if (!favorites.includes(cityName)) { 

        favorites.push(cityName); 

        saveFavorites(); 

        updateFavoritesDisplay(); 

        console.log(` ${cityName} added to favorites`); 

    } else { 

        console.log(`ℹ️ ${cityName} is already in favorites`); 

    } 

} 

 

function removeFromFavorites(cityName) { 

    favorites = favorites.filter(city => city !== cityName); 

    saveFavorites(); 

    updateFavoritesDisplay(); 

    console.log(` ${cityName} removed from favorites`); 

} 

 

function updateFavoritesDisplay() { 

    if (favorites.length === 0) { 

        favoritesList.innerHTML = '<p style="text-align: center; color: #999; font-style: italic;">No favorite cities yet. Search for a city and add it to favorites!</p>'; 

        return; 

    } 

     

    favoritesList.innerHTML = favorites.map(city => ` 

        <div class="favorite-city" onclick="searchWeather('${city}')"> 

            <span>${city}</span> 

            <button class="remove-favorite" onclick="event.stopPropagation(); removeFromFavorites('${city}')" title="Remove from favorites">×</button> 

        </div> 

    `).join(''); 

} 

 

// Main search function 

async function searchWeather(cityName) { 

    const city = cityName || cityInput.value.trim(); 

     

    if (!city) { 

        showError('Please enter a city name'); 

        return; 

    } 

     

    if (city.length < 2) { 

        showError('City name must be at least 2 characters long'); 

        return; 

    } 

     

    try { 

        showLoading(); 

         

        console.log(` Searching weather for: ${city}`); 

        const weatherData = await getCurrentWeather(city); 

         

        currentWeatherData = weatherData; 

         

        displayCurrentWeather(weatherData); 

        displayForecast(weatherData); 

        showWeatherResults(); 

         

        // Clear input if search was from form 

        if (!cityName) { 

            cityInput.value = ''; 

        } 

         

        console.log(' Weather data loaded successfully:', weatherData); 

         

    } catch (error) { 

        console.error(' Weather search failed:', error); 

        showError(`Failed to get weather data: ${error.message}`); 

    } 

} 

 

// Event listeners 

weatherForm.addEventListener('submit', function(event) { 

    event.preventDefault(); 

    searchWeather(); 

}); 

 

// Keyboard shortcuts 

document.addEventListener('keydown', function(event) { 

    // Ctrl/Cmd + K to focus search 

    if ((event.ctrlKey || event.metaKey) && event.key === 'k') { 

        event.preventDefault(); 

        cityInput.focus(); 

        cityInput.select(); 

    } 

}); 

 

// Auto-suggestions (bonus feature) 

let suggestionTimeout; 

cityInput.addEventListener('input', function() { 

    clearTimeout(suggestionTimeout); 

    const query = this.value.trim(); 

     

    if (query.length >= 2) { 

        suggestionTimeout = setTimeout(() => { 

            // In a real app, you might show city suggestions here 

            console.log(` Searching suggestions for: ${query}`); 

        }, 500); 

    } 

}); 

 

// Initialize the application 

function initializeWeatherApp() { 

    console.log('🌤️ Initializing Weather Dashboard...'); 

     

    loadFavorites(); 

     

    // Add some demo favorites if none exist 

    if (favorites.length === 0) { 

        favorites = ['London', 'New York', 'Tokyo', 'Paris', 'Sydney']; 

        saveFavorites(); 

        updateFavoritesDisplay(); 

    } 

     

    // Focus on search input 

    cityInput.focus(); 

     

    console.log(' Weather Dashboard initialized successfully!'); 

    console.log(' Try searching for a city or click on a favorite!'); 

    console.log(' Tip: Press Ctrl+K to quickly focus the search box'); 

} 

 

// Start the app when page is loaded 

if (document.readyState === 'loading') { 

    document.addEventListener('DOMContentLoaded', initializeWeatherApp); 

} else { 

    initializeWeatherApp(); 

} 

 

// Export functions for debugging (optional) 

window.weatherApp = { 

    searchWeather, 

    addToFavorites, 

    removeFromFavorites, 

    loadFavorites, 

    generateMockWeatherData 

}; 

 

console.log(' Weather Dashboard script loaded successfully!'); 