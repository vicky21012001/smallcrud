const express = require('express')
const app = express()
const mongoose = require('mongoose')
const cors = require('cors')
app.use(cors())
const userRouter = require('./routers/routes')

require('./config/db')

app.use(express.json())


const morgan = require('morgan')
app.use(morgan('dev'))

app.use('/',userRouter)


app.listen('3033',()=>{
    console.log('running server 3033')
})



// const  express = require('express')
// const app = express()
// const mongoose = require('mongoose')
// require('./config/db')
// const cors = require('cors')
// app.use(cors())

// const useRoutes = require('./Routers/routes')
// const adminRoutes = require('./Routers/adminroutes')

// const useRoutes1 = require('./Routers/orderRouter');
// const adminRoutes1 = require('./Routers/tradeRoutes');

// const morgan = require('morgan')

// app.use(express.json())
//  app.use(morgan('dev'))
// app.use('/img',express.static('images'))
// app.use('/images',express.static('images'))


//  app.use('/',useRoutes)
//  app.use('/',adminRoutes)
//  app.use('/api', useRoutes1);
// app.use('/api', adminRoutes1);



// app.listen("3003",()=>{
//     console.log('server running port 3003')
// })

