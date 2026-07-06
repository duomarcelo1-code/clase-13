var express = require('express');
var router = express.Router();

var nodemailer = require('nodemailer');

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', {
    message: req.query.enviado ? 'Mensaje enviado correctamente' : null
  });
});

router.post('/', async (req, res) => {

var nombre = req.body.name;
var telefono = req.body.tel;
var email = req.body.email;
var texto = req.body.text;

var obj = {
  to: 'duomarcelo1@gmail.com'
  , subject: 'Contacto desde la web'
  , html: nombre + " se contacto a traves de la web y quiere mas informacion a este correo: " + email + ". <br> Ademas, hizo el siguiente comentario: " + texto + ". <br> Su telefono es: " + telefono
}

var transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

var info = await transporter.sendMail(obj);

res.redirect('/?enviado=1');

});

module.exports = router;
