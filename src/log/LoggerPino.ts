import { pinoHttp } from "pino-http";

export const logger = pinoHttp({
     redact: {
    paths: ['req.headers', 'res.headers'], // 🔥 remove headers
    remove: true
  },
    transport: {
        target: "pino-pretty",
        options: {
            ignore: "pid, hostname, req.headers, res.readers",
            translateTime: "SYS:standard",
            colorize: true
        }
    }
})