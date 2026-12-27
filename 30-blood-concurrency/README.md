# How to Run Code Concurrently in Blood

The code for the post [How to Run Code Concurrently in Blood](https://blog.petehouston.com/posts/blood-concurrency). It belongs to the series [Learn Blood Programming for Beginners](https://blog.petehouston.com/series/learn-blood-programming-for-beginners) on [my blog](https://blog.petehouston.com).

Run several tasks at the same time in Blood with scope and fork, use all processor cores with par_map, and share data safely between tasks.

> [!WARNING]
> Blood is early pre-alpha and will change a lot, with no backward compatibility before 1.0. The ownership checker has known gaps. The cryptography and TLS are unaudited. Do not use them in production.

## Get the code

```bash
git clone https://github.com/petehouston/learn-blood-programming-for-beginners.git
cd learn-blood-programming-for-beginners/30-blood-concurrency
```

You need Blood 0.0.25. If you don't have it yet, see [How to Install Blood and Run Your First Program](https://blog.petehouston.com/posts/install-blood-first-program). A newer version may need small changes in the code.

## Run the examples

### Two tasks at the same time

File: [`01-scope-fork.blood`](01-scope-fork.blood)

```bash
blood run 01-scope-fork.blood
```

Output:

```text
tea is ready
cake is ready
less than 450 ms: true
```

### Wait for all of them

File: [`02-all.blood`](02-all.blood)

```bash
blood run 02-all.blood
```

Output:

```text
the halves make 7
7 can't be halved
```

### The first answer and a time limit

File: [`03-race-timeout.blood`](03-race-timeout.blood)

```bash
blood run 03-race-timeout.blood
```

Output:

```text
answer from Oslo
that takes too long
```

### Count primes on all cores

File: [`04-par-map.blood`](04-par-map.blood)

```bash
blood run 04-par-map.blood
```

Output:

```text
283146 primes in 40 pieces
```

### Two tasks change one variable

File: [`05-data-race.blood`](05-data-race.blood)

```bash
blood run 05-data-race.blood
```

This one doesn't compile, on purpose. The message is:

```text
[access] rejected worker_violation: cannot mutate `visitors` of type `u64` in a concurrent task: return the result and update the binding after the task finishes (script:script.main) at 05-data-race.blood:5:13 (expr 7)
 --> 05-data-race.blood:5:13
  |
5 |             fork { visitors += 1 }
 at 05-data-race.blood:5:13 (expr 7): borrowed here
 --> 05-data-race.blood:5:13
  |
5 |             fork { visitors += 1 }
 at 05-data-race.blood:5:13 (expr 7): borrows `visitors` here
 --> 05-data-race.blood:5:13
  |
5 |             fork { visitors += 1 }
 at 05-data-race.blood:6:13 (expr 13): conflicting argument also uses `visitors` here
 --> 05-data-race.blood:6:13
  |
6 |             fork { visitors += 1 }
error: 1 definition(s) refused
```

### A counter for many tasks

File: [`06-atomic.blood`](06-atomic.blood)

```bash
blood run 06-atomic.blood
```

Output:

```text
142 numbers can be divided by 7
```

### Protect a map with a mutex

File: [`07-mutex.blood`](07-mutex.blood)

```bash
blood run 07-mutex.blood
```

Output:

```text
red: 3
blue: 2
```

### A waiter and a cook

File: [`08-channel.blood`](08-channel.blood)

```bash
blood run 08-channel.blood
```

Output:

```text
cooking one soup
cooking one fish
cooking one cake
```

## Read the post

[How to Run Code Concurrently in Blood](https://blog.petehouston.com/posts/blood-concurrency) explains each example step by step.

- Previous: [How to Write Property Tests in Blood](../29-blood-property-tests)
- Next: [How to Debug a Blood Program](../31-debug-blood-programs)
- All posts: [Learn Blood Programming for Beginners](../README.md)
