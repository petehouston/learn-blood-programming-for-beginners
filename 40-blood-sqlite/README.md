# How to Use SQLite in Blood

The code for the post [How to Use SQLite in Blood](https://blog.petehouston.com/posts/blood-sqlite). It belongs to the series [Learn Blood Programming for Beginners](https://blog.petehouston.com/series/learn-blood-programming-for-beginners) on [my blog](https://blog.petehouston.com).

Create an SQLite database from Blood, insert and read rows with safe parameters, change several things in one transaction, and test it all in memory.

> [!WARNING]
> Blood is early pre-alpha and will change a lot, with no backward compatibility before 1.0. The ownership checker has known gaps. The cryptography and TLS are unaudited. Do not use them in production.

## Get the code

```bash
git clone https://github.com/petehouston/learn-blood-programming-for-beginners.git
cd learn-blood-programming-for-beginners/40-blood-sqlite
```

You need Blood 0.0.25. If you don't have it yet, see [How to Install Blood and Run Your First Program](https://blog.petehouston.com/posts/install-blood-first-program). A newer version may need small changes in the code.

The first run creates the file `shop.db`. Delete it if you want to start again.

## Run the examples

### Create the database and fill it

Folder: [`shop`](shop)

```bash
cd shop
blood run
cd ..
```

Output:

```text
added tea with id 1
added cake with id 2
added juice with id 3
3: juice costs 305 cents
1: tea costs 250 cents
```

### Run the tests

Folder: [`shop`](shop)

```bash
cd shop
blood test
cd ..
```

Output:

```text
ok listed=0 picked=1 executed=1 passed=1 failed=0 skipped=0 refused=0
```

## Read the post

[How to Use SQLite in Blood](https://blog.petehouston.com/posts/blood-sqlite) explains each example step by step.

- Previous: [How to Send HTTP Requests in Blood](../39-blood-http-requests)
- Next: [How to Call C Code From Blood](../41-call-c-from-blood)
- All posts: [Learn Blood Programming for Beginners](../README.md)
