---
title: "Bonus Activity - Draw Nuvi"
date: 2026-12-16T01:00:00Z
weight: 16
draft: false
---

In this optional activity, combine the shapes and colors you practiced to draw Nuvi, Nuevo Foundation's mascot! This is a more advanced example: it uses lists of points and helper functions to draw and fill shapes. You don't need to understand every line to try it.


Open a Codebunga window:
[Open Codebunga](https://codebunga.com/embed/wm8xfj5y)

Copy all of the Python code below. In Codebunga, select all the starter code and replace it with the copied code, then press Run. Watch how the turtle draws Nuvi!

```python
import turtle
turtle.speed(0)
turtle.hideturtle()
turtle.pensize(3)

def path(points):
    turtle.penup()
    turtle.goto(points[0][0], points[0][1])
    turtle.pendown()
    for x, y in points[1:]:
        turtle.goto(x, y)
def filled(points, shade):
    turtle.color(shade)
    turtle.penup()
    turtle.goto(points[0][0], points[0][1])
    turtle.pendown()
    turtle.begin_fill()
    for x, y in points[1:]:
        turtle.goto(x, y)
    turtle.goto(points[0][0], points[0][1])
    turtle.end_fill()

# Rounded gray base
base = [(-18,-36),(-15,-44),(-10,-49),(-4,-52),(11,-52),(18,-50),(23,-46),(28,-36),(23,-40),(16,-43),(8,-43),(3,-41),(-1,-37),(-5,-36),(-18,-36)]
base = [(x, -36+(y+36)*0.94) for x, y in base]
def basefilled(points, shade): filled([(x, -36+(y+36)*0.94) for x, y in points], shade)
filled(base, "#444448")
basefilled([(-5,-36),(-1,-37),(3,-41),(8,-43),(16,-43),(23,-40),(28,-36),(23,-46),(18,-50),(11,-52),(6,-51),(1,-48),(-3,-43),(-5,-36)], "#29292d")
turtle.color("black")
path(base)

# Body and neck
path([(-28,7),(-32,2),(-35,-5),(-36,-12),(-35,-19),(-32,-26),(-26,-32),(-18,-36),(-5,-36),(-1,-37),(3,-41),(8,-43),(16,-43),(23,-40),(28,-36),(33,-29),(36,-23)])
path([(22, 7), (28, 3), (32, -4)])
path([(-18,7),(-20,2),(-20,-3),(-19,-7),(-16,-9),(-13,-8),(-10,-5),(-7,-1),(-4,3),(-1,7)])
path([(10,7),(6,2),(3,-4),(2,-11),(3,-18),(7,-24),(12,-28),(18,-31),(22,-33)])

path([(-27,7),(-30,2),(-31,-3),(-32,-8),(-32,-13),(-31.5,-18),(-31,-21)])
# Arms
filled([(-38,-8),(-35,-8),(-35,-14),(-38,-14)],"white"); turtle.color("black"); path([(-38,-8),(-35,-8),(-35,-14),(-38,-14),(-38,-8)])
turtle.color("white"); turtle.penup(); turtle.goto(-42,-15); turtle.setheading(0); turtle.pendown(); turtle.begin_fill(); turtle.circle(4); turtle.end_fill()
turtle.color("black"); turtle.penup(); turtle.goto(-42,-15); turtle.setheading(0); turtle.pendown(); turtle.circle(4)
outer = [(31,3),(25,2),(21,-1),(19,-5),(18,-10),(19,-15),(21,-19),(25,-22),(31,-23),(37,-22),(41,-19),(43,-15),(44,-10),(43,-5),(41,-1),(37,2),(31,3)]
filled(outer, "#39393d"); turtle.color("black"); path(outer)
inner = [(34,1),(29,0),(26,-3),(24,-7),(24,-13),(26,-17),(29,-20),(34,-21),(39,-20),(42,-17),(44,-13),(44,-7),(42,-3),(39,0),(34,1)]
filled(inner, "white")
turtle.color("black"); path(inner)
shaft = [(31,-7),(44,-7),(44,-13),(31,-13),(29,-12),(29,-8),(31,-7)]
filled(shaft, "white")
turtle.color("black"); path(shaft)
turtle.color("white"); turtle.penup(); turtle.goto(49,-15); turtle.setheading(0); turtle.pendown(); turtle.begin_fill(); turtle.circle(5); turtle.end_fill()
turtle.color("black"); turtle.penup(); turtle.goto(49,-15); turtle.setheading(0); turtle.pendown(); turtle.circle(5)

# Ears and dome
import math
path([(-40-8*math.sin(i*math.pi/24),31.5+11.5*math.cos(i*math.pi/24)) for i in range(25)])
path([(-43,23),(-43,34)])
path([(40+8*math.sin(i*math.pi/24),31.5+11.5*math.cos(i*math.pi/24)) for i in range(25)])
path([(43,23),(43,34)])
path([(2.7+19.3*math.cos(i*math.pi/24),57+13.5*math.sin(i*math.pi/24)) for i in range(25)])
path([(-16,60),(9,60)])

# Head frame and black screen
path([(-40,7),(-40,57),(40,57),(40,7),(-40,7)])
def screenfilled(points, shade): filled([(x, y+1.5) for x, y in points], shade)
def panelfilled(points, shade): filled([(x*0.98, y+0.5) for x, y in points], shade)
turtle.pensize(1); panelfilled([(-34,12),(-34.7,12.3),(-35,13),(-35,45),(-34.7,45.7),(-34,46),(34,46),(34.7,45.7),(35,45),(35,13),(34.7,12.3),(34,12)], "black")

# Warm orange eyes
import math
turtle.pensize(1)
screenfilled([(-23+2.5*math.cos(i*math.pi/24), 22.5+5.8*math.sin(i*math.pi/24)) for i in range(49)], "orange")
screenfilled([(23+2.5*math.cos(i*math.pi/24), 22.5+5.8*math.sin(i*math.pi/24)) for i in range(49)], "orange")
```

## How does the code draw Nuvi?

The program uses Turtle as a drawing pen. `speed(0)` draws quickly, `hideturtle()` hides the turtle, and `pensize(3)` sets the line width.

A pair like `(-40, 7)` is a point: the first number is the left-right position (x), and the second is the down-up position (y). Lists of points describe the shapes.

`path(points)` is a reusable function. It lifts the pen with `penup()`, moves to the first point, puts the pen down with `pendown()`, and uses a loop to connect the remaining points with lines.

`filled(points, shade)` also connects the points and returns to the start. `begin_fill()` and `end_fill()` color the closed shape. The shade tells Turtle which color to use.

The sections build Nuvi one part at a time: the base, body and arms, ears and dome, screen, and eyes. Some helpers adjust the points, and `math.sin()` and `math.cos()` help make points along curves. You can explore the drawing without understanding all the math yet!

## Try it yourself

Find the two lines under `# Warm orange eyes`. Change `"orange"` in both lines to another color, such as `"blue"`, and run the program again. What changed?

Look for `turtle.penup()` and `turtle.pendown()` in the `path` function. What do you think they do? Try adding your own shapes and colors around Nuvi using what you learned.
