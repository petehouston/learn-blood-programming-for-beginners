# How to Write Property Tests in Blood

The code for the post [How to Write Property Tests in Blood](https://blog.petehouston.com/posts/blood-property-tests). It belongs to the series [Learn Blood Programming for Beginners](https://blog.petehouston.com/series/learn-blood-programming-for-beginners) on [my blog](https://blog.petehouston.com).

Let the computer invent hundreds of inputs for your Blood functions with verify.property, and get the smallest input that breaks them.

> [!WARNING]
> Blood is early pre-alpha and will change a lot, with no backward compatibility before 1.0. The ownership checker has known gaps. The cryptography and TLS are unaudited. Do not use them in production.

## Get the code

```bash
git clone https://github.com/petehouston/learn-blood-programming-for-beginners.git
cd learn-blood-programming-for-beginners/29-blood-property-tests
```

You need Blood 0.0.25. If you don't have it yet, see [How to Install Blood and Run Your First Program](https://blog.petehouston.com/posts/install-blood-first-program). A newer version may need small changes in the code.

## Run the examples

### Run the property tests

Folder: [`biggest`](biggest)

```bash
cd biggest
blood test
cd ..
```

Output:

```text
ok listed=0 picked=2 executed=2 passed=2 failed=0 skipped=0 refused=0
```

### A property that finds a bug

Folder: [`pack`](pack)

```bash
cd pack
blood test
cd ..
```

This one fails on purpose. The numbers can be different on your computer.

Output:

```text
query-v2 test scope=workspace
pack.unpacking restores the text (depth 0, Direct) native
  fail cases=1: blood failure: assert failed in verify:verify.Proof.assert_ok (.blood/pkgs/verify/assert.blood:55)
expected proved or sampled, got violated property property custom:falsified: property: property failed at trial 1 of 300: draws [1, 2] (2 draws, 22 shrink replays); seed 5; replay bt1_8_property_7687626429108956431_1_2 (trial_seed 7687626429108956431, campaign_seed 5)
  replay token: bt1_8_property_7687626429108956431_1_2


  rerun: blood test 'pack.unpacking restores the text' --engine native
listed=0 picked=2 executed=2 passed=1 failed=1 skipped=0 refused=0
```

### Shrinking and generators

Folder: [`sums`](sums)

```bash
cd sums
blood test
cd ..
```

Output:

```text
ok listed=0 picked=1 executed=1 passed=1 failed=0 skipped=0 refused=0
```

## Read the post

[How to Write Property Tests in Blood](https://blog.petehouston.com/posts/blood-property-tests) explains each example step by step.

- Previous: [How to Write Unit Tests in Blood](../28-blood-unit-tests)
- Next: [How to Run Code Concurrently in Blood](../30-blood-concurrency)
- All posts: [Learn Blood Programming for Beginners](../README.md)
