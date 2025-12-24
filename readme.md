# Random User Generator

A full-stack web application that generates a random user and displays detailed information about the user and their country by aggregating data from multiple external APIs.

---

## Features

- Generate a random user (name, age, gender, address, photo)
- Display country information (capital, languages, currency, flag)
- Show currency exchange rates (USD, KZT)
- Fetch latest news related to the user’s country
- Loading and error handling states
- Single backend API endpoint for all data

---

## Technologies Used

### Backend

- Node.js
- Express.js
- Axios
- dotenv

### Frontend

- HTML5
- CSS3
- JavaScript (Vanilla)
- Fetch API

---

## Project Structure

```
project/
│
├── public/
│   ├── index.html
│   ├── script.js
│   └── style.css
│
├── server.js
├── .env
├── package.json
└── README.md
```

---

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/your-username/random-user-app.git
cd random-user-app
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create `.env` file

Create a `.env` file in the root directory and add your API keys:

```env
COUNTRYLAYER_API_KEY=your_countrylayer_key
EXCHANGERATE_API_KEY=your_exchangerate_key
NEWS_API_KEY=your_newsapi_key
```

---

## Running the Application

Start the server:

```bash
node server.js
```

Open your browser and go to:

```
http://localhost:3000
```

---

## API Endpoint

### `GET /api/random-user`

Returns aggregated data from multiple APIs in a single response.

### Example Response

```json
{
  "user": {
    "firstName": "John",
    "lastName": "Doe",
    "gender": "male",
    "age": 28,
    "city": "London",
    "country": "United Kingdom"
  },
  "country": {
    "name": "United Kingdom",
    "capital": "London"
  },
  "countryAdditional": {
    "languages": "English",
    "currency": "GBP",
    "flag": "https://flagcdn.com/w320/gb.png"
  },
  "rates": {
    "currency": "GBP",
    "usd": "1.26",
    "kzt": "600.45"
  },
  "news": [
    {
      "title": "Latest news title",
      "description": "Short description",
      "url": "https://news.example.com"
    }
  ]
}
```

---

## How It Works

1. User clicks **Generate User**
2. Frontend sends request to backend
3. Backend fetches data from:

   - RandomUser API
   - Countrylayer API
   - REST Countries API
   - ExchangeRate API
   - NewsAPI

4. Backend aggregates and returns data
5. Frontend renders the information dynamically

---

## Error Handling

- Backend uses `try/catch` blocks for all API calls
- Fallback values are returned if data is unavailable
- Frontend shows error message if request fails

---

## Security Notes

- API keys are stored in `.env` file
- API keys are not exposed to the frontend
- External links use safe attributes (`noopener`, `noreferrer`)

---

## Possible Improvements

- Add caching to reduce API calls
- Add database support
- Improve UI design
- Add pagination for news
- Deploy to cloud (Render, Vercel, Railway)

---

## Author

**Kazbek Akhmetov**
SE-2403
