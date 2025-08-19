// 🌤️ Weather App - Built with love by Laiba Zehra
// 
// ============================================================================
// 🎯 CONFIGURATION SECTION - Customize your app here!
// ============================================================================
// 
// This is where you can tweak your Weather App to make it perfect for your needs!
// Feel free to adjust these settings to match your preferences.

const CONFIG = {
    // 🌍 WeatherAPI.com API Configuration - Your gateway to weather data!
    WEATHER_API: {
        KEY: 'af91a3e3b54f437bb02235842251408', // 🔑 Your personal API key from WeatherAPI.com
        BASE_URL: 'https://api.weatherapi.com/v1/current.json', // 📡 Where we fetch weather info from
        UNITS: 'metric', // 🌡️ Choose: metric (Celsius), imperial (Fahrenheit), or kelvin
        LANGUAGE: 'en' // 🗣️ Language for weather descriptions (en, es, fr, de, etc.)
    },
    
    // 🚀 App Settings - The heart and soul of your Weather App
    APP: {
        NAME: 'Weather App', // ✨ What your users will see
        VERSION: '1.0.0', // 📈 Track your app's evolution
        AUTHOR: 'Laiba Zehra', // 👩‍💻 The brilliant mind behind this app
        DEFAULT_THEME: 'light', // 🌞 Start with light mode for first-time visitors
        CACHE_DURATION: 5 * 60 * 1000, // ⏱️ Cache weather data for 5 minutes (saves API calls!)
        AUTO_REFRESH: false, // 🔄 Set to true if you want weather to update automatically
        REFRESH_INTERVAL: 5 * 60 * 1000 // ⏰ How often to refresh (5 minutes = 300,000 ms)
    },
    
    // 🎨 UI Settings - Make your app look and feel amazing
    UI: {
        ANIMATION_DURATION: 300, // ⚡ Smooth animations (300ms = perfect balance!)
        ERROR_DISPLAY_TIME: 5000, // ⏰ Show error messages for 5 seconds
        LOADING_TIMEOUT: 30000, // 🕐 Wait up to 30 seconds for weather data
        MAX_CITY_LENGTH: 50 // 📝 City names can be up to 50 characters long
    },
    
    // 🌍 Sample Cities for Quick Testing - Perfect for demo purposes!
    SAMPLE_CITIES: [
        'London',      // 🇬🇧 Big Ben and tea time
        'New York',    // 🇺🇸 The city that never sleeps
        'Tokyo',       // 🇯🇵 Cherry blossoms and sushi
        'Paris',       // 🇫🇷 City of love and croissants
        'Sydney',      // 🇦🇺 Opera House and kangaroos
        'Berlin',      // 🇩🇪 History and currywurst
        'Moscow',      // 🇷🇺 Red Square and borscht
        'Dubai',       // 🇦🇪 Burj Khalifa and desert
        'Singapore',   // 🇸🇬 Marina Bay and laksa
        'Toronto'      // 🇨🇦 CN Tower and poutine
    ]
};

// 📤 Export configuration for use in other files (if needed)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG; // Node.js environment
} else {
    window.CONFIG = CONFIG; // Browser environment - makes config globally accessible
}

// ============================================================================
// 🚀 SCRIPT FUNCTIONALITY SECTION - Where the magic happens!
// ============================================================================

// 🔑 API Configuration - Grabbing our settings from the config
const API_KEY = CONFIG.WEATHER_API.KEY;      // Your secret weather API key
const BASE_URL = CONFIG.WEATHER_API.BASE_URL; // Where we fetch weather data from
const UNITS = CONFIG.WEATHER_API.UNITS;      // Temperature units (Celsius/Fahrenheit)
const LANGUAGE = CONFIG.WEATHER_API.LANGUAGE; // Language for weather descriptions

