# How to Read and Write Files in Blood

The code for the post [How to Read and Write Files in Blood](https://blog.petehouston.com/posts/blood-read-write-files). It belongs to the series [Learn Blood Programming for Beginners](https://blog.petehouston.com/series/learn-blood-programming-for-beginners) on [my blog](https://blog.petehouston.com).

Read text files as a whole or line by line in Blood, write and append, list folders, handle missing files, and save data without losing the old version.

> [!WARNING]
> Blood is early pre-alpha and will change a lot, with no backward compatibility before 1.0. The ownership checker has known gaps. The cryptography and TLS are unaudited. Do not use them in production.

## Get the code

```bash
git clone https://github.com/petehouston/learn-blood-programming-for-beginners.git
cd learn-blood-programming-for-beginners/35-blood-read-write-files
```

You need Blood 0.0.25. If you don't have it yet, see [How to Install Blood and Run Your First Program](https://blog.petehouston.com/posts/install-blood-first-program). A newer version may need small changes in the code.

## Run the examples

### Write a file and read it

File: [`01-write-read.blood`](01-write-read.blood)

```bash
blood run 01-write-read.blood
```

Output:

```text
The file has 15 bytes.
- tea
- milk
- bread
```

### Handle a missing file

File: [`02-missing.blood`](02-missing.blood)

```bash
blood run 02-missing.blood
```

Output:

```text
0 bytes of notes
notes.txt doesn't exist
/: Is a directory
```

### Add lines to a file

File: [`03-append.blood`](03-append.blood)

```bash
blood run 03-append.blood
```

Output:

```text
Monday: learned about files
Tuesday: forgot everything
```

### Find the longest line

File: [`04-line-by-line.blood`](04-line-by-line.blood)

```bash
blood run 04-line-by-line.blood
```

Output:

```text
violets are blue
```

### Save a file safely

File: [`05-atomic.blood`](05-atomic.blood)

```bash
blood run 05-atomic.blood
```

Output:

```text
score: 25
```

### Create, list and remove folders

File: [`06-folders.blood`](06-folders.blood)

```bash
blood run 06-folders.blood
```

Output:

```text
2027 is a folder
list.txt is a file
photos/2027
photos/2027/sea.txt
photos/list.txt
```

## Read the post

[How to Read and Write Files in Blood](https://blog.petehouston.com/posts/blood-read-write-files) explains each example step by step.

- Previous: [How to Read User Input in Blood](../34-blood-read-user-input)
- Next: [How to Read Command Line Arguments in Blood](../36-blood-command-line-arguments)
- All posts: [Learn Blood Programming for Beginners](../README.md)
