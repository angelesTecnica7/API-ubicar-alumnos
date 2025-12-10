/********************************************************/
/*               CERRAR SESION USUARIO                  */
/********************************************************/

document.querySelector('.btn-logout').addEventListener('click', () => {
    //declaramos en enpoint
    // const endpoint = '/logout'
    const endpoint = '/logout'

    const logout = async () => {
        try {
            const cerrarSesion = await fetch(endpoint)

            //espero la respuesta del backend, que tiene que eliminar la cookie
            await cerrarSesion.json()

            //eliminamos datos usuario del localStorage
            localStorage.removeItem('user')

            //redireccionamos a la raiz, para que recarge 
            window.location.href = './'

        } catch (error) {
            console.log(error)
        }
    }
    //ejecutamos la funcion creada
    logout()
})