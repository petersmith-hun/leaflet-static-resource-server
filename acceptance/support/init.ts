import os from "os";
import { register } from "tsx/esm/api";
import { BeforeAll } from "@cucumber/cucumber";

register({ tsconfig: "./tsconfig.json" });

BeforeAll(async () => {
    const { expect } = await import("vitest");
    Object.assign(globalThis, { expect });
});

export const uploadPath = `${os.tmpdir()}/lsrs-storage`;
export const databasePath = `acceptance/out/lsrs-sqlite.db`;

process.env.NODE_ENV = "test";
process.env.NODE_CONFIG = JSON.stringify({
    lsrs: {
        datasource: {
            uri: `sqlite:${databasePath}`
        },
        storage: {
            "upload-path": uploadPath
        }
    }
});
