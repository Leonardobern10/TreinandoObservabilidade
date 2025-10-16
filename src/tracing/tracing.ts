import { getNodeAutoInstrumentations } from "@opentelemetry/auto-instrumentations-node";
import { OTLPTraceExporter } from "@opentelemetry/exporter-trace-otlp-http";
import { resourceFromAttributes } from "@opentelemetry/resources";
import { NodeSDK } from "@opentelemetry/sdk-node";
import { Resource } from '@opentelemetry/resources';
import { SEMRESATTRS_SERVICE_NAME } from "@opentelemetry/semantic-conventions";

const traceExporter = new OTLPTraceExporter({
    url: 'http://localhost:4318/v1/traces'
});

const resource = resourceFromAttributes({
  [SEMRESATTRS_SERVICE_NAME]: "employee-service",
});

const sdk = new NodeSDK({
  resource,
  traceExporter,
  instrumentations: [getNodeAutoInstrumentations()],
});

sdk
  .start()
  .then(() => console.log("✅ OpenTelemetry inicializado com sucesso!"))
  .catch((err) => console.error("Erro ao iniciar OpenTelemetry:", err));

// 🔻 Finalização segura ao encerrar o processo
process.on("SIGTERM", () => {
  sdk
    .shutdown()
    .then(() => console.log("Tracing encerrado."))
    .catch((err) => console.error("Erro ao encerrar tracing:", err))
    .finally(() => process.exit(0));
});