const pc = require('picocolors')
const express = require('express')
const app = express()
const path = require('node:path')
const fs = require('node:fs')
const port = 5110
app.use(express.json())
const peliculas = require('./DATOS_API/peliculas.json')
const usuarios = require('./DATOS_API/usuarios.json')
const { error } = require('node:console')
const { json } = require('body-parser')
const RUTA_PELICULAS = path.join(__dirname, "DATOS_API", "peliculas.json")
const RUTA_USUARIOS = path.join(__dirname, "DATOS_API", "usuarios.json")



app.use((req, res, next) => {
    res.on("finish", () => {
        const color = res.statusCode > 400 ? pc.red(res.statusCode) : pc.green(res.statusCode)
        console.log(`[${req.method}], ${req.url}, ${color}`)
    })
    next()
})

app.get("/api/peliculas", (req, res) => {
    res.status(200).json(peliculas)
})

app.get("/api/peliculas/:codigo", (req, res) => {
    const cod = req.params.codigo
    const pelicula = peliculas.find(p => p.codigo === cod)
    if (!pelicula){
        res.status(404).json({error: "no encontrado"})
    }else {
        res.status(200).json(pelicula) }
})

app.post("/api/peliculas", (req, res) => {
    const titulo = peliculas.find(t => t.titulo === req.body.titulo)
    const ide = "P" + String(peliculas.length + 1).padStart(3, "0")
    if (titulo){
        res.status(409).json({error: "mismo titulo"})
    } else {
        const nuevo = {
                codigo: ide,
                titulo: req.body.titulo,
                director: req.body.director,
                estreno: req.body.estreno,
                estado: "En cartelera"
        }
        peliculas.push(nuevo)
        fs.writeFileSync(RUTA_PELICULAS, JSON.stringify(peliculas, null, 2))
        res.status(201).json(nuevo)
    }
})

app.get("/api/usuarios/:id", (req, res) => {
        const ide = Number(req.params.id)
        const usuario = usuarios.find(u => u.id === ide)
        if (!usuario) {
            res.status(404).json({error: "usuario no encontrado"})
        } else {
            res.status(200).json(usuario)
        }
})

app.put("/api/usuarios/:id", (req,res) => {
    const ide = Number(req.params.id)
    const email = usuarios.find(e => e.email === req.body.email && e.id !== ide)
    const index = usuarios.findIndex(u => u.id === ide)
    if (email) {
        res.status(409).json({error: "email encontrado"})
    } else {
        if (index === -1){
            res.status(404).json({error: "not found"})
        } else {
            usuarios[index] = {
                    id: ide,
                    nombre: req.body.nombre || usuarios[index].nombre,
                    email: req.body.email || usuarios[index].email,
            }
            fs.writeFileSync(RUTA_USUARIOS, JSON.stringify(usuarios, null, 2))
            res.status(200).json(usuarios[index])
        }
    }


})

app.delete("/api/usuarios/:id", (req,res) => {
    const ide = Number(req.params.id)
    const index = usuarios.findIndex(i => i.id === ide)
    if (index === -1) {
        res.status(404).json({error: "not found"})
    } else {
        usuarios.splice(index, 1)
        fs.writeFileSync(RUTA_USUARIOS, JSON.stringify(usuarios, null, 2))
        res.status(200).send("eliminado")
    }
})


















app.use((req, res) => {
    res.status(404).json({error: "PAGE NOT FOUND"})
})

app.listen(port, () => {
    console.log(`escuchando en puerto ${port}`)
})