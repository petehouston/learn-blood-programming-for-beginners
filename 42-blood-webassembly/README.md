# How to Compile Blood to WebAssembly

The code for the post [How to Compile Blood to WebAssembly](https://blog.petehouston.com/posts/blood-webassembly). It belongs to the series [Learn Blood Programming for Beginners](https://blog.petehouston.com/series/learn-blood-programming-for-beginners) on [my blog](https://blog.petehouston.com).

Build a Blood program for WebAssembly, run it in Node.js, export functions for a web page, and pass numbers and text between JavaScript and Blood.

> [!WARNING]
> Blood is early pre-alpha and will change a lot, with no backward compatibility before 1.0. The ownership checker has known gaps. The cryptography and TLS are unaudited. Do not use them in production.

## Get the code

```bash
git clone https://github.com/petehouston/learn-blood-programming-for-beginners.git
cd learn-blood-programming-for-beginners/42-blood-webassembly
```

You need Blood 0.0.25. If you don't have it yet, see [How to Install Blood and Run Your First Program](https://blog.petehouston.com/posts/install-blood-first-program). A newer version may need small changes in the code.

You also need `wasm-ld` from LLVM and Node.js.

## Run the examples

### A program for WASI

Folder: [`hello`](hello)

```bash
cd hello
blood build hello.main --target wasm32-wasip1 -o hello.wasm
node run.mjs
cd ..
```

Output:

```text
ok: built hello.main -> hello.wasm
Hello from WebAssembly
```

### Functions for JavaScript

Folder: [`tools`](tools)

```bash
cd tools
blood build tools --target wasm32-unknown-unknown --emit cdylib -o tools.wasm
node try.mjs
cd ..
```

Output:

```text
ok: built tools -> tools.wasm
42
5
```

### Use them in the browser

Folder: [`tools`](tools)

```bash
cd tools
python3 -m http.server 8000
cd ..
```

Open http://localhost:8000 and type something.

## Read the post

[How to Compile Blood to WebAssembly](https://blog.petehouston.com/posts/blood-webassembly) explains each example step by step.

- Previous: [How to Call C Code From Blood](../41-call-c-from-blood)
- Next: [Common Blood Errors and How to Fix Them](../43-common-blood-errors)
- All posts: [Learn Blood Programming for Beginners](../README.md)
