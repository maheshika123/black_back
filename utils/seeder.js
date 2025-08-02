const mongoose = require('mongoose');
const connectDB = require('../config/db');
const City = require('../models/City');
const SubArea = require('../models/SubArea');
const VehicleCategory = require('../models/VehicleCategory');
const TermsAndConditions = require('../models/TermsAndConditions');

const cities = [
  { name: 'Colombo' },
  { name: 'Kandy' },
  { name: 'Galle' },
];

const subAreas = [
  { name: 'Fort', city: 'Colombo' },
  { name: 'Pettah', city: 'Colombo' },
  { name: 'Peradeniya', city: 'Kandy' },
  { name: 'Galle Fort', city: 'Galle' },
];

const vehicleCategories = [
  { name: 'Car' },
  { name: 'Van' },
  { name: 'Tuk Tuk' },
];

const defaultTermsAndConditions = {
  content: "These are the default terms and conditions. Please update them from the admin panel."
};

const seedDB = async () => {
  await connectDB();

  await City.deleteMany({});
  await SubArea.deleteMany({});
  await VehicleCategory.deleteMany({});
  await TermsAndConditions.deleteMany({});

  const createdCities = await City.insertMany(cities);

  const subAreasWithCityIds = subAreas.map(subArea => {
    const city = createdCities.find(city => city.name === subArea.city);
    return { name: subArea.name, city_id: city._id };
  });

  await SubArea.insertMany(subAreasWithCityIds);
  await VehicleCategory.insertMany(vehicleCategories);
  await TermsAndConditions.create(defaultTermsAndConditions);

  console.log('Database seeded');
  mongoose.connection.close();
};

seedDB();
