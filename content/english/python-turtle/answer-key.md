---
title: "Python Turtle - Answer Key"
date: 2020-03-27T20:24:33-07:00
weight: 15
draft: false
hidden: true
---

The below 3 lines are needed for the introduction activity and all the other activities as well. 

```python
import turtle
turtle.color("orange")
turtle.shape("turtle")
```

### Introduction Activity

```python
turtle.color("orange")
turtle.forward(50)
```

### Activity 1

```python
turtle.forward(50)
turtle.left(90)
turtle.forward(50)
turtle.left(90)
turtle.forward(50)
turtle.left(90)
turtle.forward(50)
turtle.left(90)
```

### Activity 2

```python
for i in range(4):
  turtle.forward(50)
  turtle.left(90)
```

### Activity 3

```python
for i in range(6):
  turtle.forward(50)
  turtle.left(60)
```

```python
for i in range(5):
  turtle.forward(50)
  turtle.left(144)
```

```python
for i in range(5):
  turtle.forward(50)
  turtle.left(72)
  turtle.forward(50)
  turtle.right(144)
```

### Activity 4

```python
def draw_hexagon():
  for i in range(6):
    turtle.forward(50)
    turtle.left(60)

draw_hexagon()
```

### Activity 5

```python
def draw_honeycomb():
  for i in range(6):
    draw_hexagon()
    turtle.forward(50)
    turtle.right(60)

draw_honeycomb()
```

### Activity 6

Change both `turtle.forward(50)` calls in `draw_hexagon()` and `draw_honeycomb()` to `turtle.forward(20)`. After `draw_honeycomb()`, add:

```python
turtle.penup()
turtle.goto(100, 100)
turtle.pendown()
```

### Activity 7

```python
def figure_8():
  turtle.circle(50)
  turtle.circle(-50)

figure_8()
```

### Activity 8

```python
def mandala_flower():
  for i in range(35):
    figure_8()
    turtle.right(10)

mandala_flower()
```

### Activity 9

Add these two lines in the space marked for Activity 9, before the drawing starts.

```python
turtle.colormode(255)
turtle.color(30, 100, 238)
```

### Activity 10

Keep `import random` at the top of the starter code. Update `mandala_flower()` and keep the call to it at the bottom of the program.

```python
import random

def mandala_flower():
  turtle.colormode(255)
  for i in range(35):
    red = random.randint(0, 255)
    green = random.randint(0, 255)
    blue = random.randint(0, 255)
    turtle.color(red, green, blue)
    figure_8()
    turtle.right(10)

mandala_flower()
```
