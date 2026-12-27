# How to Read User Input in Blood

The code for the post [How to Read User Input in Blood](https://blog.petehouston.com/posts/blood-read-user-input). It belongs to the series [Learn Blood Programming for Beginners](https://blog.petehouston.com/series/learn-blood-programming-for-beginners) on [my blog](https://blog.petehouston.com).

Ask questions in the terminal with Blood, read lines until the input ends, turn text into numbers, and ask again when the answer makes no sense.

> [!WARNING]
> Blood is early pre-alpha and will change a lot, with no backward compatibility before 1.0. The ownership checker has known gaps. The cryptography and TLS are unaudited. Do not use them in production.

## Get the code

```bash
git clone https://github.com/petehouston/learn-blood-programming-for-beginners.git
cd learn-blood-programming-for-beginners/34-blood-read-user-input
```

You need Blood 0.0.25. If you don't have it yet, see [How to Install Blood and Run Your First Program](https://blog.petehouston.com/posts/install-blood-first-program). A newer version may need small changes in the code.

## Run the examples

### Ask for a name

File: [`01-first-question.blood`](01-first-question.blood)

```bash
blood run 01-first-question.blood
```

Output:

```text
What's your name? Ana
Hello, Ana!
```

### A function that asks

File: [`02-ask-function.blood`](02-ask-function.blood)

```bash
blood run 02-ask-function.blood
```

Output:

```text
What's your name?   Ana
Where do you live? Lisbon
Hello, Ana from Lisbon!
```

### Text that may be a number

File: [`03-parse.blood`](03-parse.blood)

```bash
blood run 03-parse.blood
```

Output:

```text
21 is a number, and twice as much is 42
-3 isn't a number
2.5 isn't a number
12 apples isn't a number
```

### Ask until the answer is good

File: [`04-ask-again.blood`](04-ask-again.blood)

```bash
blood run 04-ask-again.blood
```

Output:

```text
How old are you? old
Please type a number from 1 to 120.
How old are you? 0
Please type a number from 1 to 120.
How old are you? 34
In ten years, you'll be 44.
```

### Many ways to say yes

File: [`05-yes-no.blood`](05-yes-no.blood)

```bash
blood run 05-yes-no.blood
```

Output:

```text
'y' means yes
' YES ' means yes
'no' means no
'' means no
'maybe' means no
```

### A program with commands

File: [`06-menu.blood`](06-menu.blood)

```bash
blood run 06-menu.blood
```

Output:

```text
> hello
I know: add NAME, list, quit
> add Ana
added Ana
> add Leo
added Leo
> list
Ana, Leo
> quit
```

### Add up the numbers from the input

File: [`07-sum.blood`](07-sum.blood)

```bash
printf '12\n30\nabc\n8\n' | blood run 07-sum.blood
```

Output:

```text
sum: 50, not a number: 1
```

## Read the post

[How to Read User Input in Blood](https://blog.petehouston.com/posts/blood-read-user-input) explains each example step by step.

- Previous: [How to Upgrade Blood to a New Version](../33-upgrade-blood)
- Next: [How to Read and Write Files in Blood](../35-blood-read-write-files)
- All posts: [Learn Blood Programming for Beginners](../README.md)