// 🛡️ Enhanced error handling and validation - We care about user experience!
const ERROR_MESSAGES = {
    NO_API_KEY: 'Please configure your WeatherAPI.com API key in config.js', // 🔑 Missing the key to weather data
    NO_CITY: 'Please enter a city name', // 🏙️ Users need to tell us where to look!
    CITY_NOT_FOUND: 'City not found. Please check the spelling and try again.', // 🔍 Maybe a typo? Let's help them out
    INVALID_API_KEY: 'Invalid API key. Please check your configuration.', // ❌ Something's wrong with the API key
    RATE_LIMIT: 'Too many requests. Please try again later.', // ⏰ We're being too eager - slow down a bit
    SERVER_ERROR: 'Server error. Please try again later.', // 🖥️ Weather servers are having a bad day
    NETWORK_ERROR: 'Network error. Please check your internet connection.', // 🌐 No internet = no weather updates
    INVALID_DATA: 'Invalid weather data received. Please try again.', // 📊 Something went wrong with the weather data
    LOCATION_DENIED: 'Location access denied. Please enable location permissions.', // 📍 User said "no" to location access
    LOCATION_UNAVAILABLE: 'Location unavailable. Please try again.', // 🚫 Location service is having issues
    LOCATION_TIMEOUT: 'Location request timed out. Please try again.', // ⏱️ Location request took too long
    FETCH_FAILED: 'Failed to fetch weather data. Please try again.' // ❌ General fetch failure
};

// 🎯 DOM Elements - Grabbing all the important parts of our weather app
const cityInput = document.getElementById('cityInput');      // 📝 Where users type city names
const weatherInfo = document.getElementById('weatherInfo');  // 🌤️ Container for all weather details
const loading = document.getElementById('loading');          // ⏳ Shows the loading spinner
const error = document.getElementById('error');              // ❌ Displays error messages
const themeToggle = document.getElementById('themeToggle');  // 🌙/☀️ Button to switch themes

// 🌡️ Weather display elements - These show the actual weather data
const cityName = document.getElementById('cityName');        // 🏙️ The city we're showing weather for
const temperature = document.getElementById('temperature');  // 🌡️ Current temperature (the star of the show!)
const description = document.getElementById('description');  // ☁️ Weather description (sunny, cloudy, etc.)
const weatherIcon = document.getElementById('weatherIcon');  // 🎭 Visual representation of the weather
const humidity = document.getElementById('humidity');        // 💧 How humid it is
const windSpeed = document.getElementById('windSpeed');      // 💨 How fast the wind is blowing
const pressure = document.getElementById('pressure');        // 📊 Atmospheric pressure
const feelsLike = document.getElementById('feelsLike');      // 🤔 What the temperature actually feels like

// 🎨 Theme Management - Making your app look beautiful day and night!
// 
// Here's the clever part: First-time visitors get a clean light mode, 
// but returning users get their preferred theme automatically saved!
let currentTheme = 'light'; // 🌞 Start with light mode - it's like a warm welcome!

// 🌅 Initialize theme - The first impression matters!
function initializeTheme() {
    // 🔍 Check if this user has been here before and has a theme preference
    const storedTheme = localStorage.getItem('theme');
    
    if (storedTheme && (storedTheme === 'light' || storedTheme === 'dark')) {
        // 🎉 Welcome back! Let's use your saved theme preference
        currentTheme = storedTheme;
        console.log('🎯 Return visit: Using your saved theme preference:', currentTheme);
        updateThemeInfo('return-visit');
    } else {
        // 🌟 First time here! Let's start with a clean, bright light mode
        currentTheme = 'light';
        console.log('✨ First visit: Starting with beautiful light mode');
        updateThemeInfo('first-visit');
    }
    
    // 🎨 Apply the chosen theme to make the app look perfect
    document.documentElement.setAttribute('data-theme', currentTheme);
    updateThemeIcon();
    
    // 📝 Log theme status for debugging (developers love this!)
    console.log('🎨 Theme initialized:', {
        currentTheme: currentTheme,
        isFirstVisit: !storedTheme,
        localStorage: localStorage.getItem('theme')
    });
}

// 🔄 Toggle theme - Switch between light and dark like a pro!
function toggleTheme() {
    // 🌓 Flip the theme: light becomes dark, dark becomes light
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    
    // 💾 Save this preference so we remember it next time you visit
    localStorage.setItem('theme', currentTheme);
    
    updateThemeIcon(); // 🎭 Update the icon to match the new theme
    
    // ✨ Add a smooth transition animation for that professional feel
    document.body.style.transition = 'all 0.3s ease';
    setTimeout(() => {
        document.body.style.transition = ''; // Clean up after animation
    }, 300);
}

