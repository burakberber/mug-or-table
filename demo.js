const byId = id => document.getElementById(id)
const scene = byId('scene')
const object = byId('object')
const surface = byId('surface')
const examples = []

function draw(canvas, item, table) {
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  const wood = table === 'Wood'
  ctx.fillStyle = wood ? '#bc8350' : '#5485a4'
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.strokeStyle = wood ? '#b27847' : '#5e90ad'
  ctx.lineWidth = 2
  for (let y = 6; y < canvas.height; y += 12) {
    ctx.beginPath()
    ctx.moveTo(0, y)
    ctx.lineTo(canvas.width, y + (wood ? 7 : 0))
    ctx.stroke()
  }
  ctx.fillStyle = '#f5e8c9'
  if (item === 'Mug') {
    ctx.strokeStyle = '#f5e8c9'
    ctx.lineWidth = 10
    ctx.beginPath()
    ctx.ellipse(275, 119, 18, 16, 0, 0, 2 * Math.PI)
    ctx.stroke()
    ctx.beginPath()
    ctx.roundRect(200, 86, 72, 75, [4, 4, 18, 18])
    ctx.fill()
    ctx.fillStyle = '#523e30'
    ctx.beginPath()
    ctx.ellipse(236, 89, 32, 5, 0, 0, 2 * Math.PI)
    ctx.fill()
  } else {
    ctx.save()
    ctx.translate(240, 120)
    ctx.rotate(-0.13)
    ctx.fillRect(-54, -31, 108, 67)
    ctx.fillStyle = '#283e38'
    ctx.fillRect(-55, -37, 110, 65)
    ctx.fillStyle = '#efce91'
    ctx.fillRect(-39, -19, 45, 4)
    ctx.restore()
  }
  return ctx.getImageData(0, 0, canvas.width, canvas.height).data
}

function distance(a, b) {
  let sum = 0
  // Sample one RGB pixel every eight columns and rows.
  for (let y = 0; y < scene.height; y += 8) {
    for (let x = 0; x < scene.width; x += 8) {
      const offset = 4 * (y * scene.width + x)
      for (let c = 0; c < 3; c++) sum += (a[offset+c] - b[offset+c]) ** 2
    }
  }
  return sum
}

function teach(item, table) {
  if (examples.some(e => e.item === item && e.table === table)) return
  examples.push({ item, table, pixels: draw(scene, item, table) })
}

function render() {
  const pixels = draw(scene, object.value, surface.value)
  const [closest] = examples.map(e => ({ ...e, score: distance(e.pixels, pixels) }))
    .sort((a, b) => a.score - b.score)
  scene.setAttribute('aria-label', object.value + ' on ' + surface.value.toLowerCase())
  byId('prediction').textContent = 'Prediction: ' + closest.item
  byId('match').textContent = 'Closest training image: ' + closest.item.toLowerCase() + ' on ' + closest.table.toLowerCase() + '.'
  byId('count').textContent = 'Training images: ' + examples.length + ' of 4 possible scenes.'
  byId('teach').disabled = examples.some(e => e.item === object.value && e.table === surface.value)
}

function reset() {
  examples.length = 0
  teach('Mug', 'Wood')
  teach('Book', 'Blue cloth')
  object.value = 'Mug'
  surface.value = 'Wood'
  render()
}
object.onchange = surface.onchange = render
byId('teach').onclick = () => { teach(object.value, surface.value); render() }
byId('reset').onclick = reset
reset()
