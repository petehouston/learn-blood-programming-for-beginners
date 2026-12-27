import { readFile } from "node:fs/promises";
import { WASI } from "node:wasi";

const wasi = new WASI({ version: "preview1", args: ["hello"], env: {} });
const code = await readFile("hello.wasm");
const { instance } = await WebAssembly.instantiate(code, wasi.getImportObject());
wasi.start(instance);
