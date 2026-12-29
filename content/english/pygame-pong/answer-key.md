---
title: "Pygame Pong game - Answer Key"
date: 2020-03-29T20:24:33-07:00
weight: 15
draft: false
hidden: true
---

### Activity 1

```python
WIDTH = 800 
# The value of WIDTH was 20 previously
```

### Activity 2

```python
COLOR = (70, 130, 180)
```

### Activity 3

```python
self.paddles.append(Paddle(  # The left paddle
      self.BALL_VELOCITY,
      pygame.K_w,
      pygame.K_s,
      0,
      self.HEIGHT / 2 - self.PADDLE_HEIGHT / 2,
      self.PADDLE_WIDTH,
      self.PADDLE_HEIGHT
      ))
```

### Activity 4

```python
self.paddles.append(Paddle(  # The right paddle
      self.BALL_VELOCITY,
      pygame.K_UP,
      pygame.K_DOWN,
      self.WIDTH - self.PADDLE_WIDTH,
      self.HEIGHT / 2 - self.PADDLE_HEIGHT / 2,
      self.PADDLE_WIDTH,
      self.PADDLE_HEIGHT
      ))
```

### Activity 5

```python
font_label = 'arial'
font_name = pygame.font.match_font(font_label)
```

### Activity 6

When the ball passes the right edge, the left player scores. Use `if ball.x >= self.WIDTH:` in the block that awards that point and returns the ball to the center. The condition `ball.x < 0` checks the left edge.

### Activity 7

Replace `pygame.K_BACKSPACE` with `pygame.K_ESCAPE` in the condition `if event.type == pygame.KEYDOWN and event.key == pygame.K_ESCAPE:`. Keep the indented lines that close the game.
