# How to Send HTTP Requests in Blood

The code for the post [How to Send HTTP Requests in Blood](https://blog.petehouston.com/posts/blood-http-requests). It belongs to the series [Learn Blood Programming for Beginners](https://blog.petehouston.com/series/learn-blood-programming-for-beginners) on [my blog](https://blog.petehouston.com).

Fetch data from a web service in Blood with the http package, decode JSON, send a POST request, handle errors and timeouts, and test without a network.

> [!WARNING]
> Blood is early pre-alpha and will change a lot, with no backward compatibility before 1.0. The ownership checker has known gaps. The cryptography and TLS are unaudited. Do not use them in production.

## Get the code

```bash
git clone https://github.com/petehouston/learn-blood-programming-for-beginners.git
cd learn-blood-programming-for-beginners/39-blood-http-requests
```

You need Blood 0.0.25. If you don't have it yet, see [How to Install Blood and Run Your First Program](https://blog.petehouston.com/posts/install-blood-first-program). A newer version may need small changes in the code.

You also need Python 3 for the small test server.

## Run the examples

### Ask your own server

Folder: [`weather`](weather)

```bash
cd weather
python3 -m http.server 8000 --directory data &
sleep 1
blood run
kill %1
cd ..
```

The first command starts a small web server in the background, and the last one stops it.

Output:

```text
Oslo: -3.5 degrees, snow
atlantis: the server answers with 404
```

### Test without a network

Folder: [`weather`](weather)

```bash
cd weather
blood test
cd ..
```

Output:

```text
ok listed=0 picked=2 executed=2 passed=2 failed=0 skipped=0 refused=0
```

### Test the program that asks GitHub

Folder: [`stars`](stars)

```bash
cd stars
blood test
cd ..
```

With an internet connection, `blood run` shows the real number of stars.

Output:

```text
ok listed=0 picked=1 executed=1 passed=1 failed=0 skipped=0 refused=0
```

### Send a note to a stub

Folder: [`notes`](notes)

```bash
cd notes
blood run
cd ..
```

Output:

```text
note 7: buy tea
```

## Read the post

[How to Send HTTP Requests in Blood](https://blog.petehouston.com/posts/blood-http-requests) explains each example step by step.

- Previous: [How to Work With Dates and Times in Blood](../38-blood-dates-times)
- Next: [How to Use SQLite in Blood](../40-blood-sqlite)
- All posts: [Learn Blood Programming for Beginners](../README.md)
