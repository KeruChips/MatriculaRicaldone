const HTMLRecoveryEmail = (randomCode) => {
    return `
    <div style = "font-family:arial,sans-serif; text-align:center; background-color:#f4f4f9; padding: 20px; border: 1px solid #ddd; border-radius: 10px; max-width: 600px; margin: 0 auto;">
    
    <h1 style= "color: #2c3e50; font-size:24px; margin-bottom: 20px;"> password recovery</h1>

    <p style= "font-size: 16px; color: #555; line-height: 1.5;">
        Hola recibimos una solicitud para restaurar tu contraseña.
        use el codigo de verificacion de abajo:
    </p>

    <div style ="display: inline-block; padding: 10px 20px; margin: 20px; font-size: 18px; font-weight: bold; color: #ff; background-color: #d6abffff; border-radius: 5px; border: 1px solid #a35bf7ff">
        ${randomCode}
    </div>

    <p style= "font-size: 14px; color: #777; line-height: 1.5;">
        Este codigo es valido por los proximos <strong>15 minutos</strong> Si tu no solicitaste este codigo, puedes ignorarlo
    </p>

    <hr style= "border: none; border-top: 1px solid #ddd; margin: 20px 0;"></hr>
    
    <footer style="font-size:12px; color: #aaa">Si necesitas asistencia, porfavor contactanos
        <a href="mailto:support@imkeru26@gmail.com" style= "color: #3498db; text-decoration: none;"></a>
    </footer>
    </div>`
}

export default HTMLRecoveryEmail