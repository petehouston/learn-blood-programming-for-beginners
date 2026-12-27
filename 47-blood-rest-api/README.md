# How to Build a REST API in Blood

The code for the post [How to Build a REST API in Blood](https://blog.petehouston.com/posts/blood-rest-api). It belongs to the series [Learn Blood Programming for Beginners](https://blog.petehouston.com/series/learn-blood-programming-for-beginners) on [my blog](https://blog.petehouston.com).

Build a REST API in Blood with routes, JSON, status codes and checked input, keep the notes in memory, and test everything without a network.

> [!WARNING]
> Blood is early pre-alpha and will change a lot, with no backward compatibility before 1.0. The ownership checker has known gaps. The cryptography and TLS are unaudited. Do not use them in production.

## Get the code

```bash
git clone https://github.com/petehouston/learn-blood-programming-for-beginners.git
cd learn-blood-programming-for-beginners/47-blood-rest-api
```

You need Blood 0.0.25. If you don't have it yet, see [How to Install Blood and Run Your First Program](https://blog.petehouston.com/posts/install-blood-first-program). A newer version may need small changes in the code.

This server is for learning. Don't put it on the internet: Blood's cryptography and TLS code is unaudited.

## Run the examples

### Start the server

Folder: [`notes`](notes)

```bash
cd notes
blood run
cd ..
```

Stop it with Ctrl+C.

### Use it from a second terminal

Folder: [`notes`](notes)

```bash
curl -d '{"text": "Buy tea"}' localhost:8080/notes
curl localhost:8080/notes
```

Output:

```text
{"id":1,"text":"Buy tea"}
[{"id":1,"text":"Buy tea"}]
```

### Run the tests

Folder: [`notes`](notes)

```bash
cd notes
blood test
cd ..
```

Output:

```text
ok listed=0 picked=2 executed=2 passed=2 failed=0 skipped=0 refused=0
```

## Read the post

[How to Build a REST API in Blood](https://blog.petehouston.com/posts/blood-rest-api) explains each example step by step.

- Previous: [Build a To Do App for the Terminal in Blood](../46-blood-todo-app)
- Next: [Build a Desktop App in Blood](../48-blood-desktop-app)
- All posts: [Learn Blood Programming for Beginners](../README.md)
