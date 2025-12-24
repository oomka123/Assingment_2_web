/**
 * Main function triggered by the "Generate User" button.
 * Fetches data from the backend and renders all sections.
 */
async function generateUser() {
  // Show loading state
  document.getElementById("loading").style.display = "block";
  document.getElementById("content").style.display = "none";
  document.getElementById("error").style.display = "none";
  document.getElementById("generateBtn").disabled = true;

  try {
    // Request data from backend API
    const response = await fetch("/api/random-user");

    if (!response.ok) {
      throw new Error("Failed to fetch data from server");
    }

    const data = await response.json();

    // Render user information
    showUserData(data.user);

    // Render basic country information
    showCountryData(data.country);

    // Render additional country data (languages, currency, flag)
    if (data.countryAdditional) {
      showCountryAdditionalData(data.countryAdditional);
    }

    // Render exchange rates
    showExchangeRates(data.rates);

    // Render news
    showNews(data.news, data.user.country);

    // Show content section
    document.getElementById("content").style.display = "block";
  } catch (error) {
    // Display error message
    const errorDiv = document.getElementById("error");
    errorDiv.textContent = "Error: " + error.message;
    errorDiv.style.display = "block";
  } finally {
    // Hide loading state
    document.getElementById("loading").style.display = "none";
    document.getElementById("generateBtn").disabled = false;
  }
}

/**
 * Displays user personal information.
 */
function showUserData(user) {
  document.getElementById("userPhoto").src = user.picture;
  document.getElementById("firstName").textContent = user.firstName;
  document.getElementById("lastName").textContent = user.lastName;
  document.getElementById("gender").textContent =
    user.gender === "male" ? "Male" : "Female";
  document.getElementById("age").textContent = user.age;
  document.getElementById("dob").textContent = user.dob;
  document.getElementById("city").textContent = user.city;
  document.getElementById("country").textContent = user.country;
  document.getElementById("address").textContent = user.address;
}

/**
 * Displays basic country information.
 */
function showCountryData(country) {
  document.getElementById("countryName").textContent = country.name;
  document.getElementById("capital").textContent = country.capital;
}

/**
 * Displays additional country data such as languages, currency, and flag.
 */
function showCountryAdditionalData(country) {
  const flagImg = document.getElementById("flag");

  if (country.flag) {
    flagImg.src = country.flag;
    flagImg.style.display = "block";
  } else {
    flagImg.src = "";
    flagImg.style.display = "none";
  }

  document.getElementById("languages").textContent = country.languages || "N/A";
  document.getElementById("currency").textContent = country.currency || "N/A";
}

/**
 * Displays exchange rates section.
 */
function showExchangeRates(rates) {
  const ratesSection = document.getElementById("ratesSection");

  if (rates && rates.usd !== "N/A" && rates.kzt !== "N/A") {
    document.getElementById(
      "rateUSD"
    ).textContent = `1 ${rates.currency} = ${rates.usd} USD`;

    document.getElementById(
      "rateKZT"
    ).textContent = `1 ${rates.currency} = ${rates.kzt} KZT`;

    ratesSection.style.display = "block";
  } else {
    ratesSection.style.display = "none";
  }
}

/**
 * Displays news articles related to the selected country.
 */
function showNews(news, country) {
  const newsList = document.getElementById("newsList");
  const newsSection = document.getElementById("newsSection");

  if (!Array.isArray(news) || news.length === 0) {
    newsSection.style.display = "none";
    return;
  }

  document.getElementById("newsCountry").textContent = country;
  newsSection.style.display = "block";

  // Clear previous news
  newsList.innerHTML = "";

  // Render each news article
  news.forEach((article) => {
    const newsItem = document.createElement("div");
    newsItem.className = "news-item";

    let html = "";

    // Add image if available
    if (article.image) {
      html += `<img src="${article.image}" alt="${article.title}">`;
    }

    // Add title
    html += `<h4>${article.title}</h4>`;

    // Add description
    if (article.description) {
      html += `<p>${article.description}</p>`;
    }

    // Add external link
    html += `<a href="${article.url}" target="_blank" rel="noopener noreferrer">
               Read more →
             </a>`;

    newsItem.innerHTML = html;
    newsList.appendChild(newsItem);
  });
}
