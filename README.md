# Drop It Like It's Prod — Entry #481

A one-line excuse for the worst deploy imaginable: somebody dropped
the production database, and the incident report frames it as a
win — zero query latency, 4.2 TB of storage freed, and a backup
that is only 214 days old.

## What it does

Running `node main.ts` writes a single line of text to `entry.txt`
inside `$MAKEFUN_OUTPUT_DIR` (or `/output` when that variable is
not set). The file holds exactly one line with no trailing newline.

## Run

```sh
node main.ts
```

Node 22, standard library only — no dependencies to install.
