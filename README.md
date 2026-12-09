# Line Sweep Closest Pair Lab

Switch on **Show every equally close pair** to highlight all exact ties at the chosen sweep step. The count updates even with the overlay off.

Add points to a plane, step a vertical sweep across them, and compare its closest pair with an exhaustive check.

[Open the browser app](https://surfingcoder.com/apps/line-sweep-closest-pair-lab/)

![Browser capture of the working app](docs/demo.webp)

Add up to 30 points by clicking the plot or entering coordinates. Use the sweep controls to follow the search. The results compare the current sweep distance and the full exhaustive pass.

## Run locally

From the repository root, run `python -m http.server 8000` and open [localhost:8000](http://localhost:8000/). All inputs are processed in the browser.

## Verify

Run `node --test` with Node.js 22 or newer.
