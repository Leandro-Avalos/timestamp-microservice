// index.js
// where your node app starts

// init project
var express = require('express');
var app = express();

// enable CORS (https://en.wikipedia.org/wiki/Cross-origin_resource_sharing)
// so that your API is remotely testable by FCC 
var cors = require('cors');
app.use(cors({optionsSuccessStatus: 200}));  // some legacy browsers choke on 204

// http://expressjs.com/en/starter/static-files.html
app.use(express.static('public'));

// http://expressjs.com/en/starter/basic-routing.html
app.get("/", function (req, res) {
  res.sendFile(__dirname + '/views/index.html');
});


// your first API endpoint... 
app.get('/api/:date?', (req, res) => {
  const { date: dateParam } = req.params;
  let date;

  // Caso 1: Parámetro vacío -> fecha y hora actual
  if (!dateParam) {
    date = new Date();
  } else {
    // Caso 2: Si es un número entero (ej. timestamp Unix como "1451001600000")
    // Usamos /^\d+$/ para detectar solo dígitos (o /^-?\d+$/ si también quieres soportar timestamps negativos)
    if (/^-?\d+$/.test(dateParam)) {
      date = new Date(Number(dateParam));
    } else {
      // Caso 3: Cadena de fecha parseable por new Date(date_string)
      date = new Date(dateParam);
    }
  }

  // Validación: en JavaScript, una fecha inválida produce NaN en getTime()
  if (isNaN(date.getTime())) {
    return res.json({ error: 'Invalid Date' });
  }

  return res.json({
    unix: date.getTime(),
    utc: date.toUTCString()
  });
});



// Listen on port set in environment variable or default to 3000
var listener = app.listen(process.env.PORT || 3000, function () {
  console.log('Your app is listening on port ' + listener.address().port);
});
