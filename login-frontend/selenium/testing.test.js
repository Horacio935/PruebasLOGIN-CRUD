import { Builder, By, until } from 'selenium-webdriver';

async function fullFlowTest() {
  const usuarioNuevo = 'usuarioTestSelenium';
  const claveNueva = 'claveTestSelenium';
  const nombreNuevo = 'NombreSelenium';
  const apellidoNuevo = 'ApellidoSelenium';

  let driver = await new Builder().forBrowser('chrome').build();
  try {
    // 1. Crear usuario
    await driver.get('http://localhost:5173/register');
    await driver.wait(until.elementLocated(By.css('input.form-control')), 5000);
    let inputs = await driver.findElements(By.css('input.form-control'));
    await inputs[0].sendKeys(nombreNuevo);      // nombre
    await inputs[1].sendKeys(apellidoNuevo);    // apellido
    await inputs[2].sendKeys(usuarioNuevo);     // usuario
    await inputs[3].sendKeys(claveNueva);       // contraseña
    await inputs[4].sendKeys(claveNueva);      // confirmar contraseña
    await driver.findElement(By.css('button[type="submit"]')).click();
    await new Promise(r => setTimeout(r, 2000)); // Pausa de 2 segundos
    await driver.wait(until.elementLocated(By.css('.alert-success')), 5000);
    console.log('Paso 1: Usuario creado exitosamente');

    // 2. Intentar login con usuario erróneo
    await driver.get('http://localhost:5173/login');
    await driver.wait(until.elementLocated(By.css('input.form-control')), 5000);
    inputs = await driver.findElements(By.css('input.form-control'));
    await inputs[0].clear();
    await inputs[1].clear();
    await inputs[0].sendKeys('usuarioInvalido');
    await inputs[1].sendKeys('claveIncorrecta');
    await driver.findElement(By.css('button[type="submit"]')).click();
    await new Promise(r => setTimeout(r, 2000)); // Pausa de 2 segundos
    await driver.wait(until.elementLocated(By.css('.alert-danger')), 5000);
    await new Promise(r => setTimeout(r, 2000)); // Pausa de 2 segundos
    console.log('Paso 2: Login fallido con usuario incorrecto');

    // 3. Login exitoso con el usuario recién creado
    await driver.get('http://localhost:5173/login');
    await driver.wait(until.elementLocated(By.css('input.form-control')), 5000);
    inputs = await driver.findElements(By.css('input.form-control'));
    await inputs[0].clear();
    await inputs[1].clear();
    await inputs[0].sendKeys(usuarioNuevo);
    await inputs[1].sendKeys(claveNueva);
    await driver.findElement(By.css('button[type="submit"]')).click();
    await new Promise(r => setTimeout(r, 2000)); // Pausa de 2 segundos
    await driver.wait(until.urlContains('/dashboard'), 5000);
    await new Promise(r => setTimeout(r, 2000)); // Pausa de 2 segundos
    console.log('Paso 3: Login exitoso con el usuario creado');

    // 4. Eliminar el usuario desde el dashboard
    await driver.wait(until.elementLocated(By.css('table')), 5000);
    const filaUsuario = await driver.wait(
      until.elementLocated(By.xpath(`//tr[td[contains(text(),"${usuarioNuevo}")]]`)),
      5000
    );
    const botonEliminar = await filaUsuario.findElement(By.xpath(`.//button[contains(text(),'Eliminar')]`));
    await botonEliminar.click();
    await driver.switchTo().alert().accept();
    await driver.wait(
      async () => {
        const filas = await driver.findElements(By.xpath(`//tr[td[contains(text(),"${usuarioNuevo}")]]`));
        return filas.length === 0;
      },
      5000,
      'La fila del usuario no desapareció tras eliminar'
    );
    await new Promise(r => setTimeout(r, 2000)); // Pausa de 2 segundos
    console.log('Paso 4: Usuario eliminado exitosamente');
  } finally {
    await driver.quit();
  }
}
fullFlowTest();