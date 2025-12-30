import { Application, json, urlencoded } from "express";
import http from "http"
import cors from "cors"
import helmet from "helmet"
import hpp from "hpp"
import cookieSession from "cookie-session";
import compression from "compression"



export class ChattyServer {

    private app:Application;
  

    constructor (app: Application) {
        this.app = app
    }

    public start():void {
        this.securedMiddleware(this.app)
        this.standardMiddleware(this.app)
        this.routeMiddleware(this.app)

        this.globalErrorHandler(this.app)
        this.startServer(this.app)
    }


    private securedMiddleware(app:Application) {
        app.use(
            cookieSession(
                {
                    name: 'session',
                    keys: ['test1', 'test2'],
                    maxAge: 24 * 7 * 3600000,
                    secure: false,
              }
            )
        )

        app.use(hpp())
        app.use(helmet())
        app.use(
            cors(
                {
                    origin: '*',
                    credentials: true,
                    optionsSuccessStatus: 200,
                    methods: ["GET", "POST", "PUT", "DELETE",  "OPTIONS"]
                }
            )
        )





    }

    private standardMiddleware(app:Application) {
        app.use(compression())
        app.use(json({limit: '50mb'}))
        app.use(urlencoded({extended: true, limit: '50mb'}))
    }

    private routeMiddleware(app:Application) {}


    private globalErrorHandler(app:Application) {}


    private async startServer(app:Application):Promise<void> {
        try {
            const httpServer :http.Server = new http.Server(app)
            this.startHttpServer(httpServer)


        } catch (error) {
            console.error(error, "  Server Failed... \n")
        }
    }

    private createSocketIO(httpServer: http.Server):void {}

    private startHttpServer(httpServer: http.Server) {
        httpServer.listen(3000, () => {
            console.log("Application Works... \n")
        })
    }







}