// 🎭 Update theme icon - Keep the button looking smart and intuitive!
function updateThemeIcon() {
    const icon = themeToggle.querySelector('i');
    if (currentTheme === 'dark') {
        // 🌞 Dark mode active, so show sun icon (click to switch to light)
        icon.className = 'fas fa-sun';
        themeToggle.title = 'Switch to Light Mode';
    } else {
        // 🌙 Light mode active, so show moon icon (click to switch to dark)
        icon.className = 'fas fa-moon';
        themeToggle.title = 'Switch to Dark Mode';
    }
}

// 🔄 Reset theme preference - Useful for testing and debugging!
function resetThemePreference() {
    localStorage.removeItem('theme'); // 🗑️ Clear the saved preference
    console.log('🔄 Theme preference reset. Next visit will feel like your first time!');
    updateThemeInfo('first-visit');
}

// 🧪 Simulate first visit - Perfect for testing the first-time user experience!
function simulateFirstVisit() {
    localStorage.removeItem('theme'); // 🗑️ Clear saved preferences
    currentTheme = 'light'; // 🌞 Reset to light mode
    document.documentElement.setAttribute('data-theme', currentTheme); // 🎨 Apply the theme
    updateThemeIcon(); // 🎭 Update the button icon
    updateThemeInfo('first-visit'); // 📝 Show first-visit message
    console.log('🧪 Simulated first visit - welcome to the Weather App!');
}

// 🎯 Set specific theme - Great for testing and programmatic control!
function setTheme(theme) {
    if (theme === 'light' || theme === 'dark') {
        currentTheme = theme; // 🎨 Set the new theme
        document.documentElement.setAttribute('data-theme', currentTheme); // 🌍 Apply it to the page
        localStorage.setItem('theme', currentTheme); // 💾 Save it for future visits
        updateThemeIcon(); // 🎭 Update the button to match
        updateThemeInfo('return-visit'); // 📝 Show return-visit message
        console.log('🎯 Theme manually set to:', theme);
    } else {
        console.error('❌ Invalid theme. Please use "light" or "dark"');
    }
}

// 🔍 Get current theme status - Perfect for debugging and understanding user behavior!
function getThemeStatus() {
    const storedTheme = localStorage.getItem('theme'); // 💾 What's saved in the browser
    const isFirstVisit = !storedTheme; // 🆕 Is this their first time here?
    
    // 📊 Log all the theme details for debugging
    console.log('🎨 Theme Status:', {
        currentTheme: currentTheme,           // 🌍 What theme is currently active
        storedPreference: storedTheme,       // 💾 What they chose last time
        isFirstVisit: isFirstVisit,          // 🆕 First time visitor?
        localStorage: localStorage.getItem('theme') // 🔍 Raw localStorage value
    });
    
    return { currentTheme, storedPreference: storedTheme, isFirstVisit };
}

// 📝 Update theme info text - Keep users informed about our smart theme system!
function updateThemeInfo(visitType) {
    const themeInfo = document.getElementById('themeInfo'); // 🎯 Find the info display element
    
    if (themeInfo) {
        if (visitType === 'first-visit') {
            // 🌟 First time here - explain our default behavior
            themeInfo.textContent = 'Theme system: First visit defaults to light mode';
        } else {
            // 🎉 Welcome back - show we remembered their preference
            themeInfo.textContent = `Theme system: Return visit using saved preference (${currentTheme} mode)`;
        }
    }
}

// Update theme info text
function updateThemeInfo(visitType) {
    const themeInfo = document.getElementById('themeInfo');
    if (themeInfo) {
        if (visitType === 'first-visit') {
            themeInfo.textContent = 'Theme system: First visit defaults to light mode';
        } else {
            themeInfo.textContent = `Theme system: Return visit using saved preference (${currentTheme} mode)`;
        }
    }
}

// 🎭 Show theme system status - A fun way to demonstrate our smart theme system!
function showThemeStatus() {
    const status = getThemeStatus(); // 🔍 Get the current theme status
    
    // 💬 Create a friendly message based on visit type
    const message = status.isFirstVisit 
        ? `🎯 First Visit: Currently using light mode (default)`
        : `💾 Return Visit: Using your saved preference (${status.currentTheme} mode)`;
    
    // 📝 Log everything in a beautiful, organized way
    console.log('🎨 Theme System Status:');
    console.log(message);
    console.log('📱 Current Theme:', status.currentTheme);
    console.log('💾 Stored Preference:', status.storedPreference || 'None (first visit)');
    
    // 🎪 Optional: Show a browser alert for demonstration (users love this!)
    if (confirm(`${message}\n\nWould you like to see detailed status in console?`)) {
        console.log('🔍 Detailed Status:', status);
    }
}

