---
title: A drift diary
description: Eighteen months of watching a cheap pressure sensor slowly disagree with the sea, and what the log taught me.
pubDate: 2025-06-02
tags: [sensing, open-data]
---
The sensor was installed in spring. By autumn it was reading three centimetres high; by the following spring, five.

## What I did

1. Wrote down every reading I trusted, and why.
2. Fitted a slow drift term against the tidal harmonics rather than against a reference.
3. Published the fit, the residuals and the code.

```python
def correct(level, t, k):
    """Remove a linear drift of k metres per day."""
    return level - k * t
```

Nothing here is clever. The value is in the log, which lets anyone check me.
