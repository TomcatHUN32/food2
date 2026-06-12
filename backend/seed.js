import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from './models/User.js';
import Product from './models/Product.js';
import Setting from './models/Setting.js';
import ToppingGroup from './models/ToppingGroup.js';

export async function seedDatabase() {
  await User.deleteMany({});
  await Product.deleteMany({});
  await Setting.deleteMany({});
  await ToppingGroup.deleteMany({});

  const adminPass = await bcrypt.hash('admin123', 10);
  const courierPass = await bcrypt.hash('courier123', 10);
  const customerPass = await bcrypt.hash('customer123', 10);

  await User.create([
    { name: 'Admin', email: 'admin@szesztestverek.hu', password: adminPass, phone: '06123456789', role: 'admin', default_address: 'Szuhogy, Fő utca 1', lat: 48.2833, lng: 20.4333 },
    { name: 'Futár János', email: 'futar@szesztestverek.hu', password: courierPass, phone: '06987654321', role: 'courier', default_address: 'Szuhogy, Kossuth utca 5', lat: 48.284, lng: 20.434 },
    { name: 'Teszt Vendég', email: 'vendeg@example.com', password: customerPass, phone: '06111222333', role: 'customer', default_address: 'Szuhogy, Petőfi utca 10', lat: 48.282, lng: 20.432 },
  ]);

  await Product.create([
    // Házias ételek
    { name: 'Sertéspörkölt galuskával',  description: 'Házias sertéspörkölt friss galuskával',          price: 2800, category: 'Házias ételek', packaging_fee: 150, drs_applies: false, image: '' },
    { name: 'Csirkepaprikás nokedlivel', description: 'Klasszikus csirkepaprikás tejfölös nokedlivel',  price: 2600, category: 'Házias ételek', packaging_fee: 150, drs_applies: false, image: '' },
    { name: 'Töltött káposzta',          description: 'Hagyományos töltött káposzta tejföllel',         price: 2400, category: 'Házias ételek', packaging_fee: 120, drs_applies: false, image: '' },
    // Sültek
    { name: 'Rántott csirkecomb',        description: 'Ropogós rántott csirkecomb sült burgonyával',    price: 2900, category: 'Sültek',        packaging_fee: 180, drs_applies: false, image: '' },
    { name: 'Rántott sertésszelet',      description: 'Rántott sertésszelet petrezselymes burgonyával', price: 3000, category: 'Sültek',        packaging_fee: 180, drs_applies: false, image: '' },
    { name: 'Grill csirkemell',          description: 'Fűszeres grill csirkemell zöldségekkel',         price: 2700, category: 'Sültek',        packaging_fee: 150, drs_applies: false, image: '' },
    // Italok
    { name: 'Coca-Cola 0.5L',            description: 'Coca-Cola 0.5 literes',                          price: 450,  category: 'Italok',        packaging_fee: 50,  drs_applies: true,  image: '' },
    { name: 'Sprite 0.5L',               description: 'Sprite 0.5 literes',                             price: 450,  category: 'Italok',        packaging_fee: 50,  drs_applies: true,  image: '' },
    { name: 'Heineken 0.5L',             description: 'Heineken sör 0.5 literes',                       price: 650,  category: 'Italok',        packaging_fee: 50,  drs_applies: true,  image: '' },
    { name: 'Dreher 0.5L',              description: 'Dreher sör 0.5 literes',                         price: 600,  category: 'Italok',        packaging_fee: 50,  drs_applies: true,  image: '' },
    // Pizza
    { name: 'Margherita pizza',          description: 'Klasszikus paradicsomos-mozzarellás pizza',      price: 2200, category: 'Pizza',         packaging_fee: 200, drs_applies: false, image: '' },
    { name: 'Szalámis pizza',            description: 'Pikáns szalámi, paradicsom, sajt',               price: 2500, category: 'Pizza',         packaging_fee: 200, drs_applies: false, image: '' },
    { name: 'Sonkás-gombás pizza',       description: 'Sonka, gomba, mozzarella, paradicsom',           price: 2600, category: 'Pizza',         packaging_fee: 200, drs_applies: false, image: '' },
    { name: 'Hawaii pizza',              description: 'Sonka, ananász, sajt, paradicsom',               price: 2500, category: 'Pizza',         packaging_fee: 200, drs_applies: false, image: '' },
    { name: 'BBQ csirkés pizza',         description: 'BBQ szósz, csirkemell, vöröshagyma, sajt',       price: 2800, category: 'Pizza',         packaging_fee: 200, drs_applies: false, image: '' },
  ]);

  await Setting.create([
    {
      key: 'opening_hours',
      value: {
        monday:    { open: '10:00', close: '22:00' },
        tuesday:   { open: '10:00', close: '22:00' },
        wednesday: { open: '10:00', close: '22:00' },
        thursday:  { open: '10:00', close: '22:00' },
        friday:    { open: '10:00', close: '24:00' },
        saturday:  { open: '10:00', close: '24:00' },
        sunday:    { open: '10:00', close: '22:00' },
      },
    },
    { key: 'manual_override', value: { is_open: true } },
    { key: 'categories', value: ['Házias ételek', 'Sültek', 'Pizza', 'Italok'] },
  ]);
}
