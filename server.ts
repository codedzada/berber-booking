import express from "express"
import logger from "./src/middleware/logger.js"
import { fakeUser } from "./src/middleware/fakeUser.js"
import notFound from "./src/middleware/notFound.js"
import errorHandler from "./src/middleware/errorHandler.js"
import barbersRouter from "./src/routes/barbersRouter.js"
import { meRouter } from "./src/routes/meRouter.js"

const app = express()
const PORT = 3000

app.use(logger)
app.use(express.json())
app.use(fakeUser)

app.get("/", (req, res) => {
    res.status(200).json({
        message: "Barber Booking API işləyir",
        endpoints: {
            barbers: "/barbers",
            me: "/me"
        }
    })
})

app.use("/barbers", barbersRouter)
app.use("/me", meRouter)

app.use(notFound)
app.use(errorHandler)

app.listen(PORT, () => {
    console.log(`Server Running on ${PORT}`)
})