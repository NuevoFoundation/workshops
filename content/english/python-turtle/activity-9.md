---
title: "Activity 9 - Coloring your mandala flower"
date: 2019-07-25T13:24:17-07:00
weight: 12
draft: false
---

<p style="text-align: center;"><iframe title="Coloring a mandala flower with Python Turtle" width="560" height="315" src="https://youtube.com/embed/X3cGRSyeJrs" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></p>

![Blue figure eights overlap to form the petals of a mandala flower.](../media/mandala-blue.png)

Now that we have the shape of a mandala flower, it’s time to color it! We’re still going to use the `turtle.color()` method; however this time we’re going to use an RGB value instead of a string color value, so that we can produce a larger variety of colors.

{{% notice tip %}}

## RGB (Red-Green-Blue) colors

Your screen mixes red, green and blue light to make different colors. For example, mixing red and green light gives you yellow. Explore this [list of colors and their RGB values](https://htmlcolorcodes.com/color-names/).

The three numbers in `turtle.color()` tell the turtle how much red, green and blue to mix, in that order. First, use `turtle.colormode(255)` to tell the turtle that each number can be any whole number from 0 to 255.

{{% /notice %}}

Add these two lines in the space marked for Activity 9:

```python
turtle.colormode(255)
turtle.color(30, 100, 238)
```

Run your code. You should see a blue flower. Change one number at a time and run it again to see how the color changes.

<iframe title="Interactive Python Turtle code editor for coloring a mandala flower" src="https://codebunga.com/embed/56kdzx6h" width="100%" height="600" frameborder="0" marginwidth="0" marginheight="0" allowfullscreen></iframe>
