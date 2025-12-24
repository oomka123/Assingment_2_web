const express = require("express");
const axios = require("axios");
require("dotenv").config();

const app = express();
const PORT = 3000;

// Serve static frontend files
app.use(express.static("public"));

/**
 * Main API endpoint.
 * Aggregates data from multiple external APIs and returns a single response.
 */
app.get("/api/random-user", async (req, res) => {
  try {
    // 1. Fetch random user data
    const user = await getRandomUser();

    // 2. Fetch basic country info (capital, name)
    const country = await getCountryInfo(user.country);

    // 3. Fetch additional country data (languages, currency, flag)
    const countryAdditional = await getCountryAddInfo(user.country);

    // 4. Fetch exchange rates using country currency
    const rates = await getExchangeRates(countryAdditional.currency);

    // 5. Fetch related news
    const news = await getNews(user.country);

    res.json({
      user,
      country,
      countryAdditional,
      rates,
      news,
    });
  } catch (error) {
    console.error("Server error:", error.message);
    res.status(500).json({ error: "Failed to fetch data" });
  }
});

/**
 * Fetches a random user from RandomUser API.
 */
async function getRandomUser() {
  const response = await axios.get("https://randomuser.me/api/");
  const data = response.data.results[0];

  return {
    firstName: data.name.first,
    lastName: data.name.last,
    gender: data.gender,
    picture: data.picture.large,
    age: data.dob.age,
    dob: new Date(data.dob.date).toLocaleDateString(),
    city: data.location.city,
    country: data.location.country,
    address: `${data.location.street.number} ${data.location.street.name}`,
  };
}

/**
 * Fetches basic country information (name, capital) from Countrylayer API.
 */
async function getCountryInfo(countryName) {
  try {
    const response = await axios.get(
      `https://api.countrylayer.com/v2/name/${encodeURIComponent(countryName)}`,
      { params: { access_key: process.env.COUNTRYLAYER_API_KEY } }
    );

    if (Array.isArray(response.data) && response.data.length > 0) {
      const country = response.data[0];
      return {
        name: country.name,
        capital: country.capital || "N/A",
      };
    }
  } catch (error) {
    console.error("Countrylayer error:", error.message);
  }

  return {
    name: countryName,
    capital: "N/A",
  };
}

/**
 * Fetches additional country data (languages, currency code, flag)
 * from REST Countries API.
 */
async function getCountryAddInfo(countryName) {
  try {
    const response = await axios.get(
      `https://restcountries.com/v3.1/name/${encodeURIComponent(countryName)}`
    );

    if (Array.isArray(response.data) && response.data.length > 0) {
      const country = response.data[0];

      return {
        languages: country.languages
          ? Object.values(country.languages).join(", ")
          : "N/A",

        currency: country.currencies
          ? Object.keys(country.currencies)[0]
          : "USD",

        flag: country.flags?.png || null,
      };
    }
  } catch (error) {
    console.error("REST Countries error:", error.message);
  }

  return {
    languages: "N/A",
    currency: "USD",
    flag: null,
  };
}

/**
 * Fetches exchange rates for a given currency.
 */
async function getExchangeRates(currency) {
  try {
    const response = await axios.get(
      `https://v6.exchangerate-api.com/v6/${process.env.EXCHANGERATE_API_KEY}/latest/${currency}`
    );

    if (response.data.result === "success") {
      return {
        currency,
        usd: response.data.conversion_rates.USD.toFixed(2),
        kzt: response.data.conversion_rates.KZT.toFixed(2),
      };
    }
  } catch (error) {
    console.error("ExchangeRate error:", error.message);
  }

  return {
    currency,
    usd: "N/A",
    kzt: "N/A",
  };
}

/**
 * Fetches news articles related to the given country.
 */
async function getNews(country) {
  try {
    const response = await axios.get("https://newsapi.org/v2/everything", {
      params: {
        q: country,
        language: "en",
        pageSize: 5,
        apiKey: process.env.NEWS_API_KEY,
      },
    });

    if (response.data.status === "ok") {
      return response.data.articles.slice(0, 5).map((article) => ({
        title: article.title,
        description: article.description,
        image: article.urlToImage,
        url: article.url,
      }));
    }
  } catch (error) {
    console.error("News API error:", error.message);
  }

  return [];
}

/**
 * Utility function for delaying execution (rate limiting if needed).
 */
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
