import { ST_NAME, ST_PINPOINT } from "../constants/config.js"

const render = ({ element, solutionType, prompt }) => {
  element.innerHTML = `
    <div class="column">
      <div class="row prompt">
        <div class="instructions">
          <p class="serif small light italicize">Click to pin</p>
          <p class="serif small light italicize">Space/enter to submit</p>
        </div>
        <div class="current-prompt">
          <p class="serif small light">${solutionType === ST_PINPOINT ? 'Pinpoint' : 'Name'}</p>
          <h2 class="sans-serif">${prompt.toUpperCase()}</h2>
        </div>
        <form>
          <input type="submit" value="Next" class="serif submit" />
        </form>
      </div>
    </div>
  `
}

export default render
