// playwright.config.js

const { defineConfig, devices } = require('@playwright/test');
const fecha = new Date().toISOString().replace(/[:.]/g, '-');

module.exports = defineConfig({


  testDir: './tests',

  timeout: 30000, // 30 segundos por prueba 

  expect: {

    timeout: 5000, // 5 segundos para assertions

  },

  fullyParallel: false, // pruebas secuenciales (recomendado) 

  retries: 1, // reintento automático si falla
  
  

  reporter: [

    ['html', { outputFolder: `reporte-html/reporte-${fecha}` }], 

    ['list'], // salida en consola

    ['allure-playwright'],

  ],

  use: {

    baseURL: 'https://buggy.justtestit.org',

    headless: true, // ver el navegador durante las pruebas 

    screenshot: 'on',

    video: 'on',

    trace: 'on-first-retry',

  },

  projects: [

    {

      name: 'chromium',

      use: { ...devices['Desktop Chrome'] },

    },

  ],

});