// 📱 Handle social media icon clicks - Make those icons feel alive and interactive!
function handleSocialClick(platform) {
    // 🎯 Find the icon that was clicked
    const icon = event.target.closest('.footer-social-icon');
    
    // ✨ Add a fun click animation - scale down and rotate slightly
    icon.style.transform = 'scale(0.8) rotate(-5deg)';
    icon.style.transition = 'all 0.1s ease';
    
    // 🏷️ Temporarily change the tooltip to show it was clicked
    const originalTitle = icon.title;
    icon.title = `Clicked ${platform}!`;
    
    // 🔄 Reset the animation after a short delay
    setTimeout(() => {
        icon.style.transform = ''; // Back to normal size
        icon.style.transition = 'all 0.3s ease'; // Smooth transition back
        icon.title = originalTitle; // Restore original tooltip
    }, 150);
    
    // 📝 Log the click for demonstration purposes
    console.log(`${platform} icon clicked! This is just for demonstration.`);
    
    // 🚫 Prevent any actual navigation (these are demo icons)
    event.preventDefault();
    event.stopPropagation();
    return false;
}

// 🎯 Event Listeners - Making our app responsive and user-friendly!
document.addEventListener('DOMContentLoaded', function() {
    // 🌅 Initialize the theme system when the page loads
    initializeTheme();
    
    // ⌨️ Add enter key support - users love pressing Enter to search!
    cityInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            getWeather(); // 🚀 Trigger weather search
        }
    });
    
    // 🎯 Focus on the search input when page loads - ready to type!
    cityInput.focus();
    
    // 🌙/☀️ Add theme toggle event listener - let users switch themes
    themeToggle.addEventListener('click', toggleTheme);
    
    // 📍 Add current location button - because sometimes users want weather where they are!
    addCurrentLocationButton();
    
    // Add sample cities for quick testing
    addSampleCities();
    
    // Add weather data caching
    initializeCaching();
});

