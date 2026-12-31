# Label Print

A static page that turns the data in its link into a label PDF. It prints exactly what it is sent, sends nothing to a server and stores nothing.

`main` is the live page. Change it only through a branch, after a test print.

## Link

`index.html#d=<URL-encoded JSON>`

```json
{"v":2,"w":50,"h":25,"qr":"left","auto":true,
 "docs":[{"name":"Labels 01-JAN-26","s":["B","b","n","n","n"],
  "labels":[{"q":"SM-0000","l":["SM-0000","0.5 Kg","Organic - Dry Leaf","Season Winter","Harvest 12-NOV-25"],"ft":"Received 20-NOV-25"}]}]}
```

| Field | Meaning |
|---|---|
| `w`, `h` | Label size in mm. Without them: 50.8 x 37. Can be set for all, per doc or per label |
| `qr` | `left`, `top` or `none` |
| `docs` | One PDF each; `name` is the file name |
| `labels` | `q` = QR text, `l` = text lines, `ft` = small text under the QR |
| `s` | Line styles in order: `B` big bold, `b` bold, `n` normal, `s` small |
| `auto` | `true` = the first PDF downloads by itself |

Send only the lines that have a value. Print at 100% (actual size).

## Change or undo

1. Make a branch, change the page, raise the version in `index.html` and the cache name in `sw.js`.
2. Check one label, one set of bag labels and one slip.
3. Merge to `main` to go live. To undo, revert that merge.
