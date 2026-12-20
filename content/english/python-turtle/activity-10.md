---
title: "Activity 10 - Randomizing the color of your mandala flower petals"
date: 2019-07-25T13:24:17-07:00
weight: 13
draft: false
---

<p style="text-align: center;"><iframe title="Randomizing mandala flower petal colors with Python Turtle" width="560" height="315" src="https://youtube.com/embed/u7PMmNbOyXg" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></p>

![A mandala flower with overlapping petals in different colors.](../media/mandala-color.png)

We’ve successfully set the color of the mandala flower to an RGB value. Now, let's explore changing the color of the individual mandala flower petals? 

The starter code includes `import random`. Use `random.randint(0, 255)` to pick a whole number for each RGB value. Python includes both ends of the range, so 0 and 255 are both possible.

This activity starts with fresh code. Inside `mandala_flower()`, add `turtle.colormode(255)` before the `for` loop. Line it up with the `for` statement.

Inside the loop, call `random.randint(0, 255)` three times, once each for red, green and blue. Pass those values to `turtle.color()` before calling `figure_8()`. Run the program twice. How do the colors of Alex's flower change?

<iframe title="Interactive Python Turtle code editor for randomizing mandala flower colors" src="https://codebunga.com/embed/9p33pb4d" width="100%" height="600" frameborder="0" marginwidth="0" marginheight="0" allowfullscreen></iframe>
<br>
<br>

Congratulations! You helped Alex make a honeycomb and a flower! He can now happily live in his beehive, and make lots of honey! Your final image should look something like this:

![Alex's honeycomb and a flower drawn with different colors for each figure eight.](../media/turtle-honeycomb-flower.png)
