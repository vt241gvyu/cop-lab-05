// Запити до World Bank API. Тут немає React, лише fetch і збирання даних.
const BASE_URL = 'https://api.worldbank.org/v2';

// API повертає [інфо про сторінку, масив даних]. Нам потрібен другий елемент.
async function getData(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Помилка запиту: ${response.status}`);
  }
  const body = await response.json();
  return body[1] ?? [];
}

// Останнє відоме значення показника для всіх країн: { UKR: 123, POL: 456, ... }.
async function getIndicator(code) {
  const items = await getData(`${BASE_URL}/country/all/indicator/${code}?format=json&mrnev=1&per_page=300`);
  const values = {};
  items.forEach((item) => {
    values[item.countryiso3code] = item.value;
  });
  return values;
}

// Адреса списку країн. region та incomeLevel додаються, лише якщо вибрано не "all".
function countriesUrl(region, incomeLevel) {
  const query = new URLSearchParams({ format: 'json', per_page: '400' });
  if (region && region !== 'all') {
    query.set('region', region);
  }
  if (incomeLevel && incomeLevel !== 'all') {
    query.set('incomeLevel', incomeLevel);
  }
  return `${BASE_URL}/country?${query}`;
}

// Повертає масив країн: { code, name, region, gdp, population, unemployment, lifeExpectancy }.
// params: { region, incomeLevel } - коди World Bank або 'all'.
export async function fetchCountries({ region, incomeLevel } = {}) {
  const [countries, gdp, population, unemployment, lifeExpectancy] = await Promise.all([
    getData(countriesUrl(region, incomeLevel)),
    getIndicator('NY.GDP.MKTP.CD'),
    getIndicator('SP.POP.TOTL'),
    getIndicator('SL.UEM.TOTL.ZS'),
    getIndicator('SP.DYN.LE00.IN'),
  ]);

  return countries
    .filter((country) => country.region.id !== 'NA') // "NA" - це групи (World, EU...), а не країни
    .map((country) => ({
      code: country.id,
      name: country.name,
      region: country.region.value.trim(),
      gdp: gdp[country.id] ?? null, // null, якщо даних немає
      population: population[country.id] ?? null,
      unemployment: unemployment[country.id] ?? null,
      lifeExpectancy: lifeExpectancy[country.id] ?? null,
    }));
}

// Значення показника однієї країни за 2010-2024 роки: { 2024: 123, 2023: 456, ... }.
async function getIndicatorByYear(code, indicator) {
  const items = await getData(`${BASE_URL}/country/${code}/indicator/${indicator}?format=json&date=2010:2024`);
  const values = {};
  items.forEach((item) => {
    values[item.date] = item.value;
  });
  return values;
}

// Деталі однієї країни для сторінки /country/:code.
// Повертає null, якщо країни з таким кодом немає (тоді сторінка покаже "не знайдено").
export async function fetchCountryDetails({ code }) {
  // На невідомий код API повертає повідомлення про помилку, і getData дає порожній масив.
  const countries = await getData(`${BASE_URL}/country/${code}?format=json`);
  const country = countries[0];

  // Немає такого коду, або це група країн (World, EU...), а не країна.
  if (!country || country.region.id === 'NA') {
    return null;
  }

  const [gdp, gdpPerCapita, population, inflation, unemployment, lifeExpectancy] = await Promise.all([
    getIndicatorByYear(code, 'NY.GDP.MKTP.CD'),
    getIndicatorByYear(code, 'NY.GDP.PCAP.CD'),
    getIndicatorByYear(code, 'SP.POP.TOTL'),
    getIndicatorByYear(code, 'FP.CPI.TOTL.ZG'),
    getIndicatorByYear(code, 'SL.UEM.TOTL.ZS'),
    getIndicatorByYear(code, 'SP.DYN.LE00.IN'),
  ]);

  // Один рядок таблиці на рік, новіші роки зверху. null - даних за цей рік немає.
  const years = [];
  for (let year = 2024; year >= 2010; year--) {
    years.push({
      year,
      gdp: gdp[year] ?? null,
      gdpPerCapita: gdpPerCapita[year] ?? null,
      population: population[year] ?? null,
      inflation: inflation[year] ?? null,
      unemployment: unemployment[year] ?? null,
      lifeExpectancy: lifeExpectancy[year] ?? null,
    });
  }

  return {
    name: country.name,
    code: country.id,
    region: country.region.value.trim(),
    capital: country.capitalCity,
    incomeLevel: country.incomeLevel.value,
    lendingType: country.lendingType.value,
    latitude: country.latitude,
    longitude: country.longitude,
    years,
  };
}
