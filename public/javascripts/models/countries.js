import COUNTRIES_GEOJSON from '../data/countries.slim.geojson' with { type: 'json' }

// Copyright (c) 2026 Nathaniel Wroblewski
//
// I am making my contributions/submissions to this project solely in my
// personal capacity and am not conveying any rights to any intellectual
// property of any third parties.

class Countries {
  



  
  within (continent) {
    return COUNTRIES.reduce((list, country) => {
      if (country.continent === continent) {
        list.push(country.name)
      }
      return list
    }, [])
  }
  
  get asia () {
    return this.within('asia')
  }

  get africa () {
    return this.within('africa')
  }

  get europe () {
    return this.within('europe')
  }

  get australinea () {
    return this.within('australinea')
  }

  get northAmerica () {
    return this.within('north_america')
  }

  get southAmerica () {
    return this.within('south_america')
  }

  get world () {
    return COUNTRIES.map(country => country.name)
  }

}

export default Countries
