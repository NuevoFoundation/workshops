---
title: "Generate a random number"
draft: false
weight: 1
---

Python's `random` library can pick a number for your game. Use `import random` to load the library. Then use `randint(1, 10)` to pick a whole number from 1 to 10. Both 1 and 10 are possible.

```python
import random
print(random.randint(1, 10))
```

Run the code a few times. You should see one number each time. You might even get the same number twice!

{{% notice tip %}}
You can also play around by changing the range of random numbers. It's fun, give it a try!
{{% /notice %}}

<iframe src="https://codebunga.com/embed/x2ixjiq6" title="Generate a random number - Codebunga editor" width="100%" height="600" frameborder="0" marginwidth="0" marginheight="0" allowfullscreen></iframe>