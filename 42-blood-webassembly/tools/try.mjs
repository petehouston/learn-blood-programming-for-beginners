import { readFile } from "node:fs/promises";
import { load } from "./tools.mjs";

const tools = await load(await readFile("tools.wasm"));
console.log(tools.add(20, 22));
console.log(tools.countWords("Blood runs in the browser"));
