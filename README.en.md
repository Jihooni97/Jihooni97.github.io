# Small Hours

[한국어](README.md) · **English**

The front page of [jihooni97.github.io](https://jihooni97.github.io/): the apps of Jihooni97 in one place.
Plain HTML, CSS and JavaScript. No build step, no trackers, nothing loaded from other sites.

## Add an app

1. Put a square icon into `icons/`.
2. Copy a block in `apps.js` and change it. The comment at the top of the file explains each line.

With more than four apps the page switches to smaller icons by itself.

## See it on your computer

```bash
python3 -m http.server 4197 --bind 127.0.0.1
```

Then open http://localhost:4197/.
