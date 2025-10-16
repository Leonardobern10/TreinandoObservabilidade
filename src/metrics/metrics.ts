import client from 'prom-client';

const collectDefaultMetrics = client.collectDefaultMetrics;
collectDefaultMetrics();

export const httpRequestDurationMicroseconds = new client.Histogram({
    name: "http_request_duration_ms",
    help: "Duração das requisições HTTP em ms",
    labelNames: ["method", "route", "status_code"],
    buckets: [50, 100, 300, 500, 100, 5000],
})