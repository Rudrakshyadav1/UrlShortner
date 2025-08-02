import http from 'http';
import app from './app.js'
const server= http.createServer(app);
const PORT=process.env.PORT ||4000;
server.listen(PORT,()=>{
    console.log(`server is running at port ${PORT}`);
})