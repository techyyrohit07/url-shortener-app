const express = require('express');
const path = require('path')
const cookieParser = require('cookie-parser')
const urlRouter = require('./routes/url');
const staticRoute = require('./routes/staticroutes')
const userRoute = require('./routes/user')

const { connectToMongoDb } = require('./connection');
const { Url } = require('./models/url');
const { checkAuthentication, restrictTo } = require('./middlewares/auth');
const app = express()

const PORT = 8001

connectToMongoDb('mongodb://127.0.0.1:27017/short-id').then(() => console.log("MongoDB connected"))

app.set('view engine' , 'ejs')
app.set('views', path.resolve('./views') )

app.use(express.json())
app.use(express.urlencoded({extended: false}))
app.use(cookieParser())
app.use(checkAuthentication)

app.use('/url',restrictTo(['NORMAL', 'ADMIN']),urlRouter)

app.use('/', staticRoute)

app.use('/check-url/:id', async (req, res) => {
    const shortId = req.params.id
    const entry = await Url.findOneAndUpdate({
        shortId    
    }, {
        $push : {
            visitHistory : {
                timeStamp : Date.now()
            }
        }
    })
    
    
    return res.redirect(entry.redirectUrl)
} )

app.use('/user', userRoute)


app.listen(PORT, () => {
    console.log(`Server started at PORT: `, PORT);
    
})

