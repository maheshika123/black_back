const API_URL = 'http://localhost:3000/api';

document.addEventListener('DOMContentLoaded', async () => {
  const registerForm = document.getElementById('registerForm');
  const roleSelect = document.getElementById('role');
  const hotelBrokerFields = document.getElementById('hotelBrokerFields');
  const hotelNameInput = document.getElementById('hotelName');
  const riderFields = document.getElementById('riderFields');
  const vehiclesContainer = document.getElementById('vehiclesContainer');
  const addVehicleBtn = document.getElementById('addVehicleBtn');
  const citySelect = document.getElementById('city');
  const subAreaSelect = document.getElementById('subArea');
  const registerResponse = document.getElementById('registerResponse');

  let vehicleCategories = [];

  const populateCities = async () => {
    const res = await fetch(`${API_URL}/cities`);
    const cities = await res.json();
    citySelect.innerHTML = '';
    cities.forEach(city => {
      const option = document.createElement('option');
      option.value = city._id;
      option.textContent = city.name;
      citySelect.appendChild(option);
    });
    populateSubAreas(citySelect.value);
  };

  const populateSubAreas = async (cityId) => {
    const res = await fetch(`${API_URL}/subareas?city_id=${cityId}`);
    const subAreas = await res.json();
    subAreaSelect.innerHTML = '';
    subAreas.forEach(subArea => {
      const option = document.createElement('option');
      option.value = subArea._id;
      option.textContent = subArea.name;
      subAreaSelect.appendChild(option);
    });
  };

  const populateVehicleCategories = async () => {
    const res = await fetch(`${API_URL}/vehicle-categories`);
    vehicleCategories = await res.json();
  };

  citySelect.addEventListener('change', () => populateSubAreas(citySelect.value));

  roleSelect.addEventListener('change', () => {
    const role = roleSelect.value;
    if (role === 'hotel') {
      hotelBrokerFields.style.display = 'block';
      hotelNameInput.readOnly = false;
      hotelNameInput.value = '';
      riderFields.style.display = 'none';
    } else if (role === 'broker') {
      hotelBrokerFields.style.display = 'block';
      hotelNameInput.readOnly = true;
      hotelNameInput.value = 'I am a Broker';
      riderFields.style.display = 'none';
    } else if (role === 'ride') {
      hotelBrokerFields.style.display = 'none';
      riderFields.style.display = 'block';
    } else {
      hotelBrokerFields.style.display = 'none';
      riderFields.style.display = 'none';
    }
  });

  addVehicleBtn.addEventListener('click', () => {
    const vehicleDiv = document.createElement('div');
    vehicleDiv.classList.add('vehicle');
    vehicleDiv.innerHTML = `
      <input type="text" class="vehicle-model" placeholder="Model" required><br>
      <input type="text" class="vehicle-number" placeholder="Number" required><br>
      <input type="number" class="vehicle-year" placeholder="Year" required><br>
      <input type="number" class="vehicle-passengers" placeholder="Total Passengers" required><br>
      <select class="vehicle-category" required>
        ${vehicleCategories.map(cat => `<option value="${cat.name}">${cat.name}</option>`).join('')}
      </select><br>
    `;
    vehiclesContainer.appendChild(vehicleDiv);
  });

  registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const role = roleSelect.value;
    const formData = {
      role,
      fullName: document.getElementById('fullName').value,
      address: document.getElementById('address').value,
      city_id: citySelect.value,
      sub_area_id: subAreaSelect.value,
      phone: document.getElementById('phone').value,
      secondaryPhone: document.getElementById('secondaryPhone').value,
      username: document.getElementById('username').value,
      email: document.getElementById('email').value,
      password: document.getElementById('password').value,
    };

    if (role === 'hotel' || role === 'broker') {
      formData.hotelName = hotelNameInput.value;
    }

    if (role === 'ride') {
      formData.vehicles = Array.from(vehiclesContainer.children).map(vehicleDiv => ({
        model: vehicleDiv.querySelector('.vehicle-model').value,
        number: vehicleDiv.querySelector('.vehicle-number').value,
        year: vehicleDiv.querySelector('.vehicle-year').value,
        totalPassengers: vehicleDiv.querySelector('.vehicle-passengers').value,
        category: vehicleDiv.querySelector('.vehicle-category').value,
        location: {
          city_id: citySelect.value,
          sub_area_id: subAreaSelect.value,
        },
      }));
    }

    const res = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });
    const data = await res.json();
    registerResponse.textContent = JSON.stringify(data, null, 2);
  });

  populateCities();
  populateVehicleCategories();
});