// Main function to get weather data
async function getWeather() {
    const city = cityInput.value.trim();
    
    // Enhanced input validation
    if (!city) {
        showError(ERROR_MESSAGES.NO_CITY);
        return;
    }
    
    // Validate city name format
    if (!/^[a-zA-Z\s\-']+$/.test(city)) {
        showError('City name contains invalid characters. Please use only letters, spaces, hyphens, and apostrophes.');
        return;
    }
    

    
    // Show loading state
    showLoading(true);
    hideError();
    hideWeatherInfo();
    
    try {
        // Check cache first
        const cachedData = getCachedWeather(city);
        if (cachedData) {
            displayWeather(cachedData);
            showLoading(false);
            showWeatherInfo();
            return;
        }
        
        // Fetch weather data from API
        const weatherData = await fetchWeatherData(city);
        
        // Cache the data
        cacheWeather(city, weatherData);
        
        // Display the weather information
        displayWeather(weatherData);
        
        // Hide loading and show weather info
        showLoading(false);
        showWeatherInfo();
        
    } catch (err) {
        // Handle errors
        showLoading(false);
        showError(err.message);
    }
}

// Function to fetch weather data from WeatherAPI.com
async function fetchWeatherData(city) {
    const url = `${BASE_URL}?key=${API_KEY}&q=${encodeURIComponent(city)}&aqi=no`;
    
    try {
        const response = await fetch(url);
        
        if (!response.ok) {
            if (response.status === 400) {
                throw new Error('Invalid city name. Please check the spelling and try again.');
            } else if (response.status === 401) {
                throw new Error(ERROR_MESSAGES.INVALID_API_KEY);
            } else if (response.status === 429) {
                throw new Error(ERROR_MESSAGES.RATE_LIMIT);
            } else if (response.status === 500) {
                throw new Error(ERROR_MESSAGES.SERVER_ERROR);
            } else {
                throw new Error(`${ERROR_MESSAGES.FETCH_FAILED} (${response.status})`);
            }
        }
        
        const data = await response.json();
        
        // Enhanced response data validation for WeatherAPI.com
        if (!data || !data.location || !data.current) {
            throw new Error(ERROR_MESSAGES.INVALID_DATA);
        }
        
        // Additional validation for required fields
        if (!data.current.temp_c && data.current.temp_c !== 0) {
            throw new Error('Temperature data is missing from the response.');
        }
        
        return data;
        
    } catch (err) {
        if (err.name === 'TypeError' && err.message.includes('fetch')) {
            throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
        }
        throw err;
    }
}

// Function to display weather information
function displayWeather(data) {
    try {
        // Extract data from WeatherAPI.com response with error checking
        const city = data.location?.name || 'Unknown City';
        const country = data.location?.country || '';
        const region = data.location?.region || '';
        const temp = data.current?.temp_c ? Math.round(data.current.temp_c) : 'N/A';
        const desc = data.current?.condition?.text || 'Unknown';
        const iconUrl = data.current?.condition?.icon || '';
        const humidityValue = data.current?.humidity || 'N/A';
        const windSpeedValue = data.current?.wind_kph ? Math.round(data.current.wind_kph * 0.277778) : 'N/A'; // Convert km/h to m/s
        const pressureValue = data.current?.pressure_mb || 'N/A';
        const feelsLikeValue = data.current?.feelslike_c ? Math.round(data.current.feelslike_c) : 'N/A';
        
        // Update DOM elements
        cityName.textContent = region ? `${city}, ${region}, ${country}` : country ? `${city}, ${country}` : city;
        temperature.textContent = temp !== 'N/A' ? `${temp}°C` : 'N/A';
        description.textContent = desc;
        humidity.textContent = humidityValue !== 'N/A' ? `${humidityValue}%` : 'N/A';
        windSpeed.textContent = windSpeedValue !== 'N/A' ? `${windSpeedValue} m/s` : 'N/A';
        pressure.textContent = pressureValue !== 'N/A' ? `${pressureValue} mb` : 'N/A';
        feelsLike.textContent = feelsLikeValue !== 'N/A' ? `${feelsLikeValue}°C` : 'N/A';
        
        // Set weather icon with fallback
        if (iconUrl) {
            weatherIcon.src = `https:${iconUrl}`;
        } else {
            // Fallback icon
            weatherIcon.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik01MCAyNUMyOC4wNyAyNSAxMCA0My4wNyAxMCA2NUMxMCA4Ni45MyAyOC4wNyAxMDUgNTAgMTA1QzcxLjkzIDEwNSA5MCA4Ni45MyA5MCA2NUM5MCA0My4wNyA3MS45MyAyNSA1MCAyNVoiIGZpbGw9IiM2NjdFRUEiLz4KPHN2ZyB4PSI0MCIgeT0iMzUiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgdmlld0JveD0iMCAwIDIwIDIwIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8Y2lyY2xlIGN4PSIxMCIgY3k9IjEwIiByPSI4IiBmaWxsPSJ3aGl0ZSIvPgo8L3N2Zz4KPC9zdmc+';
        }
        weatherIcon.alt = desc;
        
        // Add weather-based background animation
        addWeatherAnimation(desc);
        
    } catch (err) {
        console.error('Error displaying weather data:', err);
        showError('Error displaying weather information. Please try again.');
    }
}

// Add weather-based background animation
function addWeatherAnimation(description) {
    const body = document.body;
    const weatherType = description.toLowerCase();
    
    // Remove existing weather classes
    body.classList.remove('weather-sunny', 'weather-cloudy', 'weather-rainy', 'weather-snowy');
    
    // Add appropriate weather class
    if (weatherType.includes('clear') || weatherType.includes('sun')) {
        body.classList.add('weather-sunny');
    } else if (weatherType.includes('cloud')) {
        body.classList.add('weather-cloudy');
    } else if (weatherType.includes('rain') || weatherType.includes('drizzle')) {
        body.classList.add('weather-rainy');
    } else if (weatherType.includes('snow')) {
        body.classList.add('weather-snowy');
    }
}

// Function to show loading state
function showLoading(show) {
    if (show) {
        loading.classList.add('show');
    } else {
        loading.classList.remove('show');
    }
}

// Function to show weather information
function showWeatherInfo() {
    weatherInfo.classList.add('show');
    setTimeout(animateWeatherInfo, 100);
}

// Function to hide weather information
function hideWeatherInfo() {
    weatherInfo.classList.remove('show');
}

// Function to show error message
function showError(message) {
    error.textContent = message;
    error.classList.add('show');
    
            // Auto-hide error after configured time
        setTimeout(() => {
            hideError();
        }, CONFIG.UI.ERROR_DISPLAY_TIME);
}

// Function to hide error message
function hideError() {
    error.classList.remove('show');
}

// Function to clear input and reset display
function clearDisplay() {
    cityInput.value = '';
    hideWeatherInfo();
    hideError();
    cityInput.focus();
}

// Function to get user's current location weather
async function getCurrentLocationWeather() {
    if (!navigator.geolocation) {
        showError('Geolocation is not supported by your browser');
        return;
    }
    

    
    showLoading(true);
    hideError();
    hideWeatherInfo();
    
    try {
        const position = await getCurrentPosition();
        const { latitude, longitude } = position.coords;
        
        // Fetch weather by coordinates
        const url = `${BASE_URL}?key=${API_KEY}&q=${latitude},${longitude}&aqi=no`;
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error('Failed to fetch weather data for your location');
        }
        
        const data = await response.json();
        
        // Enhanced response data validation for WeatherAPI.com
        if (!data || !data.location || !data.current) {
            throw new Error('Invalid weather data received for your location.');
        }
        
        displayWeather(data);
        
        showLoading(false);
        showWeatherInfo();
        
    } catch (err) {
        showLoading(false);
        if (err.code === 1) {
            showError(ERROR_MESSAGES.LOCATION_DENIED);
        } else if (err.code === 2) {
            showError(ERROR_MESSAGES.LOCATION_UNAVAILABLE);
        } else if (err.code === 3) {
            showError(ERROR_MESSAGES.LOCATION_TIMEOUT);
        } else {
            showError(err.message || 'Failed to get weather for your location. Please try again.');
        }
    }
}

