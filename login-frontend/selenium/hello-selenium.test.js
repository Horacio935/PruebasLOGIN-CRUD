import { Builder, By, until } from 'selenium-webdriver';

async function loginSuccessTest() {
  let driver = await new Builder().forBrowser('chrome').build();
  try {
    await driver.get('http://localhost:3000/login');
    await driver.findElement(By.name('username')).sendKeys('usuarioValido');
    await driver.findElement(By.name('password')).sendKeys('contraseñaValida');
    await driver.findElement(By.css('button[type="submit"]')).click();
    await driver.wait(until.urlContains('/dashboard'), 5000);
    console.log('Login exitoso: Redirigido al dashboard');
  } finally {
    await driver.quit();
  }
}
loginSuccessTest();