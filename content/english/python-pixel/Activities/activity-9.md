---
title: "Activity 9: Rotate your image"
date: 2026-04-25T00:00:00-07:00
prereq: "Python Basics, Python Pixels: Colors and Pixels, Python Image manipulation: Open an image"
difficulties: ["intermediate"]
weight: 9
draft: false
---

<iframe width="560" height="315" src="https://www.youtube.com/embed/m0d9NT0MEPE" title="Activity 9: Rotate your image - YouTube video" frameborder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>

In this section, we will start to learn how to rotate your image using pixels.

### Example - Rotate your image 180 degree clock-wise

Let us rotate our cat 180 degrees clock-wise.
<img src="../../media/cat.png" alt="Original cat image" width="50%">

```python
# We need to import PIL package to allow manipulation with pixels.
from PIL import Image

# Open the cat image
img = Image.open("cat.png")
width = img.size[0]
height = img.size[1]

# A half turn keeps the original dimensions.
newimg = Image.new('RGB',(width,height) )

# Set the pixel for the new image
for i in range(width): # For every column
    for j in range(height): # For every row
        # Focus on how we get our heightNew.
        heightNew = height - 1 - j
        
        # Focus on how we get our widthNew.
        widthNew = width - 1 - i

        color = img.getpixel((widthNew, heightNew)) # Get the color from original image
        newimg.putpixel((i,j),color) # Put the color into new image

newimg.save("Mycat.png")
```

Wow! This is our new cat after rotating.
<img src="../../media/catrot.png" alt="Cat image rotated" width="50%">

{{% notice note %}}

Pay attention to how we get our heightNew and widthNew. Think about those variables carefully and try to visualize them.

For example, try to apply them on the following 4x4 letter group:

<img src="../../media/table.png" alt="Pixel coordinate reference table" width="15%">

Then rotate it 180 degree clockwise and compare it with the previous output. Are they the same?
{{% /notice %}}


### Challenge - Rotate your cat 90 degrees counter-clock-wise

It's now your turn to rotate your cat 90 degrees counter-clockwise! 

<a class="my-2 mx-4 btn btn-info" href="https://replit.com/@nuevofoundation/Python-Pixel-Activity9" target="_blank">Launch Replit</a>

{{% showanswer Advanced %}}

The Pillow module has functions here that can help simplify the steps above! To do that, let’s look at the `Pillow Image` function `rotate()`.

The rotate image works using angles. For example, `rotate(45)` will tilt your picture sideways by 45 degrees. Using `rotate(90)` will turn your picture sideways.

Let’s give that a try! Let’s rotate the image before we save it:

```python
from PIL import Image
image = Image.open("cat.png")
image.rotate(90)
image.save("Mycat.png")
```

Hmm, the picture didn’t seem to rotate. Why? Well, the image we opened is saved in the image variable. When we rotate the picture, we don’t save the rotated picture in any variable, so our code doesn’t save the rotated image.

Save the rotated image instead. Use `expand=True` so the whole cat fits when the width and height swap places.

```python
from PIL import Image
image = Image.open("cat.png")
image = image.rotate(90, expand=True)
image.save("Mycat.png")
```

Challenge: can you turn this image all the way around? Can you turn the image 3/4ths of the
way around without using an angle > 180? (Hint: try using negative angle numbers!)

After a half turn (180 degrees), my image looks like this:

<img src="../../media/upside_down.png" alt="cat upside down" width="50%">
</br>
{{% /showanswer %}}

