# Mug or table?

**[Open the interactive demo](https://burakberber.github.io/mug-or-table/)** or download this repository and open `index.html` locally. Everything runs in your browser, including training. No camera, package installation, or API key is required.

1. Start with the mug on wood. The model predicts **Mug**.
2. Change only the surface to **Blue cloth**. The model now predicts **Book**.
3. Click **Teach this example**. The same scene now predicts **Mug**. Switch to a book on wood to see which combination is still missing.
4. Click **Reset training** to repeat the experiment.

## How it works

The browser draws each scene on a canvas. A one-nearest-neighbor classifier samples RGB pixels on an eight-pixel grid and picks the training image with the smallest sum of squared color differences. Most pixels belong to the surface. When every training mug sits on wood and every training book sits on cloth, surface color becomes a shortcut.

Teaching adds the current labeled image to memory. Getting that image right afterward demonstrates memorization. To explore generalization in a fork, vary the position or lighting and evaluate on scenes you held out from training.
