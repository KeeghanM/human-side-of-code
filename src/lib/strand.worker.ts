import { render } from './strand.js'

self.onmessage = ({ data: { size, amount } }) => {
  const pixels = render(size, amount, true)
  self.postMessage(pixels, { transfer: [pixels.buffer] })
}
