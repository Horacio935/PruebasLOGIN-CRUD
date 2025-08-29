import { Builder, By, until } from 'selenium-webdriver';

async function deleteUserTest() {
  let driver = await new Builder().forBrowser('chrome').build();
  try {
    // 1. Login
    await driver.get('http://localhost:5173/login');
    await driver.wait(until.elementLocated(By.css('input.form-control')), 5000);
    const inputs = await driver.findElements(By.css('input.form-control'));
    await inputs[0].sendKeys('Horace');   // usuario admin
    await inputs[1].sendKeys('123456');   // contraseña admin
    await driver.findElement(By.css('button[type="submit"]')).click();
    await driver.wait(until.urlContains('/dashboard'), 5000);

    // 2. Espera a que cargue la tabla de usuarios
    await driver.wait(until.elementLocated(By.css('table')), 5000);

    // 3. Busca la fila del usuario a eliminar (ajusta el nombre de usuario si es necesario)
    const usuarioAEliminar = 'usuarioPrueba123'; // Cambia por el usuario que deseas eliminar

    // Espera a que la fila esté presente
    const filaUsuario = await driver.wait(
      until.elementLocated(By.xpath(`//tr[td[contains(text(),"${usuarioAEliminar}")]]`)),
      5000
    );

    // 4. Encuentra el botón "Eliminar" dentro de esa fila
    const botonEliminar = await filaUsuario.findElement(By.xpath(`.//button[contains(text(),'Eliminar')]`));
    await new Promise(r => setTimeout(r, 2000)); // Pausa de 2 segundos
    // 5. Haz clic en el botón "Eliminar"
    await botonEliminar.click();

    // 6. Acepta el diálogo de confirmación
    await driver.switchTo().alert().accept();
    await new Promise(r => setTimeout(r, 2000)); // Pausa de 2 segundos
    // 7. Espera a que desaparezca la fila del usuario eliminado
    await driver.wait(
      async () => {
        const filas = await driver.findElements(By.xpath(`//tr[td[contains(text(),"${usuarioAEliminar}")]]`));
        return filas.length === 0;
      },
      5000,
      'La fila del usuario no desapareció tras eliminar'
    );
    await new Promise(r => setTimeout(r, 2000)); // Pausa de 2 segundos

    console.log('Usuario eliminado exitosamente');
  } finally {
    await driver.quit();
  }
}
deleteUserTest();