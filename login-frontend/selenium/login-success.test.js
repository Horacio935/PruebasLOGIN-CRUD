import { Builder, By, until } from 'selenium-webdriver';

async function loginSuccessTest() {
  let driver = await new Builder().forBrowser('chrome').build();
  try {
    await driver.get('http://localhost:5173/login');

    await driver.wait(until.elementLocated(By.css('input.form-control')), 5000);

    const inputs = await driver.findElements(By.css('input.form-control'));
    await inputs[0].sendKeys('Horace');      // usuario
    await inputs[1].sendKeys('123456');   // contraseña

    await driver.findElement(By.css('button[type="submit"]')).click();
    await new Promise(r => setTimeout(r, 2000)); // Pausa de 2 segundos
    await driver.wait(until.urlContains('/dashboard'), 5000);
    await new Promise(r => setTimeout(r, 2000)); // Pausa de 2 segundos
    console.log('Login exitoso: Redirigido al dashboard');
    console.log('\n');
  } finally {
    await driver.quit();
  }
}
loginSuccessTest();