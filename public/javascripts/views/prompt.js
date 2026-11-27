const render = ({ element, prompt }) => {
  element.innerHTML = `
    <div class="column">
      <h2 class="sans-serif center">${prompt.toUpperCase()}</h2>
    </div>
  `
}

export default render
