# Pattern Matching in Blood

The code for the post [Pattern Matching in Blood](https://blog.petehouston.com/posts/blood-pattern-matching). It belongs to the series [Learn Blood Programming for Beginners](https://blog.petehouston.com/series/learn-blood-programming-for-beginners) on [my blog](https://blog.petehouston.com).

Use match, is and let else in Blood to check the shape of a value and take it apart, with guards, alternatives, tuples and nested patterns.

> [!WARNING]
> Blood is early pre-alpha and will change a lot, with no backward compatibility before 1.0. The ownership checker has known gaps. The cryptography and TLS are unaudited. Do not use them in production.

## Get the code

```bash
git clone https://github.com/petehouston/learn-blood-programming-for-beginners.git
cd learn-blood-programming-for-beginners/13-blood-pattern-matching
```

You need Blood 0.0.25. If you don't have it yet, see [How to Install Blood and Run Your First Program](https://blog.petehouston.com/posts/install-blood-first-program). A newer version may need small changes in the code.

## Run the examples

### Describe events

File: [`01-events.blood`](01-events.blood)

```bash
blood run 01-events.blood
```

Output:

```text
a click in the corner
a click at 12, 40
escape
shift and key 65
an empty text
the text 'hello'
goodbye
```

### Rock, paper, scissors

File: [`02-rock-paper-scissors.blood`](02-rock-paper-scissors.blood)

```bash
blood run 02-rock-paper-scissors.blood
```

Output:

```text
Hand.Rock against Hand.Scissors: the first player
Hand.Paper against Hand.Paper: nobody
Hand.Rock against Hand.Paper: the second player
```

### FizzBuzz with patterns

File: [`03-fizzbuzz.blood`](03-fizzbuzz.blood)

```bash
blood run 03-fizzbuzz.blood
```

Output:

```text
1 2 Fizz 4 Buzz Fizz 7 8 Fizz Buzz 11 Fizz 13 14 FizzBuzz
```

### Look deep into a value

File: [`04-nested.blood`](04-nested.blood)

```bash
blood run 04-nested.blood
```

Output:

```text
Ana, write to ana@example.com
Leo, call 555-0134
Mia, call +47 555-0199
Tom can't be reached
```

### Check for a single case

File: [`05-is.blood`](05-is.blood)

```bash
blood run 05-is.blood
```

Output:

```text
failed: no network
1 good, first is fine: true
```

### Leave early if the shape is wrong

File: [`06-let-else.blood`](06-let-else.blood)

```bash
blood run 06-let-else.blood
```

Output:

```text
width is 80
can't read 'height=abc'
can't read 'nonsense'
```

### A range as a pattern

File: [`07-range-pattern.blood`](07-range-pattern.blood)

```bash
blood run 07-range-pattern.blood
```

This one doesn't compile, on purpose. The message is:

```text
[load] rejected syntax_error: Blood has no range patterns (`a..b`, `a..=b`): use an if guard: x if x >= a && x <= b (07-range-pattern.blood) at 07-range-pattern.blood:4:10
 --> 07-range-pattern.blood:4:10
  |
4 |         1..=9 => "one digit",
```

## Read the post

[Pattern Matching in Blood](https://blog.petehouston.com/posts/blood-pattern-matching) explains each example step by step.

- Previous: [How to Use Enums in Blood](../12-blood-enums)
- Next: [Error Handling in Blood](../14-blood-error-handling)
- All posts: [Learn Blood Programming for Beginners](../README.md)
