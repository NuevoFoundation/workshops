---
title: "Activity 5 - Drawing a honeycomb"
date: 2019-07-25T13:24:17-07:00
weight: 7
draft: false
---

<p style="text-align: center;"><iframe title="Drawing a honeycomb with Python Turtle" width="560" height="315" src="https://youtube.com/embed/Z6omKevIUKo" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></p>

<img src="../media/bee_honeycomb.png" alt="Honeycomb drawing" width="25%" />

Let's build Alex's honeycomb! Draw 6 hexagons in a ring. Their inside edges will form a seventh hexagon in the center.

Create a function called `draw_honeycomb()`. Inside it, use a loop to repeat these steps 6 times:

1. Call `draw_hexagon()` from Activity 4.
2. Keep the pen down and move forward **50 pixels** along the edge you just drew.
3. Turn right **60 degrees** to face the next edge.

Call `draw_honeycomb()` below your function. Can you count all 7 hexagons?

Note that the drawing of the honeycomb may take a while. You can change how fast the turtle draws the honeycomb by setting the turtle's speed to a number between `1` and `10`, `1` being the slowest and `10` being the fastest. Place this code near where we change the color of the turtle.

``` python
turtle.speed(8)
```

<iframe title="Interactive Python Turtle code editor for drawing a honeycomb" src="https://codebunga.com/embed/hfrc3v37" width="100%" height="600" frameborder="0" marginwidth="0" marginheight="0" allowfullscreen></iframe>
