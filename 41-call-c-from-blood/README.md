# How to Call C Code From Blood

The code for the post [How to Call C Code From Blood](https://blog.petehouston.com/posts/call-c-from-blood). It belongs to the series [Learn Blood Programming for Beginners](https://blog.petehouston.com/series/learn-blood-programming-for-beginners) on [my blog](https://blog.petehouston.com).

Call functions of the C library from Blood, add your own C file to a project, pass lists and texts to C, and build a Blood library for C programs.

> [!WARNING]
> Blood is early pre-alpha and will change a lot, with no backward compatibility before 1.0. The ownership checker has known gaps. The cryptography and TLS are unaudited. Do not use them in production.

## Get the code

```bash
git clone https://github.com/petehouston/learn-blood-programming-for-beginners.git
cd learn-blood-programming-for-beginners/41-call-c-from-blood
```

You need Blood 0.0.25. If you don't have it yet, see [How to Install Blood and Run Your First Program](https://blog.petehouston.com/posts/install-blood-first-program). A newer version may need small changes in the code.

You also need `clang`.

## Run the examples

### Call a function of the C library

Folder: [`cmath`](cmath)

```bash
cd cmath
blood run
cd ..
```

Output:

```text
42
5
```

### Bring your own C code

Folder: [`numbers`](numbers)

```bash
cd numbers
blood run
cd ..
```

Output:

```text
3.0
HELLO FROM C
```

### Use Blood from C

Folder: [`words`](words)

```bash
cd words
blood build words --release --emit staticlib --emit-header words.h -o libwords.a
clang host.c libwords.a -o host
./host
cd ..
```

Output:

```text
ok: built words -> libwords.a
5 words
```

## Read the post

[How to Call C Code From Blood](https://blog.petehouston.com/posts/call-c-from-blood) explains each example step by step.

- Previous: [How to Use SQLite in Blood](../40-blood-sqlite)
- Next: [How to Compile Blood to WebAssembly](../42-blood-webassembly)
- All posts: [Learn Blood Programming for Beginners](../README.md)
