import express from 'express';
import { employeeData } from './data/employeeData';
import { logger } from './log/LoggerPino';
import { metricsMiddleware } from './middlewares/metricsMiddleware';
import client from "prom-client";
import { allEmployes, employeeById, employeeByNome } from './services/EmployeeService';

const app = express();

app.use(express.json());
app.use(logger);
app.use(metricsMiddleware);

app.get("/", async (req, res) => {
    try {
        const employees = await allEmployes();
        req.log.info({ method: req.method, url: req.url}, "Requisição recebida!");
        res.status(200).json({ employees : employees})
    } catch (error) {
        req.log.error(error, "Erro ao buscar funcionários!");
        res.status(500).json({error: "Erro ao buscar funcionários!" });
    }
})

app.get("/metrics", async (req, res) => {
    res.set("Content-Type", client.register.contentType);
    res.end(await client.register.metrics());
})

app.get("/nome", async (req, res) => {
    const {nome} = req.query;
    try {
        if (nome) {
            const employee = await employeeByNome(String(nome));
            if (!employee || employee.length === 0)  res.status(404).json({error: "This employee is not found"});
            else res.status(200).json({employee: employee});
        } else {
            res.status(400).json({error: "This params not exists."})
        }
    } catch (error) {
        res.status(500).json({error: "It isn't possible to process this request. Try again later."})
        req.log.error(error);
    }
})

app.get("/:id", async (req, res) => {
    const { id } = req.params;
    req.log.info({ method: req.method, url: req.url}, "Requisição recebida!");
    try {
        if (id) {
            const employee = await employeeById(Number(id));
            if (employee) {
                res.status(200).json({employee: employee});
            } else {
                res.status(404).json({message: "This employee is not found."})
            }
        } else {
            res.status(400).json({error: "This id is not value."})
        }
    } catch (error) {
        res.status(200).json({error: error});
        res.log.error(error);
    }
})

app.listen(3000, async () => console.log("Server running on http://localhost:3000"));