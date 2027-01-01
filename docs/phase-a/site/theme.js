const root = document.documentElement
const button = document.querySelector('#tone')
const device = matchMedia('(prefers-color-scheme: dark)')

function updateLabel() {
  const dark = root.dataset.theme ? root.dataset.theme === 'dark' : device.matches
  button.textContent = dark ? 'Use light theme' : 'Use dark theme'
}

button.addEventListener('click', () => {
  const dark = root.dataset.theme ? root.dataset.theme === 'dark' : device.matches
  root.dataset.theme = dark ? 'light' : 'dark'
  updateLabel()
})
device.addEventListener('change', updateLabel)
updateLabel()
button.hidden = false
