import { Builder, By, until } from 'selenium-webdriver';

async function createUserTest() {
  let driver = await new Builder().forBrowser('chrome').build();
  try {
    await driver.get('http://localhost:5173/register');
    await driver.wait(until.elementLocated(By.css('input.form-control')), 5000);

    const inputs = await driver.findElements(By.css('input.form-control'));

    await inputs[0].sendKeys('NombrePrueba');         // nombre
    await inputs[1].sendKeys('ApellidoPrueba');       // apellido
    await inputs[2].sendKeys('usuarioPrueba123');     // usuario
    await inputs[3].sendKeys('clavePrueba123');       // contrasena
    await inputs[4].sendKeys('clavePrueba123');      // confirmar contrasena
    await new Promise(r => setTimeout(r, 2000)); // Pausa de 2 segundos
    await driver.findElement(By.css('button[type="submit"]')).click();
    await driver.wait(until.elementLocated(By.css('.alert-success')), 5000);
    await new Promise(r => setTimeout(r, 2000)); // Pausa de 2 segundos
    console.log('Usuario creado exitosamente');
  } finally {
    await driver.quit();
  }
}
createUserTest();