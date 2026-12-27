# How to Work With Dates and Times in Blood

The code for the post [How to Work With Dates and Times in Blood](https://blog.petehouston.com/posts/blood-dates-times). It belongs to the series [Learn Blood Programming for Beginners](https://blog.petehouston.com/series/learn-blood-programming-for-beginners) on [my blog](https://blog.petehouston.com).

Create and compare dates in Blood, add days and months, parse and format times, deal with time zones, and measure how long something takes.

> [!WARNING]
> Blood is early pre-alpha and will change a lot, with no backward compatibility before 1.0. The ownership checker has known gaps. The cryptography and TLS are unaudited. Do not use them in production.

## Get the code

```bash
git clone https://github.com/petehouston/learn-blood-programming-for-beginners.git
cd learn-blood-programming-for-beginners/38-blood-dates-times
```

You need Blood 0.0.25. If you don't have it yet, see [How to Install Blood and Run Your First Program](https://blog.petehouston.com/posts/install-blood-first-program). A newer version may need small changes in the code.

## Run the examples

### A date and its weekday

File: [`01-first-date.blood`](01-first-date.blood)

```bash
blood run 01-first-date.blood
```

Output:

```text
2027-02-27 is a Saturday
three days later: 2027-03-02
a week before: 2027-02-20
leap year: false
```

### Days between two dates

File: [`02-between.blood`](02-between.blood)

```bash
blood run 02-between.blood
```

Output:

```text
43 days
start is earlier: true
+1: 2027-02-28
+2: 2027-03-31
+3: 2027-04-30
```

### Read and write dates

File: [`03-parse-format.blood`](03-parse-format.blood)

```bash
blood run 03-parse-format.blood
```

Output:

```text
9 May 2027
'2027-02-29' isn't a date
'9.5.2027' isn't a date
Sunday,  9 May 2027, 18:30
09/05/27
```

### Read the clock

File: [`04-now.blood`](04-now.blood)

```bash
blood run 04-now.blood
```

Output:

```text
true
```

### One call in three cities

File: [`05-zones.blood`](05-zones.blood)

```bash
blood run 05-zones.blood
```

Output:

```text
London: Sun 19:00
New York: Sun 14:00
Sydney: Mon 04:00
it ends at 2027-05-09T18:45:00Z
```

### Measure the time

File: [`06-timer.blood`](06-timer.blood)

```bash
blood run 06-timer.blood
```

Output:

```text
result 2999997, less than a second: true
at least 20 ms later: true
```

## Read the post

[How to Work With Dates and Times in Blood](https://blog.petehouston.com/posts/blood-dates-times) explains each example step by step.

- Previous: [How to Read and Write JSON in Blood](../37-blood-json)
- Next: [How to Send HTTP Requests in Blood](../39-blood-http-requests)
- All posts: [Learn Blood Programming for Beginners](../README.md)
