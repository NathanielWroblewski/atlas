import { MAP_FILTER_TO_AIRPORTS_PROMPT } from './airports.js'
import { FILTER_NONE } from './config.js'

// Copyright (c) 2026 Nathaniel Wroblewski
//
// I am making my contributions/submissions to this project solely in my
// personal capacity and am not conveying any rights to any intellectual
// property of any third parties.

const AIRPORT_ALIASES = MAP_FILTER_TO_AIRPORTS_PROMPT[FILTER_NONE].reduce((memo, airport) => {
  const [iata, gps, name] = airport.split(',').map(word => word.toLowerCase())

  memo[iata] = [
    gps,
    name,
    `${name} international airport`,
    `${name} airport`,
    `${name} intl airport`,
  ]
  
  return memo
}, {})

export const SOLUTION_ALIASES = {
  ...AIRPORT_ALIASES,
  'ashmore and cartier islands': [
    'ashmore',
    'cartier',
    'ashmore & cartier',
    'ashmore and cartier',
    'ashmore & cartier islands'
  ],
  'australia': ['aus'],
  'autonomous region of bougainville': [
    'bougainville',
    'bougainville island',
  ],
  'british indian ocean territory': [
    'biot',
    'chagos',
    'chagos archipelago',
    'diego garcia',
    'chagos islands',
  ],
  'british virgin islands': [
    'bvi',
    'virgin islands',
    'tortola',
    'virgin gorda',
    'anegada',
    'jost van dyke',
    'santa ursula',
    'santa ursula y las once mil virgenes',
  ],
  'brunei': [
    'brunei darussalam',
  ],
  'brussels capital region': [
    'brussels',
    'belgium',
  ],
  'burkina faso': [
    'upper volta',
  ],
  'cape verde': [
    'cabo verde',
  ],
  'caribbean netherlands': [
    'bonaire',
    'sint eustatius',
    'saba',
    'bes',
    'bes islands',
  ],
  'cayman islands': [
    'grand cayman',
    'cayman brac',
    'little cayman',
  ],
  'central african republic': [
    'car',
  ],
  'christmas island': [
    'territory of christmas island',
    'xmas island',
  ],
  'cocos': [
    'cocos islands',
    'keeling islands',
    'territory of cocos islands',
    'territory of keeling islands',
    'cocos-keeling islands',
    'cocos--keeling islands',
    'keeling--cocos islands',
    'keeling-cocos islands',
  ],
  'comoros': [
    'union of the comoros',
    'comoro islands',
  ],
  'cook islands': [
    'rarotonga',
  ],
  'czech republic': [
    'czechia',
    'bohemia',
  ],
  'democratic republic of the congo': [
    'congo',
    'dr congo',
    'drc',
    'congo-kinshasa',
    'zaire',
  ],
  'dominica': [
    'dominica island',
    'commonwealth of dominica',
  ],
  'east timor': [
    'timor-leste',
    'timor leste',
    'democratic republic of timor-leste',
  ],
  'eswatini': [
    'kangwane',
    'swaziland',
    'kingdom of eswatini', 
  ],
  'falkland islands': [
    'falklands',
    'malvinas',
    'islas malvinas',
  ],
  'faroe islands': [
    'faroes',
  ],
  'federated states of micronesia': [
    'micronesia',
    'fsm',
    'caroline islands',
    'yap',
    'chuuk',
    'pohnpei',
    'kosrae',
  ],
  'bosnia and herzegovina': [
    'bosnia',
    'bosnia-herzegovina',
    'bosnia & herzegovina',
  ],
  'flemish brabant': [
    'flanders',
    'belgium',
  ],
  'french guiana': [
    'guyane',
  ],
  'french southern and antarctic lands': [
    'taaf',
    'adelie land',
    'adelie',
    'crozet islands',
    'crozet',
    'kerguelen islands',
    'kerguelen',
    'saint paul',
    'st paul',
    'amsterdam islands',
    'scattered islands',
    'french southern & antarctic lands',
    'french southern and antarctic islands',
    'french southern & antarctic islands',
    'antarctic islands',
    'french southern islands',
    'french southern and antarctic',
    'french southern & antarctic',
    'southern and antarctic',
    'southern & antarctic',
  ],
  'gaza strip': [
    'gaza',
    'palestine',
  ],
  'guernsey': [
    'channel islands',
    'guernsey island',
  ],
  'guinea': [
    'guinea-conakry',
  ],
  'heard island and mcdonald islands': [
    'heard island',
    'heard',
    'mcdonald',
    'mcdonald islands',
    'territory of heard island',
    'territory of heard island and mcdonald islands',
  ],
  'isle of man': [
    'man',
    'mann',
  ],
  'ivory coast': [
    'cote divoire',
    'cote d ivoire',
    "cote d'ivoire",
  ],
  'jersey': [
    'jersey island',
    'channel islands',
    'bailiwick of jersey',
  ],
  'macau': [
    'macao',
  ],
  'maldives': [
    'maldive islands',
  ],
  'myanmar': [
    'burma',
  ],
  'nauru': [
    'nauru island',
    'naoero',
    'naoero island',
  ],
  'norfolk island': [
    'norfolk',
  ],
  'northern mariana islands': [
    'cnmi',
    'commonwealth of the northern mariana islands',
    'northern mariana',
  ],
  'north korea': [
    'dprk',
    'democratic peoples republic of korea',
  ],
  "people's republic of china": [
    'china',
    'prc',
  ],
  'republic of the congo': [
    'congo republic',
    'congo',
    'congo-brazzaville',
  ],
  'réunion': [
    'reunion',
    'reunion island',
  ],
  'saint barthélemy': [
    'saint barthelemy',
    'st barthelemy',
    'st barts',
    'st barths',
    'saint barts',
    'st barth',
    'saint barth',
  ],
  'saint helena': [
    'st helena',
    'st helena island',
  ],
  'saint kitts and nevis': [
    'skn',
    'saint kitts',
    'nevis',
    'st kitts',
    'st kitts island',
    'saint kitts island',
    'nevis island',
  ],
  'saint lucia': [
    'st lucia',
    'saint lucia island',
    'st lucia island',
  ],
  'saint martin': [
    'st martin',
    'saint martin island',
    'st martin island',
  ],
  'saint pierre and miquelon': [
    'st pierre',
    'st pierre island',
    'saint pierre island',
    'miquelon',
    'saint pierre & miquelon',
    'st pierre & miquelon',
  ],
  'saint vincent and the grenadines': [
    'grenadines',
    'the grenadines',
    'saint vincent',
    'st vincent',
    'saint vincent island',
    'st vincent island',
    'saint vincent & the grenadines',
    'st vincent & the grenadines',
  ],
  'são tomé and príncipe': [
    'sao tome',
    'sao tome and principe',
    'principe',
    'sao tome & principe',
  ],
  'sint maarten': [
    'st maarten',
    'saint maarten',
  ],
  'south georgia and the south sandwich islands': [
    'sandwich islands',
    'south georgia',
    'south georgia island',
    'south georgia & the south sandwich islands',
  ],
  'svalbard': [
    'spitsbergen',
    'spitzbergen',
  ],
  'the bahamas': [
    'bahamas',
  ],
  'the gambia': [
    'gambia',
  ],
  'tokelau': [
    'union islands',
    'tokelau islands',
  ],
  'trinidad and tobago': [
    'trinidad & tobago',
    'trinidad',
    'tobago',
  ],
  'turkish republic of northern cyprus': [
    'northern cyprus',
    'trnc',
  ],
  'turks and caicos islands': [
    'turks and caicos',
    'turks & caicos',
    'caicos',
    'caicos islands',
    'turks islands',
    'turks'
  ],
  'united arab emirates': [
    'uae',
    'emirates',
  ],
  'united states of america': [
    'us',
    'usa',
    'united states',
    'america',
  ],
  'united states virgin islands': [
    'virgin islands',
    'us virgin islands',
    'virgin islands of the united states',
    'virgin islands of the us',
  ],
  'vatican city': [
    'vatican',
  ],
  'wallis and futuna': [
    'wallis island',
    'futuna island',
    'wallis & futuna',
    'wallis and futuna islands',
    'wallis & futuna islands',
  ],
  'walloon brabant': [
    'wallonia',
    'belgium',
  ],
  'west bank': [
    'palestine',
  ],  




  'st. petersburg': [
    'saint petersburg',
    'st petersburg',
  ],
  "st. john's": [
    'saint johns',
    'st johns',
  ],
  'st. paul': [
    'saint paul',
    'st paul',
  ],



  'dadra and nagar haveli and daman and diu': [
    'dadra',
    'nagar haveli',
    'daman',
    'diu',
    'dadra nagar haveli daman and diu',
    'dadra nagar haveli daman diu',
    'dadra nagar haveli daman & diu',
  ],
  'republic of adygea': [
    'adygea',
  ],
  'saint petersburg': [
    'st petersburg',
  ],
  'republic of buryatia': [
    'buryatia',
  ],
  'republic of dagestan': [
    'dagestan',
  ],
  'republic of kalmykia': [
    'kalmykia',
  ],
  'republic of mordovia': [
    'mordovia',
  ],
  'republic of khakassia': [
    'khakassia',
  ],
  'republic of tartarstan': [
    'tartarstan',
  ],
  'republic of ingushetia': [
    'ingushetia',
  ],
  'nenets autonomous okrug': [
    'nenets',
  ],
  'chukotka autonomous okrug': [
    'chukotka',
  ],
  'newfoundland and labrador': [
    'newfoundland',
    'labrador',
    'newfoundland & labrador',
  ],
  'karachay-cherkess republic': [
    'karachay',
    'karachay-cherkess',
    'cherkess',
  ],
  'andaman and nicobar islands': [
    'andaman',
    'andaman island',
    'nicobar',
    'nicobar island',
    'nicobar and andaman islands',
    'andaman & nicobar islands',
    'andaman & nicobar',
    'andaman and nicobar',
    'nicobar and andaman',
    'nicobar & andaman',
  ],
  'autonomous republic of crimea': [
    'crimea',
  ],
  'khanty-mansi autonomous okrug': [
    'khanty',
    'mansi',
    'khanty-mansi',
  ],
  'yamalo-nenets autonomous okrug': [
    'yamalo',
    'nenets',
    'yamalo-nenets',
  ],
  'republic of north ossetia-alania': [
    'north ossetia-alania',
    'north ossetia',
    'ossetia-alania',
    'alania',
  ],
}
