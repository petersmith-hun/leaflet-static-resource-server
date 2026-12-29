import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
    resolve: {
        alias: {
            "@app": fileURLToPath(new URL("./src/lsrs", import.meta.url)),
            "@package": fileURLToPath(new URL("./package.json", import.meta.url)),
            "@build-time": fileURLToPath(new URL("./build-time.json", import.meta.url)),
            "@testdata/dao": fileURLToPath(new URL("./tests/lsrs/core/dao/uploaded-file-dao.testdata", import.meta.url)),
            "@testdata/service": fileURLToPath(new URL("./tests/lsrs/core/service/service.testdata", import.meta.url)),
            "@testdata/web": fileURLToPath(new URL("./tests/lsrs/web/web.testdata", import.meta.url))
        }
    },
    test: {
        globals: true,
        environment: "node",
        env: { NODE_ENV: "test" },
        maxWorkers: 2,
        setupFiles: ["./tests/setup.ts"],
        coverage: {
            enabled: true,
            provider: "v8",
            include: [
                "src/lsrs/core/**/*.ts",
                "src/lsrs/helper/**/*.ts",
                "src/lsrs/web/**/*.ts"
            ],
            reporter: ["text", "html"],
            thresholds: { lines: 90, branches: 80 }
        }
    }
});
