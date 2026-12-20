---
title: "Activity 2: Modify your color board"
date: 2026-04-25T00:00:00-07:00
prereq: "Python Basics, Python Pixels: Colors and Pixels, Python Image manipulation: Open an image"
difficulties: ["intermediate"]
weight: 2
draft: false
---

<iframe width="560" height="315" src="https://www.youtube.com/embed/WkI5ij6pTWI" title="Activity 2: Modify your color board - YouTube video" frameborder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>


## Example one: Make a diagonal

```python
#This creates the original colorboard.
from PIL import Image
img = Image.new('RGB', (60, 30), 'red')
img.save('pil_red.png')
# Move one pixel right and one pixel down each time.
x = 0
y = 0
while x < 20 and y < 20:
    img.putpixel((x, y), (0, 0, 0))
    x += 1
    y += 1
img.save('pil_red.png')
```

This is the picture before adding the diagonal.
<img src="../../media/whileloopbefore.png" alt="Image showing while loop first example" width="60%">

This is the picture after adding the diagonal.
<img src="../../media/whileloopafter.png" alt="Image showing while loop first example result" width="60%">

## Example two: Make a rectangle.

```python
#This creates the original colorboard.
from PIL import Image
img = Image.new('RGB', (60, 30), 'red')
img.save('pil_red.png')
#This uses nested for loop to change the picture.
for x in range(10, 30):
  for y in range(5, 25):
    img.putpixel( (x,y), (0, 0, 0))
img.save('pil_redmodified.png')
```

This is the picture before adding the rectangle.
<img src="../../media/whileloopbefore.png" alt="Image showing for loop first example" width="60%">

This is the picture after adding the rectangle.
<img src="../../media/forloopafter.png" alt="Image showing for loop first example result" width="60%">

## Modifying your own colorboard!

Try each template on its own. Change the board color and starting position to make your own design. On this 60 by 30 board, choose an `x` from 0 to 59 and a `y` from 0 to 29.

#### Template One: Adding a line

```python
from PIL import Image

img = Image.new('RGB', (60, 30), 'red')
width, height = img.size
x = 0
y = 0
color = (0, 0, 0)
while x < width and y < height:
    img.putpixel((x, y), color)
    x += 1
    y += 1
img.save('pixel-activity2.png')
```

#### Template Two: Adding a rectangle

To fit the whole 20 by 10 rectangle, start at an `x` from 0 to 40 and a `y` from 0 to 20. Try starting closer to the edge. The `min()` function picks the smaller of two numbers, so the loops stop at the edge of the board.

```python
from PIL import Image

img = Image.new('RGB', (60, 30), 'red')
initial_position_x = 10
initial_position_y = 5
width = 20
height = 10
color = (0, 0, 0)
end_x = min(initial_position_x + width, img.width)
end_y = min(initial_position_y + height, img.height)
for x in range(initial_position_x, end_x):
    for y in range(initial_position_y, end_y):
        img.putpixel((x, y), color)
img.save('pixel-activity2.png')
```

<a class="my-2 mx-4 btn btn-info" href="https://replit.com/@nuevofoundation/Python-Pixel-Activity2" target="_blank">Launch Replit</a>
