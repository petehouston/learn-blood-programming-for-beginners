# How to Upgrade Blood to a New Version

The code for the post [How to Upgrade Blood to a New Version](https://blog.petehouston.com/posts/upgrade-blood). It belongs to the series [Learn Blood Programming for Beginners](https://blog.petehouston.com/series/learn-blood-programming-for-beginners) on [my blog](https://blog.petehouston.com).

Update Blood with blood update, pin the compiler version of a project, rewrite old code with blood rewrite, and go back when something breaks.

> [!WARNING]
> Blood is early pre-alpha and will change a lot, with no backward compatibility before 1.0. The ownership checker has known gaps. The cryptography and TLS are unaudited. Do not use them in production.

## Get the code

```bash
git clone https://github.com/petehouston/learn-blood-programming-for-beginners.git
cd learn-blood-programming-for-beginners/33-upgrade-blood
```

You need Blood 0.0.25. If you don't have it yet, see [How to Install Blood and Run Your First Program](https://blog.petehouston.com/posts/install-blood-first-program). A newer version may need small changes in the code.

## Run the examples

### List the rewrites

Folder: [`garden`](garden)

```bash
cd garden
blood rewrite --list
cd ..
```

Output:

```text
namespace-semicolon
explicit-visibility
bare-match-variant
leading-dot
callable-type
attribute-syntax
```

## Read the post

[How to Upgrade Blood to a New Version](https://blog.petehouston.com/posts/upgrade-blood) explains each example step by step.

- Previous: [How to Lint and Profile Blood Code](../32-lint-profile-blood-code)
- Next: [How to Read User Input in Blood](../34-blood-read-user-input)
- All posts: [Learn Blood Programming for Beginners](../README.md)