// Promise wrapper for geolocation with better error handling
function getCurrentPosition() {
    return new Promise((resolve, reject) => {
        const options = {
            timeout: 15000,
            enableHighAccuracy: true,
            maximumAge: 300000 // 5 minutes
        };
        
        navigator.geolocation.getCurrentPosition(resolve, reject, options);
    });
}

// Add current location button functionality
function addCurrentLocationButton() {
    const currentLocationBtn = document.createElement('button');
    currentLocationBtn.innerHTML = '<i class="fas fa-map-marker-alt"></i> Current Location';
    currentLocationBtn.className = 'search-btn';
    currentLocationBtn.style.marginLeft = '10px';
    currentLocationBtn.onclick = getCurrentLocationWeather;
    
    // Insert after the search button
    const searchBtn = document.querySelector('.search-btn');
    searchBtn.parentNode.insertBefore(currentLocationBtn, searchBtn.nextSibling);
}

// Add sample cities for quick testing
function addSampleCities() {
    const sampleCities = CONFIG.SAMPLE_CITIES;
    const sampleCitiesContainer = document.createElement('div');
    sampleCitiesContainer.style.marginTop = '20px';
    sampleCitiesContainer.innerHTML = '<small style="color: var(--text-secondary);">Quick test: ';
    
    sampleCities.forEach((city, index) => {
        const cityLink = document.createElement('a');
        cityLink.textContent = city;
        cityLink.style.cssText = 'color: var(--primary-color); text-decoration: none; margin: 0 5px; cursor: pointer; transition: var(--transition);';
        cityLink.onclick = () => {
            cityInput.value = city;
            getWeather();
        };
        cityLink.addEventListener('mouseenter', function() {
            this.style.color = 'var(--accent-color)';
        });
        cityLink.addEventListener('mouseleave', function() {
            this.style.color = 'var(--primary-color)';
        });
        
        sampleCitiesContainer.appendChild(cityLink);
        
        if (index < sampleCities.length - 1) {
            sampleCitiesContainer.appendChild(document.createTextNode(' • '));
        }
    });
    
    sampleCitiesContainer.innerHTML += '</small>';
    document.querySelector('.search-box').appendChild(sampleCitiesContainer);
}

