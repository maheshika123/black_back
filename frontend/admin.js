const API_URL = 'http://localhost:3000/api';

document.addEventListener('DOMContentLoaded', async () => {
  const addCityForm = document.getElementById('addCityForm');
  const addSubAreaForm = document.getElementById('addSubAreaForm');
  const addVehicleCategoryForm = document.getElementById('addVehicleCategoryForm');

  const addCityResponse = document.getElementById('addCityResponse');
  const addSubAreaResponse = document.getElementById('addSubAreaResponse');
  const addVehicleCategoryResponse = document.getElementById('addVehicleCategoryResponse');

  const cityIdForSubArea = document.getElementById('cityIdForSubArea');

  const populateCities = async () => {
    const res = await fetch(`${API_URL}/cities`);
    const cities = await res.json();
    cityIdForSubArea.innerHTML = '';
    cities.forEach(city => {
      const option = document.createElement('option');
      option.value = city._id;
      option.textContent = city.name;
      cityIdForSubArea.appendChild(option);
    });
  };

  addCityForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('cityName').value;
    const res = await fetch(`${API_URL}/cities`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name }),
    });
    const data = await res.json();
    addCityResponse.textContent = JSON.stringify(data, null, 2);
    populateCities();
  });

  addSubAreaForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const city_id = cityIdForSubArea.value;
    const name = document.getElementById('subAreaName').value;
    const res = await fetch(`${API_URL}/subareas`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, city_id }),
    });
    const data = await res.json();
    addSubAreaResponse.textContent = JSON.stringify(data, null, 2);
  });

  addVehicleCategoryForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('vehicleCategoryName').value;
    const res = await fetch(`${API_URL}/vehicle-categories`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name }),
    });
    const data = await res.json();
    addVehicleCategoryResponse.textContent = JSON.stringify(data, null, 2);
  });

  populateCities();
});
