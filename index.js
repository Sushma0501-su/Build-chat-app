import express from 'express'
import { Server } from 'socket.io'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const PORT = 3000  // Changed to 3000 in case 3500 is blocked

const app = express()

// Serve static files
app.use(express.static(path.join(__dirname, "public")))

// Add a test route
app.get('/test', (req, res) => {
    res.send('Server is working!')
})

const server = app.listen(PORT, 'localhost', () => {
    console.log(`Server running at http://localhost:${PORT}`)
})

const io = new Server(server, {
    cors: {
        origin: true
    }
})

io.on('connection', socket => {
    console.log(`User ${socket.id} connected`)
    socket.emit('message', "Welcome to Chat App!")

    socket.broadcast.emit('message', `User ${socket.id} connected`)

    socket.on('message', (data) => {
        io.emit('message', `${socket.id}: ${data}`)
    })

    socket.on('disconnect', () => {
        socket.broadcast.emit('message', `User ${socket.id} disconnected`)
    })
})