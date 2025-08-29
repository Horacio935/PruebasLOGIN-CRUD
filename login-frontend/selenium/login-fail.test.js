import { Builder, By, until } from 'selenium-webdriver';

async function loginFailTest() {
  let driver = await new Builder().forBrowser('chrome').build();
  try {
    await driver.get('http://localhost:5173/login');
    await driver.wait(until.elementLocated(By.css('input.form-control')), 5000);

    const inputs = await driver.findElements(By.css('input.form-control'));
    await inputs[0].sendKeys('usuarioInvalido');
    await inputs[1].sendKeys('contraseñaIncorrecta');

    await driver.findElement(By.css('button[type="submit"]')).click();
    await driver.wait(until.elementLocated(By.css('.alert-danger')), 5000);
    await new Promise(r => setTimeout(r, 2000)); // Pausa de 2 segundos
    console.log('Login fallido: Mensaje de error mostrado');
  } finally {
    await driver.quit();
  }
}
loginFailTest();