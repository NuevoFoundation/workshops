---
title: "Activity 6 - Moving the turtle"
date: 2019-07-25T13:24:17-07:00
weight: 9
draft: false
---

<p style="text-align: center;"><iframe title="Moving the Python Turtle to draw in a new location" width="560" height="315" src="https://youtube.com/embed/JuwS89luH1M" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></p>

<img src="../media/bee_turtle_chat.png" alt="Bee turtle chat" width="25%"/>

Let's make room for a flower next to Alex's honeycomb. In the starter code, change both `turtle.forward(50)` calls to `turtle.forward(20)`. This makes the hexagons smaller and keeps their edges lined up.

``` python
def draw_hexagon():
  for i in range(6):
    turtle.forward(20)
    turtle.left(60)

def draw_honeycomb():
  for i in range(6):
    draw_hexagon()
    turtle.forward(20)
    turtle.right(60)
```

Next, we need to move the turtle to a new location to draw the flower (we don’t want to draw the flower on top of the beehive!). To do this, we first need to use the following methods:

``` python
turtle.penup()
turtle.goto(100, 100)
turtle.pendown()
```

`turtle.penup()` tells the turtle to pick up its pen so it doesn’t draw while it is moving. Then, with `turtle.goto(x,y)`, we are telling the turtle the position where the turtle moves to. After that we tell the turtle to put its pen back down using `turtle.pendown()` so it can start drawing again. 

<img src="../media/graph.png" alt="Graph" width="50%"/>


{{% notice info %}}

## Tip

The `x` and  `y` in the `turtle.goto()` method are the `x` and `y` coordinates of the turtle. We want to change the `x` and  `y` coordinates of the turtle from `(0, 0)` which is center of the image, to somewhere a little further away so that the mandala flower doesn’t cover up part of the honeycomb.

{{% /notice %}}

After `draw_honeycomb()`, move the turtle to `(100, 100)`. You should see the turtle 100 pixels to the right and 100 pixels above the center, with no line connecting it to the honeycomb.

<iframe title="Interactive Python Turtle code editor for practicing coordinates" src="https://codebunga.com/embed/zamtp76x" width="100%" height="600" frameborder="0" marginwidth="0" marginheight="0" allowfullscreen></iframe>
