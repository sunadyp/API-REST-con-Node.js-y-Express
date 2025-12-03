const express = require("express");
const app = express();
const port = 3000;
app.use(express.json());
app.get("/", (req, res) => {
  //   console.log(req);
  res.send("¡HOLA MUNDO! Este es mi primer servidor express");
});

app.get("/saludo", (req, res) => {
  //   console.log(req);
  res.json({
    mensaje: "HOLA MUNDO en formato JSON",
    autor: "Pavel Domínguez",
    Fecha: new Date().toDateString(),
  });
});

const usuarios = [
  { id: 1, nombre: "Blanca", edad: 18 },
  { id: 2, nombre: "Rosita", edad: 19 },

]

app.post("/usuarios", (req, res) => {
  console.log(req.body);
  const cuerpo = req.body;
  const usuario = {
    id: usuarios.length + 1,
    nombre: cuerpo.nombre,
    edad: cuerpo.edad,
  };
  
  usuarios.push(usuario);
  res.json({
    mensaje: "Usuario añadido",
    nuevo_usuario: usuario,
    usuarios_actualizados: usuarios,
  });
});

app.get("/listar-usuarios", (req, res) => {
  res.json({
    mensaje: "Usuarios",
    usuarios: usuarios,
  });
});

app.put("/usuarios/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const cuerpo = req.body;
  const usuarioIndex = usuarios.findIndex((u) => u.id === id);
  if (usuarioIndex === -1) {
    return res.status(404).json({ mensaje: "No se encontró al usuario" });
  }
    usuarios[usuarioIndex].nombre = cuerpo.nombre || usuarios[usuarioIndex].nombre;
    usuarios[usuarioIndex].edad = cuerpo.edad || usuarios[usuarioIndex].edad;
    res.json({
      mensaje: "Usuario actualizado correctamente",
      usuario_actualizado: usuarios[usuarioIndex],
      usuarios_actualizados: usuarios,
    });
   
});

// Lógica para borrar a un usuario
app.delete("/usuarios/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const usuarioIndex = usuarios.findIndex((u) => u.id === id);
  if (usuarioIndex === -1) {
    return res.status(404).json({ mensaje: "No se encontró al usuario" });
  }
  usuarios.splice(usuarioIndex, 1);
  res.json({
    mensaje: "Usuario borrado",
    usuario_eliminado: usuarios[usuarioIndex],
    usuarios_actualizados: usuarios,
  });
});

// Middleware de manejo de errores
app.use((err, req, res, next) => {
  console.error(err.stack); // Muestra el error en la consola del servidor
  res.status(500).send('Algo salió mal en el servidor!');
});

app.listen(port, () => {
  console.log(`Servidor ejecutándose en http://localhost:${port}`);
});
