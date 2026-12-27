# Learn Blood Programming for Beginners

All the code from [Learn Blood Programming for Beginners](https://blog.petehouston.com/series/learn-blood-programming-for-beginners), a series on [my blog](https://blog.petehouston.com). It starts with installing Blood and goes on to complete projects, such as a to-do app and a REST API. There is one folder for each post.

> [!WARNING]
> Blood is early pre-alpha and will change a lot, with no backward compatibility before 1.0. The ownership checker has known gaps. The cryptography and TLS are unaudited. Do not use them in production.

## What you will learn

- **The language:** variables, types, functions, structs, enums, pattern matching, error handling, ownership, closures, traits, generics, iterators, contracts, services and namespaces
- **The tools:** packages, unit tests, property tests, debugging, linting, profiling and upgrades
- **Everyday tasks:** user input, files, command line arguments, JSON, dates, HTTP requests, SQLite, C code and WebAssembly
- **Projects:** a guessing game, a word counter, a to-do app, a REST API and a desktop app

## Run the code

The code is written for Blood 0.0.25. Install it first. The post [How to Install Blood and Run Your First Program](https://blog.petehouston.com/posts/install-blood-first-program) shows how to do that. Then get the repository and run your first program:

```bash
git clone https://github.com/petehouston/learn-blood-programming-for-beginners.git
cd learn-blood-programming-for-beginners/01-install-blood-first-program/hello
blood run
```

Each folder has a README with the command and the output of every example. A few things to know:

- Some examples fail on purpose, to show what a message from the compiler looks like. The README says so.
- A few outputs are different on every computer, such as times and random numbers.
- The commands are for Linux and macOS.

## All posts

| # | Post | Code | Summary |
|---|---|---|---|
| 1 | [How to Install Blood and Run Your First Program](https://blog.petehouston.com/posts/install-blood-first-program) | [`01-install-blood-first-program`](01-install-blood-first-program) | Install, blood new, run, test, check, build, single files |
| 2 | [Basic Syntax of Blood](https://blog.petehouston.com/posts/blood-basic-syntax) | [`02-blood-basic-syntax`](02-blood-basic-syntax) | main, printing, comments, blocks, namespaces, naming |
| 3 | [Variables and Data Types in Blood](https://blog.petehouston.com/posts/blood-variables-data-types) | [`03-blood-variables-data-types`](03-blood-variables-data-types) | let, type inference, basic types, tuples, constants, scope |
| 4 | [How to Use Numbers in Blood](https://blog.petehouston.com/posts/blood-numbers) | [`04-blood-numbers`](04-blood-numbers) | Integers, floats, overflow, conversions, rounding, parsing |
| 5 | [How to Use Operators in Blood](https://blog.petehouston.com/posts/blood-operators) | [`05-blood-operators`](05-blood-operators) | Arithmetic, comparison, logic, bits, ?, ??, precedence |
| 6 | [How to Use Strings in Blood](https://blog.petehouston.com/posts/blood-strings) | [`06-blood-strings`](06-blood-strings) | Interpolation, search, split, join, UTF-8, padding |
| 7 | [How to Use Conditionals in Blood](https://blog.petehouston.com/posts/blood-conditionals) | [`07-blood-conditionals`](07-blood-conditionals) | if, else, if as a value, early return, match basics |
| 8 | [How to Use Loops in Blood](https://blog.petehouston.com/posts/blood-loops) | [`08-blood-loops`](08-blood-loops) | for, ranges, while, loop, break, continue, for else |
| 9 | [How to Write Functions in Blood](https://blog.petehouston.com/posts/blood-functions) | [`09-blood-functions`](09-blood-functions) | Parameters, results, mut and move, needs, fails, recursion |
| 10 | [How to Use Lists and Maps in Blood](https://blog.petehouston.com/posts/blood-lists-maps) | [`10-blood-lists-maps`](10-blood-lists-maps) | Vec, arrays, slices, sort, filter, Map, Set |
| 11 | [How to Use Structs in Blood](https://blog.petehouston.com/posts/blood-structs) | [`11-blood-structs`](11-blood-structs) | Fields, defaults, methods, copies, nesting, private fields |
| 12 | [How to Use Enums in Blood](https://blog.petehouston.com/posts/blood-enums) | [`12-blood-enums`](12-blood-enums) | Variants, data in variants, match, Option, Result |
| 13 | [Pattern Matching in Blood](https://blog.petehouston.com/posts/blood-pattern-matching) | [`13-blood-pattern-matching`](13-blood-pattern-matching) | match, guards, tuples, nested patterns, is, let else |
| 14 | [Error Handling in Blood](https://blog.petehouston.com/posts/blood-error-handling) | [`14-blood-error-handling`](14-blood-error-handling) | fail, fails, ?, ??, catch, error types, Result, traps |
| 15 | [How to Use Defer in Blood](https://blog.petehouston.com/posts/blood-defer) | [`15-blood-defer`](15-blood-defer) | defer, order, errdefer, linear values, limits |
| 16 | [How Ownership Works in Blood](https://blog.petehouston.com/posts/blood-ownership) | [`16-blood-ownership`](16-blood-ownership) | Owners, borrowing, mut, move, views, clone |
| 17 | [Memory Management in Blood](https://blog.petehouston.com/posts/blood-memory-management) | [`17-blood-memory-management`](17-blood-memory-management) | Stack and heap, allocations, capacity, Box, trees, arenas, Shared |
| 18 | [How to Use Closures in Blood](https://blog.petehouston.com/posts/blood-closures) | [`18-blood-closures`](18-blood-closures) | Brace syntax, captures, own functions with closures, fn types |
| 19 | [How to Use Traits in Blood](https://blog.petehouston.com/posts/blood-traits) | [`19-blood-traits`](19-blood-traits) | trait, impl, default methods, bounds, Show, enum or trait |
| 20 | [How to Use Generics in Blood](https://blog.petehouston.com/posts/blood-generics) | [`20-blood-generics`](20-blood-generics) | Type parameters, bounds, generic structs and methods |
| 21 | [How to Use Iterators in Blood](https://blog.petehouston.com/posts/blood-iterators) | [`21-blood-iterators`](21-blood-iterators) | for, filter, map, fold, own iterators, lazy sequences |
| 22 | [How to Use Derive in Blood](https://blog.petehouston.com/posts/blood-derive) | [`22-blood-derive`](22-blood-derive) | Show, Eq, Ord, Hash, Default, Copy, Json, hiding a field |
| 23 | [How to Use Contracts in Blood](https://blog.petehouston.com/posts/blood-contracts) | [`23-blood-contracts`](23-blood-contracts) | requires, ensures, assert, types with a where rule |
| 24 | [How Services Work in Blood](https://blog.petehouston.com/posts/blood-services) | [`24-blood-services`](24-blood-services) | needs, provide, own services, layers, fake clock and environment |
| 25 | [How to Work With Bytes in Blood](https://blog.petehouston.com/posts/blood-bytes) | [`25-blood-bytes`](25-blood-bytes) | u8, slices, Bytes, UTF-8, hex, binary formats |
| 26 | [How to Organize Blood Code With Namespaces](https://blog.petehouston.com/posts/blood-namespaces) | [`26-blood-namespaces`](26-blood-namespaces) | namespace, pub, priv, several files, several programs |
| 27 | [How to Manage Packages in Blood](https://blog.petehouston.com/posts/manage-blood-packages) | [`27-manage-blood-packages`](27-manage-blood-packages) | blood pkg, package.blood, lock file, caps, workspaces |
| 28 | [How to Write Unit Tests in Blood](https://blog.petehouston.com/posts/blood-unit-tests) | [`28-blood-unit-tests`](28-blood-unit-tests) | test, assert, failing tests, tables, test layers, blood test |
| 29 | [How to Write Property Tests in Blood](https://blog.petehouston.com/posts/blood-property-tests) | [`29-blood-property-tests`](29-blood-property-tests) | verify.property, random input, shrinking, replay, comparing two versions |
| 30 | [How to Run Code Concurrently in Blood](https://blog.petehouston.com/posts/blood-concurrency) | [`30-blood-concurrency`](30-blood-concurrency) | PoolTasks, scope, fork, all, race, timeouts, par_map, Mutex, Atomic, channels |
| 31 | [How to Debug a Blood Program](https://blog.petehouston.com/posts/debug-blood-programs) | [`31-debug-blood-programs`](31-debug-blood-programs) | traps, backtraces, dbg, assert, gdb |
| 32 | [How to Lint and Profile Blood Code](https://blog.petehouston.com/posts/lint-profile-blood-code) | [`32-lint-profile-blood-code`](32-lint-profile-blood-code) | blood lint, --fix, blood bench, blood profile, faster code |
| 33 | [How to Upgrade Blood to a New Version](https://blog.petehouston.com/posts/upgrade-blood) | [`33-upgrade-blood`](33-upgrade-blood) | blood update, toolchains, pinning, blood rewrite, going back |
| 34 | [How to Read User Input in Blood](https://blog.petehouston.com/posts/blood-read-user-input) | [`34-blood-read-user-input`](34-blood-read-user-input) | StdinLineReader, prompts, numbers, loops, piped input, tests |
| 35 | [How to Read and Write Files in Blood](https://blog.petehouston.com/posts/blood-read-write-files) | [`35-blood-read-write-files`](35-blood-read-write-files) | read_text, write_text, append, lines, folders, paths, errors |
| 36 | [How to Read Command Line Arguments in Blood](https://blog.petehouston.com/posts/blood-command-line-arguments) | [`36-blood-command-line-arguments`](36-blood-command-line-arguments) | std.os.args, cli.Command, options, flags, subcommands, exit codes |
| 37 | [How to Read and Write JSON in Blood](https://blog.petehouston.com/posts/blood-json) | [`37-blood-json`](37-blood-json) | std.Json, encode, decode, attributes, errors, std.json.Value |
| 38 | [How to Work With Dates and Times in Blood](https://blog.petehouston.com/posts/blood-dates-times) | [`38-blood-dates-times`](38-blood-dates-times) | Date, Timestamp, Duration, parsing, formatting, offsets, Timer |
| 39 | [How to Send HTTP Requests in Blood](https://blog.petehouston.com/posts/blood-http-requests) | [`39-blood-http-requests`](39-blood-http-requests) | http client, JSON, POST, errors, timeouts, stub |
| 40 | [How to Use SQLite in Blood](https://blog.petehouston.com/posts/blood-sqlite) | [`40-blood-sqlite`](40-blood-sqlite) | bsqlite, tables, parameters, rows, transactions, tests |
| 41 | [How to Call C Code From Blood](https://blog.petehouston.com/posts/call-c-from-blood) | [`41-call-c-from-blood`](41-call-c-from-blood) | extern service, ffi, arrays, text, exporting functions |
| 42 | [How to Compile Blood to WebAssembly](https://blog.petehouston.com/posts/blood-webassembly) | [`42-blood-webassembly`](42-blood-webassembly) | wasm32 targets, WASI, exports, memory, a page in the browser |
| 43 | [Common Blood Errors and How to Fix Them](https://blog.petehouston.com/posts/common-blood-errors) | [`43-common-blood-errors`](43-common-blood-errors) | Compiler messages and traps, explained with examples |
| 44 | [How to Build a Number Guessing Game in Blood](https://blog.petehouston.com/posts/blood-number-guessing-game) | [`44-blood-number-guessing-game`](44-blood-number-guessing-game) | A complete project: random numbers, input, files, tests |
| 45 | [Build a Word Frequency Counter in Blood](https://blog.petehouston.com/posts/blood-word-frequency-counter) | [`45-blood-word-frequency-counter`](45-blood-word-frequency-counter) | A complete project: text, maps, sorting, arguments, tasks |
| 46 | [Build a To Do App for the Terminal in Blood](https://blog.petehouston.com/posts/blood-todo-app) | [`46-blood-todo-app`](46-blood-todo-app) | A complete project: commands, dates, JSON, errors, tests |
| 47 | [How to Build a REST API in Blood](https://blog.petehouston.com/posts/blood-rest-api) | [`47-blood-rest-api`](47-blood-rest-api) | A complete project: a server with routes, storage and tests |
| 48 | [Build a Desktop App in Blood](https://blog.petehouston.com/posts/blood-desktop-app) | [`48-blood-desktop-app`](48-blood-desktop-app) | A complete project: a window, state, messages, a timer |

## Having a question?

If you have any question, open an issue on this repo or send me a message through the [contact page](https://blog.petehouston.com/contact) on my blog.
