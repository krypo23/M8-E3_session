const formRegistro = document.getElementById('formRegistro');
const formLogin = document.getElementById('formLogin');
const btnPerfil = document.getElementById('btnPerfil');
const resultadoPerfil = document.getElementById('resultadoPerfil');

/////////////////////////////////////login////////////////////////////////////////////////
if(formLogin ){
  formLogin.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const mensaje = document.getElementById('mensaje');
    resultadoPerfil.hidden = true;
    try {
      const respuesta = await fetch('/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ username, password })
      });

      const datos = await respuesta.json();

      if (respuesta.ok) {
        localStorage.setItem('token', datos.token);
        mensaje.textContent = 'Login exitoso. Redirigiendo...';
        mensaje.style.color = 'green';

      

        resultadoPerfil.hidden=false;

        formLogin.reset();
      } else {
        mensaje.textContent = datos.error || 'Error al iniciar sesión';
        mensaje.style.color = 'red';
      }
    } catch (error) {
      console.error('Error:', error);
      mensaje.textContent = 'Error de conexión con el servidor.';
      mensaje.style.color = 'red';
    }
  });
  
} 
////////////////////////////////registro////////////////////////////////////////////
if(formRegistro){
  formRegistro.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const mensaje = document.getElementById("mensaje");
    
    try{
      const respuesta= await fetch("/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          username,
          password
        })
      });
        const datosRegistro = await respuesta.json();
        console.log("datos registro: ",datosRegistro);

        console.log("respuesta ok:",respuesta.ok);
        if(respuesta.ok){
          mensaje.textContent = datosRegistro.message ||"Registro exitoso"
          formRegistro.reset();
        }else{
          //console.log("datos del registro :",datosRegistro);
          mensaje.textContent = datosRegistro.message ;
        }
      
      }catch(error){
        console.log(error);
        mensaje.textContent = "Error de conexión con el servidor.";
        mensaje.style.color = "red";
      }
    })
  } 

///boton ver perdil
if (btnPerfil) {
  btnPerfil.addEventListener('click', async () => {
        const token = localStorage.getItem('token');

    if (!token) {
      resultadoPerfil.textContent = 'Acceso denegado: No tienes un token. ¡Inicia sesión primero!';
      resultadoPerfil.style.color = 'red';
      return; 
    }
    try { 
      const respuesta = await fetch('/perfil', {
        method: 'GET',
        headers: {
          // Inyectamos el token en el formato estándar "Bearer <token>"
          'Authorization': `Bearer ${token}` 
        }
      });
      const datos = await respuesta.json();
      if (respuesta.ok) {
        resultadoPerfil.style.color = 'black';
        resultadoPerfil.textContent = JSON.stringify(datos, null, 2); 
      } else {
        resultadoPerfil.style.color = 'red';
        resultadoPerfil.textContent = `Error: ${datos.error}`;
      }
      
    } catch (error) {
      console.error('Error:', error);
      resultadoPerfil.textContent = 'Error de conexión con el servidor.';
      resultadoPerfil.style.color = 'red';
    }
  });
}