// Weather data caching
const weatherCache = new Map();
const CACHE_DURATION = CONFIG.APP.CACHE_DURATION;

function initializeCaching() {
    // Load cached data from localStorage
    const savedCache = localStorage.getItem('weatherCache');
    if (savedCache) {
        try {
            const parsedCache = JSON.parse(savedCache);
            parsedCache.forEach(([key, value]) => {
                weatherCache.set(key, value);
            });
        } catch (e) {
            console.log('Failed to load cached weather data');
        }
    }
}

function getCachedWeather(city) {
    const cached = weatherCache.get(city.toLowerCase());
    if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
        return cached.data;
    }
    return null;
}

function cacheWeather(city, data) {
    weatherCache.set(city.toLowerCase(), {
        data: data,
        timestamp: Date.now()
    });
    
    // Save to localStorage
    try {
        const cacheArray = Array.from(weatherCache.entries());
        localStorage.setItem('weatherCache', JSON.stringify(cacheArray));
    } catch (e) {
        console.log('Failed to save weather cache');
    }
}

// Add keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + Enter to get weather
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        getWeather();
    }
    
    // Escape key to clear
    if (e.key === 'Escape') {
        clearDisplay();
    }
    
    // Ctrl/Cmd + T to toggle theme
    if ((e.ctrlKey || e.metaKey) && e.key === 't') {
        e.preventDefault();
        toggleTheme();
    }
    
    // Ctrl/Cmd + S to show theme status
    if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        showThemeStatus();
    }
});

// Add error handling for image loading
weatherIcon.addEventListener('error', function() {
    this.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIxMDAiIGhlaWdodD0iMTAwIiBmaWxsPSIjRjNGNEY2Ii8+CjxwYXRoIGQ9Ik01MCAyNUMyOC4wNyAyNSAxMCA0My4wNyAxMCA2NUMxMCA4Ni45MyAyOC4wNyAxMDUgNTAgMTA1QzcxLjkzIDEwNSA5MCA4Ni45MyA5MCA2NUM5MCA0My4wNyA3MS45MyAyNSA1MCAyNVoiIGZpbGw9IiM2NjdFRUEiLz4KPHN2ZyB4PSI0MCIgeT0iMzUiIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgdmlld0JveD0iMCAwIDIwIDIwIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPgo8Y2lyY2xlIGN4PSIxMCIgY3k9IjEwIiByPSI4IiBmaWxsPSJ3aGl0ZSIvPgo8L3N2Zz4KPC9zdmc+';
    this.alt = 'Weather icon not available';
});



// Add input validation and formatting
cityInput.addEventListener('input', function() {
    // Remove special characters except spaces, hyphens, and apostrophes
    this.value = this.value.replace(/[^a-zA-Z\s\-']/g, '');
    
    // Capitalize first letter of each word
    this.value = this.value.replace(/\b\w/g, function(char) {
        return char.toUpperCase();
    });
});

// Add smooth scrolling for better UX
function smoothScrollTo(element) {
    element.scrollIntoView({
        behavior: 'smooth',
        block: 'center'
    });
}

// Add weather info animation when displayed
function animateWeatherInfo() {
    const weatherElements = weatherInfo.querySelectorAll('.detail-item');
    weatherElements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            element.style.transition = 'all 0.5s ease';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// Add touch support for mobile devices
if ('ontouchstart' in window) {
    // Add touch feedback for buttons
    const buttons = document.querySelectorAll('button, .footer-social-icon');
    buttons.forEach(button => {
        button.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.95)';
        });
        
        button.addEventListener('touchend', function() {
            this.style.transform = '';
        });
    });
}

// Add service worker registration for offline support (future enhancement)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Service worker registration can be added here for future offline functionality
        console.log('Service Worker support detected');
    });
}



// Export functions for global access
window.getWeather = getWeather;
window.toggleTheme = toggleTheme;
window.getCurrentLocationWeather = getCurrentLocationWeather;
window.handleSocialClick = handleSocialClick;
window.resetThemePreference = resetThemePreference;
window.getThemeStatus = getThemeStatus;
window.simulateFirstVisit = simulateFirstVisit;
window.setTheme = setTheme;
window.updateThemeInfo = updateThemeInfo;
window.showThemeStatus = showThemeStatus;
