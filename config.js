const mysql = require("mysql2");

const connection = mysql.createConnection({
    host: "localhost",
    port: 3309,
    user: "utnuser",
    password: "utnpass",
    database: "UTNCRUD",
});

connection.connect((err) => {
  if (err) throw err;
  console.log('Connected to MySQL Database!');
  
  // Example query
  connection.query('SELECT * FROM profesores', (err, results, fields) => {
    if (err) throw err;
    console.log(results);
  });

  // Close the connection
  connection.end();
});

