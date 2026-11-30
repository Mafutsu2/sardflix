//tailwindcss-windows-x64.exe -i css/eloGraph.css -o css/eloGraphTW.css --minify

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const colors = {
  rookie: '#FFFFFF',
  iron: '#7A7977',
  bronze: '#916C4F',
  silver: '#B4BABA',
  gold: '#D8B65F',
  platinum: '#70C1C5',
  diamond: '#BC6FA8',
  master: '#51E1A6',
  'high master': '#25AEDD',
  'grand master': '#FBE31F',
  'ultimate master': '#FF3480',
  legend: '#F15713',
  opacityBackground: '26',
  opacityText: '88',
  opacityGrid: '40',
  defaultColorText: '#c8c8c8',
  defaultColorTextFaded: '#c8c8c888',
};
const textColors = {
  rookie: 'text-[#FFFFFF]',
  iron: 'text-[#7A7977]',
  bronze: 'text-[#916C4F]',
  silver: 'text-[#B4BABA]',
  gold: 'text-[#D8B65F]',
  platinum: 'text-[#70C1C5]',
  diamond: 'text-[#BC6FA8]',
  master: 'text-[#51E1A6]',
  'high master': 'text-[#25AEDD]',
  'grand master': 'text-[#FBE31F]',
  'ultimate master': 'text-[#FF3480]',
  legend: 'text-[#F15713]',
  'undefined': '',
};
const curvesColors = [
  {name: 'green', colorLight: '#68e35b', colorDark: '#4b8545', colorHover: '#b0f5a9'},
  {name: 'red', colorLight: '#e85f5f', colorDark: '#964a4a', colorHover: '#f79e9e'},
  {name: 'blue', colorLight: '#579feb', colorDark: '#506d8c', colorHover: '#a6cdf7'},
  {name: 'lightorange', colorLight: '#f0a85b', colorDark: '#917454', colorHover: '#f5d8ba'},
  {name: 'purple', colorLight: '#7757eb', colorDark: '#4d3d8f', colorHover: '#b4a2f5'},
  {name: 'teal', colorLight: '#57ebd2', colorDark: '#4d877d', colorHover: '#b0f5e9'},
  {name: 'pink', colorLight: '#eb57df', colorDark: '#804b7b', colorHover: '#f5a9ef'},
  {name: 'orange', colorLight: '#ff9900', colorDark: '#bd842f', colorHover: '#ffd494'},
  {name: 'lime', colorLight: '#c2d94e', colorDark: '#97ad24', colorHover: '#f2ffb0'},
  {name: 'skyblue', colorLight: '#6dd3f2', colorDark: '#337b91', colorHover: '#cff4ff'},
  {name: 'orange', colorLight: '#f0a85b', colorDark: '#917454', colorHover: '#f5d8ba'},
  {name: 'purple', colorLight: '#7757eb', colorDark: '#4d3d8f', colorHover: '#b4a2f5'},
  {name: 'teal', colorLight: '#57ebd2', colorDark: '#4d877d', colorHover: '#b0f5e9'},
  {name: 'pink', colorLight: '#eb57df', colorDark: '#804b7b', colorHover: '#f5a9ef'},
];
let tiersColor = [];
for(let key in textColors) {
  if(key !== 'undefined') {
    let name = key.split(' ').map(n => n[0].toUpperCase() + n.substring(1));
    tiersColor.push({
      name: name.join(' '),
      color: colors[key] + colors.opacityBackground,
      colorText: colors[key],
      colorTextFaded: colors[key] + colors.opacityText,
      colorGrid: colors[key] + colors.opacityGrid
    });
  }
}
const tiers = [
  {tier: 'Rookie', symbol: 'R', min: 0, step: 200},
  {tier: 'Iron', symbol: 'I', min: 1000, step: 400},
  {tier: 'Bronze', symbol: 'B', min: 3000, step: 400},
  {tier: 'Silver', symbol: 'S', min: 5000, step: 800},
  {tier: 'Gold', symbol: 'G', min: 9000, step: 800},
  {tier: 'Platinum', symbol: 'P', min: 13000, step: 1200},
  {tier: 'Diamond', symbol: 'D', min: 19000, step: 1200},
  {tier: 'Master', symbol: 'M', min: 25000, step: 0},
];
const masterTiers = [
  {tier: 'Master', symbol: 'M', min: 1500, step: 0},
  {tier: 'High Master', symbol: 'M', min: 1600, step: 0},
  {tier: 'Grand Master', symbol: 'M', min: 1700, step: 0},
  {tier: 'Ultimate Master', symbol: 'M', min: 1800, step: 0},
  {tier: 'Legend', symbol: 'M', min: 2200, step: 0},
];
const rankMap = {
  1: 1,  2: 1,  3: 1,  4: 1,  5: 1,
  6: 6,  7: 6,  8: 6,  9: 6,  10: 6,
  11: 11, 12: 11, 13: 11, 14: 11, 15: 11,
  16: 16, 17: 16, 18: 16, 19: 16, 20: 16,
  21: 21, 22: 21, 23: 21, 24: 21, 25: 21,
  26: 26, 27: 26, 28: 26, 29: 26, 30: 26,
  31: 31, 32: 31, 33: 31, 34: 31, 35: 31,
  36: 36, 37: 37, 40: 40, 41: 41, 42: 42
};

const isApexTier = (name) => ["Master", "High Master", "Grand Master", "Ultimate Master", "Legend"].includes(name);
const divisions = ["I", "II", "III", "IV", "V"];
let matches = [];
let sessions = [];
let searchPlayerSession = {};
let snipers = [];
let allData = [];
let champInfo = [];
let openedStats = '';
let summonersInfo = {};
let ladderLeaguePoint = [];
let ladderMaster = [];
let uniqueCounter = 0;
let numberOfUpdates = 0;
let graphs = [];
let currentGraph;

const getUniqueCounter = () => {
  return "" + uniqueCounter++;
};

window.onload = () => {
  selectSort(null, 'sf6_seasons');
  
  closeAllAutocomplete();
  document.addEventListener("click", (e) => {
    closeAllAutocomplete();
  });
  document.getElementById('selectedSort').addEventListener('click', (e) => {
    e.stopPropagation();
    onSort();
  });
  
  fetchMatchesAndLps();
  
  let champInfoDiv = document.getElementById('champInfo');
  champInfoDiv.addEventListener('wheel', (event) => {
    event.preventDefault();
    champInfoDiv.scrollBy({
      left: event.deltaY < 0 ? -30 : 30,
    });
  }, {passive: false});
  
  document.getElementById('minXButton').addEventListener("click", (event) => {
    setBounds(currentGraph);
  });
  document.getElementById('minX').addEventListener('keypress', (e) => {
    if(e.keyCode === 13)
      setBounds(currentGraph);
  });
  document.getElementById('maxX').addEventListener('keypress', (e) => {
    if(e.keyCode === 13)
      setBounds(currentGraph);
  });
  
  document.getElementById('searchVsFighterButton').addEventListener("click", (event) => {
    showVsFighter();
  });
  document.getElementById('searchVsFighter').addEventListener('keypress', (e) => {
    if(e.keyCode === 13)
      showVsFighter();
  });
  
  document.getElementById('window').addEventListener('click', (e) => e.stopPropagation());
  document.getElementById('modal').addEventListener('click', () => {
    document.getElementById('modal').classList.add('hidden');
    document.getElementById('modal').classList.remove('flex');
  });
  
  document.getElementById('lpTab').addEventListener("click", (event) => onClickTab(event.target.id, 'lpGraph', 'lp'));
  document.getElementById('mrTab').addEventListener("click", (event) => onClickTab(event.target.id, 'mrGraph', 'mr'));
};

const onClickTab = (tabId, graphId, type) => {
  const tabs = document.getElementById('tabs').children;
  for(i = 0; i < tabs.length; i++) {
    if(tabs[i].id === tabId)
      tabs[i].classList.add('bg-[#3c3c3c]');
    else
      tabs[i].classList.remove('bg-[#3c3c3c]');
  }
  
  const graphsDiv = document.getElementById('graphs').children;
  for(i = 0; i < graphsDiv.length; i++) {
    if(graphsDiv[i].id === graphId) {
      graphsDiv[i].style.display = 'block';
    } else {
      graphsDiv[i].style.display = 'none';
    }
  }
  
  currentGraph = graphs.find(g => g.type === type);
  if(sessions[0]?.notHiddenSummoners)
    refreshSessions(null);
};

const formatName = (fighter, character) => {
  return fighter + ' (' + character + ')';
};

const getNumber = (value, defaultValue) => {
  const num = parseInt(value);
  return isNaN(num) || num === 0 ? defaultValue : num;
}

const showVsFighter = () => {
  const fighterName = document.getElementById('searchVsFighter').value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
  const isEmptySearch = fighterName === '';
  
  searchPlayerSession.details.fighter.wins = 0;
  searchPlayerSession.details.fighter.losses = 0;
  searchPlayerSession.details.fighter.lpGained = 0;
  searchPlayerSession.details.fighter.mrGained = 0;
  allData.forEach(d => {
    if(summonersInfo[formatName(d.fighter, d.character)]?.hidden === false && (isEmptySearch || d.vsFighter?.toLowerCase().includes(fighterName))) {
      if(d.outcome === 1)
        searchPlayerSession.details.fighter.wins += 1;
      else if(d.outcome === 0)
        searchPlayerSession.details.fighter.losses += 1;
      searchPlayerSession.details.fighter.lpGained += d.lpDiff;
      searchPlayerSession.details.fighter.mrGained += d.mrLpDiff;
      d.element.classList.remove('!hidden');
      d.element.classList.add('!flex');
    } else {
      d.element.classList.remove('!flex');
      d.element.classList.add('!hidden');
    }
  });
  
  if(isEmptySearch) {
    searchPlayerSession.element.children[0].classList.remove('!block');
    searchPlayerSession.element.children[0].classList.add('!hidden');
    searchPlayerSession.isHidden = true;
    refreshSessions(null);
  } else {
    searchPlayerSession.isHidden = false;
    setSessionDiv(searchPlayerSession);
    sessions.forEach(s => {
      s.element.children[0].classList.remove('!block');
      s.element.children[0].classList.add('!hidden');
      s.isHidden = true;
      searchPlayerSession.element.children[0].classList.remove('!hidden');
      searchPlayerSession.element.children[0].classList.add('!block');
    });
  }
};

const setBounds = (graph) => {
  const visibleData = filterHidden(summonersInfo);
  const visibleMaxX = Math.max(...visibleData.map(item => item[1][graph.type].nbGame));
  
  let newMinX2 = getNumber(document.getElementById('minX').value, 0);
  let newMaxX = getNumber(document.getElementById('maxX').value, visibleMaxX);
  let newMinX = newMinX2 > 0 && newMinX2 < newMaxX ? newMinX2 : 0;
  newMaxX = newMaxX < visibleMaxX && newMaxX > newMinX2 ? newMaxX : visibleMaxX;
  graph.chart.options.scales.x.min = newMinX;
  graph.chart.options.scales.x.max = newMaxX;
  
  let newMinY = 99999;
  let newMaxY = 0;
  graph.userDatasets.forEach(u => {
    if(!u.hidden && u.data.length > newMinX) {
      for(let i = newMinX; i < u.data.length && i < newMaxX; i++) {
        newMinY = u.data[i].y < newMinY ? u.data[i].y : newMinY;
        newMaxY = u.data[i].y > newMaxY ? u.data[i].y : newMaxY;
      }
    }
  });
  newMinY = Math.floor((newMinY - graph.yMarginBottom) / 100) * 100;
  newMaxY = Math.ceil((newMaxY + graph.yMarginTop) / 100) * 100;
  graph.chart.options.scales.y.min = newMinY;
  graph.chart.options.scales.y.max = newMaxY;
  graph.minY = newMinY;
  graph.maxY = newMaxY;
  
  graph.xTicksStep = getTicksStep(newMaxX);
  graph.chart.options.scales.x.ticks.stepSize = graph.xTicksStep;
  
  graph.chart.update();
};

const getTicksStep = (max) => {
  //step sizes will be [200 , 100 , 50  , 10 , 5  , 1]
  let stepSizesRatio = [6000, 3000, 1500, 300, 150, 30];
  return max < stepSizesRatio[stepSizesRatio.length - 1] ? 1 : Math.floor(stepSizesRatio.find(s => max >= s)/30);
};

const setApexTiers = (threshold) => {
  tiers.forEach((t, index) => {
    const tierColor = tiersColor.find(c => c.name === t.tier);
    if(t.tier != 'Master') {
      for(let i = 0; i < 5; i++) {
        let min = t.min + (i * t.step);
        ladderLeaguePoint.push({id: (index * 5) + (i + 1), tier: t.tier, symbol: t.symbol, division: (i + 1) + '', min, max: min + t.step, color: tierColor.color, colorText: tierColor.colorText, colorGrid: tierColor.colorGrid});
      }
    } else {
      ladderLeaguePoint.push({id: (index * 5) + 1, tier: t.tier, symbol: t.symbol, division: '', min: t.min, max: 26000, color: tierColor.color, colorText: tierColor.colorText, colorGrid: tierColor.colorGrid});
    }
  });
  
  let legendRank = ladderMaster.find(l => l.tier === 'Legend');
  legendRank.min = threshold?.mr;
  legendRank.timestamp = threshold?.timestamp;
  ladderMaster.forEach((l, index) => {
    const tierColor = tiersColor.find(c => c.name === l.tier);
    l.max = ladderMaster[index + 1]?.min;
    l.color = tierColor.color;
    l.colorText = tierColor.colorText;
    l.colorGrid = tierColor.colorGrid;
  });
  legendRank.max = 2600;
};

const init = () => {
  matches = [];
  sessions = [];
  allData = [];
  champInfo = [{
    id: -1,
    name: 'All Fighters',
    games: 0,
    wins: 0,
    losses: 0,
    totalLp: 0,
    totalMrLp: 0,
    tiers: [],
    vsCharacters: [],
  }];
  openedStats = '';
  summonersInfo = {};
  ladderLeaguePoint = [];
  ladderMaster = [
    {id: 36, tier: 'Master', symbol: 'M', min: 1500},
    {id: 40, tier: 'High Master', symbol: 'HM', min: 1600},
    {id: 41, tier: 'Grand Master', symbol: 'GM', min: 1700},
    {id: 42, tier: 'Ultimate Master', symbol: 'UM', min: 1800},
    {id: 37, tier: 'Legend', symbol: 'L', min: 0, max: 2600},
  ];
  graphs.forEach(g => g.chart?.destroy());
  graphs = [];
  
  document.getElementById('champInfo').innerText = '';
  document.getElementById('gameCards').innerText = '';
};

const fetchMatchesAndLps = () => {
  init();
  getMatches(currentSort.type);
};

const closeAllAutocomplete = () => {
  document.getElementById('sortOptions').classList.add("!hidden");
};

const getMatches = async(season) => {
  const response = await fetch('https://ejtxplatna.execute-api.us-east-2.amazonaws.com/prod/sf6_matches?season=' + season);
  if(response.status !== 200) {
    document.getElementById('container').innerHTML = 'Error';
  } else {
    const allMatches = await response.json();
    matches = Array.isArray(allMatches) ? allMatches : allMatches.matches;
    lps = allMatches?.lp;
    setApexTiers(allMatches?.thresholds?.legend);
    start();
  }
};

const start = async() => {
  allData = formatData1();
  formatDatasets();
  if(currentSort.type === 's10')
    onClickTab('lpTab', 'lpGraph', 'lp');
  else
    onClickTab('mrTab', 'mrGraph', 'mr')
  initChart(graphs.find(g => g.type === 'lp'), 'lpGraph');
  let mrGraph = graphs.find(g => g.type === 'mr');
  if(mrGraph.maxLength > 0)
    initChart(mrGraph, 'mrGraph');
  allData.sort((a, b) => b.timestamp - a.timestamp);
  await initCards(allData);
};

const createRanksDiv = (start, end, isMaster, parentDiv) => {
  let points = 'LP';
  let ladderArray = ladderLeaguePoint;
  let tiersArray = tiers;
  if(isMaster) {
    points = 'MR';
    ladderArray = ladderMaster;
    tiersArray = masterTiers;
  }
  
  for(let i = start; i < end; i++) {
    const tierColor = tiersColor.find(t => t.name === tiersArray[i].tier);
    
    const tierDiv = document.createElement('div');
    tierDiv.className = 'flex justify-center items-center';
    let divisionsDiv = '';
    ladderArray.forEach(l => {
      if(l.tier === tiersArray[i].tier) {
        if(l.tier !== 'Legend') {
          divisionsDiv += `
            <div class="flex justify-center items-center">
              <img src="assets/ranks/rank${l.id}_s.png" alt="${l.tier} ${l.division}" class="w-[100px]" />
              <div class="w-[100px] mt-[12px] text-center" style="color: ${tierColor.colorText}">${l.min + ' ' + points}</div>
            </div>
          `;
        } else {
          const seconds = Math.floor(((new Date())-l.timestamp)/1000);
          divisionsDiv += `
            <div class="flex flex-col justify-center items-center">
              <div class="flex justify-center items-center">
                <img src="assets/ranks/rank${l.id}_s.png" alt="${l.tier}" class="w-[100px]" />
                <div class="flex flex-col justify-center items-center">
                  <div class="w-[100px] mt-[12px] text-center" style="color: ${tierColor.colorText}">${l.min + ' ' + points}</div>
                  <div class="w-[100px] text-[12px] text-center" style="color: ${tierColor.colorText}">(Top 500)</div>
                </div>
              </div>
              <div class="mt-[6px] mb-[4px] text-[12px] text-center">${seconds}s ago</div>
            </div>
          `;
        }
      }
    });
    tierDiv.innerHTML = `
      <div class="flex flex-col justify-center items-center m-[10px] p-[10px] rounded-[6px]" style="background-color: ${tierColor.color}">
        ${divisionsDiv}
      </div>
    `;
    parentDiv.appendChild(tierDiv);
  }
};

const createRanksInfo = () => {
  const infoContainer = document.getElementById('window');
  infoContainer.innerText = '';
  const lpDiv = document.createElement('div');
  lpDiv.className = 'flex flex-col';
  infoContainer.appendChild(lpDiv);
  
  const lpTitleDiv = document.createElement('div');
  lpTitleDiv.className = 'flex justify-center m-[20px] text-[18px]';
  lpTitleDiv.innerText = 'League Point';
  lpDiv.appendChild(lpTitleDiv);
  
  const lpRankDiv = document.createElement('div');
  lpRankDiv.className = 'flex flex-col';
  lpDiv.appendChild(lpRankDiv);
  
  const lpRankDiv1 = document.createElement('div');
  lpRankDiv1.className = 'flex flex-wrap items-start';
  lpRankDiv.appendChild(lpRankDiv1);
  createRanksDiv(0, 4, false, lpRankDiv1);
  const lpRankDiv2 = document.createElement('div');
  lpRankDiv2.className = 'flex flex-wrap items-start';
  lpRankDiv.appendChild(lpRankDiv2);
  createRanksDiv(4, tiers.length, false, lpRankDiv2);
  
  const mrDiv = document.createElement('div');
  mrDiv.className = 'flex flex-col';
  infoContainer.appendChild(mrDiv);
  
  const mrTitleDiv = document.createElement('div');
  mrTitleDiv.className = 'flex justify-center m-[20px] text-[18px]';
  mrTitleDiv.innerText = 'Master Rating';
  mrDiv.appendChild(mrTitleDiv);
  
  const mrRankDiv = document.createElement('div');
  mrRankDiv.className = 'flex flex-col';
  mrDiv.appendChild(mrRankDiv);
  createRanksDiv(0, ladderMaster.length, true, mrRankDiv);
  
  const modal = document.getElementById('modal');
  document.getElementById('modal').classList.add('flex');
  document.getElementById('modal').classList.remove('hidden');
};

const initCards = async(allData) => {
  let infoDiv = document.createElement('div');
  infoDiv.className = 'flex items-center justify-center mr-[8px] w-[25px] h-[25px] text-[17px] rounded-[15px] bg-[#3c3c3c] cursor-pointer';
  infoDiv.innerHTML = '&#x24D8;';
  infoDiv.addEventListener('click', (e) => createRanksInfo());
  document.getElementById('champInfo').appendChild(infoDiv);
  
  snipers.sort((a, b) => b.games - a.games || a.wins - b.wins);
  let sniperInfoDiv = document.createElement('div');
  sniperInfoDiv.className = 'flex items-center mr-[8px] text-[14px] rounded-[6px] bg-[#3c3c3c] cursor-pointer';
  sniperInfoDiv.innerHTML = `
    <div class="flex justify-center items-center w-[25px] h-[25px] rounded-[6px] overflow-hidden">
      <img class="w-[30px] h-[30px] max-w-none" src="assets/sniper.webp" alt="snipers" />
    </div>
    <div class="flex justify-center items-center p-[4px] h-[25px] rounded-[6px] overflow-hidden">${snipers.length}</div>
  `;
  sniperInfoDiv.addEventListener('click', (e) => {
    document.getElementById('champDetails').innerHTML = '';
    if(openedStats !== 'Snipers') {
      openedStats = 'Snipers';
      
      let sniperStats = `<div class="w-full text-center mb-[6px]">Snipers</div>`;
      sniperStats += `<div class="w-full text-center"><table class="w-full"><tbody>`;
      snipers.forEach(s => {
        sniperStats += `
          <tr class="text-[14px]">
            <td class="text-center">${s.games}</td>
            <td class="whitespace-nowrap">${Number(Math.round((s.wins / s.games * 100) + "e+1")  + "e-1")}% (${s.wins}<span class="text-[12px] opacity-60">W</span> - ${s.losses}<span class="text-[12px] opacity-60">L</span>)</td>
            <td class="text-[12px] opacity-60">VS</td>
            <td class="pl-[6px] text-left max-w-[120px] overflow-hidden whitespace-nowrap text-ellipsis">${s.name}</td>
          </tr>
        `;
      });
      sniperStats += `</tbody></table></div>`;
      document.getElementById('snipersDetails').innerHTML = sniperStats;
    } else {
      openedStats = '';
      document.getElementById('snipersDetails').innerHTML = '';
    }
  });
  document.getElementById('champInfo').appendChild(sniperInfoDiv);
  
  
  champInfo.sort((a, b) => b.games - a.games);
  champInfo.forEach((c, i) => {
    c.vsCharacters.sort((a, b) => b.games - a.games);
    c.tiers.sort((a, b) => {
      if(a.id === 37 && b.id !== 37) return -1
      else if(a.id !== 37 && b.id === 37) return 1;
      else return b.id - a.id;
    });
    let champInfoDiv = document.createElement('div');
    champInfoDiv.className = 'flex items-center mr-[8px] text-[14px] rounded-[6px] bg-[#3c3c3c] cursor-pointer';
    let champIconUrl = i === 0 ? 'assets/champion.svg' : `assets/characters/character_${c.id}_l.png`;
    let champTxt = `
      <div class="flex justify-center items-center w-[25px] h-[25px] rounded-[6px] overflow-hidden">
        <img class="w-[30px] h-[30px] max-w-none" src="${champIconUrl}" alt="${c.name}" />
      </div>
      <div class="flex justify-center items-center p-[4px] h-[25px] rounded-[6px] overflow-hidden">${c.games}</div>
    `;
    champInfoDiv.innerHTML = champTxt;
    champInfoDiv.addEventListener('click', (e) => {
      document.getElementById('snipersDetails').innerHTML = '';
      if(c.name !== openedStats) {
        openedStats = c.name;
        let statsFormated = [
          {key: 'Winrate', value: Number(Math.round((c.wins / c.games * 100) + "e+1")  + "e-1") + '% (' + c.wins + '<span class="text-[12px] opacity-60">W</span> - ' + c.losses + '<span class="text-[12px] opacity-60">L</span>)'},
          {key: 'LP gained', value: c.totalLp + ' (' + (c.totalLp / c.games).toFixed(0), unit: '/game'},
          {key: 'MR gained', value: c.totalMrLp + ' (' + (c.totalMrLp / c.games).toFixed(0), unit: '/game'},
        ];
        c.tiers.forEach(v => statsFormated.push({key: `<img class="h-[18px] mb-[2px] max-w-none" src="assets/ranks/rank_${v.id}.png" alt="rank ${v.id}" />`, value: v.games + '<span class="ml-[2px] text-[12px] opacity-60">games</span>'}));
        c.vsCharacters.forEach(v => statsFormated.push({key: `<img class="w-[20px] h-[20px] mr-[4px] max-w-none" src="assets/characters/character_${v.id}_l.png" alt="${v.name}" />` + v.name, value: Number(Math.round((v.wins / v.games * 100) + "e+1")  + "e-1") + '% (' + v.wins + '<span class="text-[12px] opacity-60">W</span> - ' + v.losses + '<span class="text-[12px] opacity-60">L</span>)'}));
        let champStats = `<div class="w-full text-center mb-[6px]">${c.name}</div>`;
        statsFormated.forEach(s => {
          champStats += `
            <div class="flex flex-col justify-center mb-[10px] mx-[5px] py-[6px] px-[10px] bg-[#5c5c5c26] border-[1px] border-[#5c5c5c] rounded-[8px]">
              <div class="text-[12px] opacity-60 mb-[2px] flex items-center">${s.key}</div>
              <div class="text-[14px] opacity-100">${s.value}${s.unit ? '<span class="text-[12px] opacity-60">' + s.unit + '</span>)' : ''}</div>
            </div>
          `;
        });
        document.getElementById('champDetails').innerHTML = champStats;
      } else {
        openedStats = '';
        document.getElementById('champDetails').innerHTML = '';
      }
    });
    document.getElementById('champInfo').appendChild(champInfoDiv);
  });
  
  
  
  const initialLoad = allData.length > 20 ? 20 : allData.length - 1;
  let currentSession = -1;
  let gameCards = document.getElementById('gameCards');
  const fragment1 = document.createDocumentFragment();
  const fragment2 = document.createDocumentFragment();
  let searchSession = document.createElement('div');
  searchSession.innerHTML = `<div class="flex items-center mb-[4px] mt-[10px] p-[6px] text-[20px] font-semibold !hidden"></div>`;
  //gameCards.append(searchSession);
  fragment1.appendChild(searchSession);
  searchPlayerSession = {
    id: -2,
    details: {
      fighter: {
        wins: 0,
        losses: 0,
      }
    },
    summoners: ['fighter'],
    notHiddenSummoners: ['fighter'],
    isHidden: true,
    element: searchSession
  };
  
  allData.forEach((d, index) => {
    
    let newEl = document.createElement('div');
    newEl.id = d.replayId;
    
    let lpDiff = '';
    let mrLpDiff = '';
    let hoverClassName = '';
    if(d.outcome === 1) {
      newEl.className = 'card win !h-[90px]';
      hoverClassName = 'winHover';
      lpDiff = `(+${d.lpDiff})`;
      mrLpDiff = `(+${d.mrLpDiff})`;
    } else if (d.outcome === 0) {
      newEl.className = 'card lose !h-[90px]';
      hoverClassName = 'loseHover';
      lpDiff = d.lpDiff === 0 ? `(-${d.lpDiff})` : `(${d.lpDiff})`;
      mrLpDiff = d.mrLpDiff === 0 ? `(-${d.mrLpDiff})` : `(${d.mrLpDiff})`;
    } else {
      newEl.className = 'card remake !h-[90px]';
      hoverClassName = 'remakeHover';
    }
    let uniqueSummoner = formatName(d.fighter, d.character);
    if(summonersInfo[uniqueSummoner] && summonersInfo[uniqueSummoner].hidden){
      newEl.classList.add('!hidden');
    } else {
      newEl.classList.add('!flex');
    }
    if(d.lpDiff == null || d.lp === -1)
      lpDiff = '';
    if(d.mrLpDiff == null)
      mrLpDiff = '';
    
    let character = `
      <img class="w-[18px] h-[18px] mb-[-10px] rounded-[4px] z-10" src="assets/icon_controltype${d.battleInputType}.png">
      <div class="flex justify-center items-center w-[50px] h-[50px] max-w-none relative tooltipPopupCharacter">
        <img class="w-[50px] h-[50px] max-w-none" src="assets/characters/character_${d.characterId}_l.png" alt="${d.character}">
        <span class="tooltipPopupCharacterText">${d.character}</span>
      </div>
    `;
    let vsCharacter = `
      <img class="w-[18px] h-[18px] mb-[-10px] rounded-[4px] z-10" src="assets/icon_controltype${d.vsBattleInputType}.png">
      <div class="flex justify-center items-center w-[50px] h-[50px] max-w-none relative tooltipPopupCharacter">
        <img class="w-[50px] h-[50px] max-w-none" src="assets/characters/character_${d.vsCharacterId}_r.png" alt="${d.vsCharacter}">
        <span class="tooltipPopupCharacterText">${d.vsCharacter}</span>
      </div>
    `;
    let twLpTierColor = tiersColor.find(t => t.name === d.newTier);
    let twMrTierColor = tiersColor.find(t => t.name === d.newMrTier);
    let twVsLpTierColor = tiersColor.find(t => t.name === d.vsTier);
    let twVsMrTierColor = tiersColor.find(t => t.name === d.vsMrTier);
    if(d.newMrLp) {
      twLpTierColor = twLpTierColor?.colorTextFaded || colors.defaultColorTextFaded;
      twMrTierColor = twMrTierColor?.colorText || colors.defaultColorText;
      twVsLpTierColor = twVsLpTierColor?.colorTextFaded || colors.defaultColorTextFaded;
      twVsMrTierColor = twVsMrTierColor?.colorText || colors.defaultColorText;
    } else {
      twLpTierColor = twLpTierColor?.colorText || colors.defaultColorText;
      twMrTierColor = twMrTierColor?.colorTextFaded || colors.defaultColorTextFaded;
      twVsLpTierColor = twVsLpTierColor?.colorText || colors.defaultColorText;
      twVsMrTierColor = twVsMrTierColor?.colorTextFaded || colors.defaultColorTextFaded;
    }
    
    let lp = `
      <span class="text-[10px] mr-[2px]" style="color:${twLpTierColor}">${d.newSymbol ? d.newSymbol : ''}${d.newDivision ? d.newDivision : ''}</span>
      <span class="mr-[2px]" style="color:${twLpTierColor}">${d.newLp ? d.newLp : '?'}</span>
      <span class="text-[10px] mr-[3px]" style="color:${twLpTierColor}">LP</span>
      <span class="text-[12px]" style="color:${twLpTierColor}">${lpDiff}</span>
    `;
    let mr = `
      <span class="text-[10px] mr-[2px]" style="color:${twMrTierColor}">${d.newMrSymbol ? d.newMrSymbol : ''}${d.newMrDivision ? d.newMrDivision : ''}</span>
      <span class="mr-[2px]" style="color:${twMrTierColor}">${d.newMrLp != null ? d.newMrLp : '?'}</span>
      <span class="text-[10px] mr-[3px]" style="color:${twMrTierColor}">MR</span>
      <span class="text-[12px]" style="color:${twMrTierColor}">${mrLpDiff}</span>
    `;
    let vsLp = `
      <span class="text-[10px]" style="color:${twVsLpTierColor}">${d.vsSymbol ? d.vsSymbol : ''}${d.vsDivision ? d.vsDivision : ''}</span>
      <span class="ml-[2px]" style="color:${twVsLpTierColor}">${d.vsLp ? d.vsLp : '?'}</span>
      <span class="text-[10px] ml-[2px]" style="color:${twVsLpTierColor}">LP</span>
    `;
    let vsMr = `
      <span class="text-[10px]" style="color:${twVsMrTierColor}">${d.vsMrSymbol ? d.vsMrSymbol : ''}${d.vsMrDivision ? d.vsMrDivision : ''}</span>
      <span class="ml-[2px]" style="color:${twVsMrTierColor}">${d.vsMrLp != null ? d.vsMrLp : '?'}</span>
      <span class="text-[10px] ml-[2px]" style="color:${twVsMrTierColor}">MR</span>
    `;
    let rounds = '';
    for(let i = 0; i < d.rounds.length; i++) {
      rounds += `<img class="w-[31px] h-[16px]${i > 0 ? ' ml-[-6px]' : ''}" src="assets/outcomes/icon_result${d.rounds[i]}_l.png">`;
    }
    let vsRounds = '';
    for(let i = 0; i < d.vsRounds.length; i++) {
      vsRounds += `<img class="w-[31px] h-[16px]${i > 0 ? ' ml-[-6px]' : ''}" src="assets/outcomes/icon_result${d.vsRounds[i]}_r.png">`;
    }
    
    if(d.session !== -1 && d.session !== currentSession) {
      let session = sessions.find(s => s.id === d.session);
      let newSessionEl = document.createElement('div');
      let notHiddenSummoners = [];
      
      session.summoners.forEach(summoner => {
        if(!summonersInfo[summoner].hidden && !notHiddenSummoners.includes(summoner))
          notHiddenSummoners.push(summoner);
      });
      session.notHiddenSummoners = notHiddenSummoners;
      session.isHidden = false;
      
      newSessionEl.innerHTML = `<div class="flex items-center mb-[4px] mt-[10px] p-[6px] text-[20px] font-semibold !block"></div>`;
      if(index > initialLoad)
        fragment2.appendChild(newSessionEl);
      else if(index <= initialLoad)
        fragment1.appendChild(newSessionEl);
      session.element = newSessionEl;
      
      if(currentSession === -1)
        setSessionDiv(session);
      currentSession = d.session;
    }
    
    let date = new Date(d.timestamp * 1000);
    newEl.innerHTML += `
      <div class="flex justify-between text-[12px] opacity-80">
        <a class="cursor-pointer transition-colors duration-200 ease-out hover:text-white overflow-hidden whitespace-nowrap text-ellipsis" href="https://www.streetfighter.com/6/buckler/profile/${d.fighterId}" rel="noopener noreferrer" target="_blank">${d.fighter} VS ${d.vsFighter ? d.vsFighter : ''}</a>
        <div class="pl-[6px] shrink-0">${date.getHours()}:${date.getMinutes() < 10 ? '0' + date.getMinutes() : date.getMinutes()}, ${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}</div>
      </div>
      <div class="flex grow text-[14px]">
        <div class="flex justify-end items-center">
          <div class="flex flex-col justify-center items-center">${character}</div>
        </div>
        <div class="flex flex-col justify-center items-start grow ml-[4px]">
          <div class="pt-[4px] flex items-baseline">${d.newMrLp === 0 ? lp : mr}</div>
          <div class=" flex items-baseline">${d.newMrLp === 0 ? mr : lp}</div>
          <div class=" flex mt-[4px]">${rounds}</div>
        </div>
        <div class="flex flex-col justify-center items-end grow mr-[4px]">
          <div class="pt-[4px] flex items-baseline">${d.newMrLp === 0 ? vsLp : vsMr}</div>
          <div class=" flex items-baseline">${d.newMrLp === 0 ? vsMr : vsLp}</div>
          <div class="flex mt-[4px]">${vsRounds}</div>
        </div>
        <div class="flex justify-end items-center">
          <div class="flex flex-col justify-center items-center">${vsCharacter}</div>
        </div>
      </div>
    `;
    newEl.addEventListener('mouseenter', event => {
      newEl.classList.add(hoverClassName);
      currentGraph.userDatasets.forEach(dataset => {
        dataset.segment.borderColor = (ctx) => {
          if(ctx.p1.raw.replayId === d.replayId)
            return ctx.p1.raw.colorHover;
          else
            return ctx.p1.raw.color;
        };
        dataset.pointBackgroundColor = dataset.data.map(data => {
          if(data.replayId === d.replayId)
            return data.colorHover;
          else
            return data.color;
        });
        //make curve appear in front when hovered
        if(dataset.label === d.character) {
          dataset.order = -1;
          dataset.type = 'shadowLine';
        } else if(dataset.order !== dataset.defaultOrder) {
          dataset.order = dataset.defaultOrder;
          dataset.type = 'line';
        }
      });
      updateGraphIfNoOtherRequest();
    });
    newEl.addEventListener('mouseleave', event => {
      newEl.classList.remove(hoverClassName);
      currentGraph.userDatasets.forEach(dataset => {
        dataset.segment.borderColor = (ctx) => ctx.p1.raw.color;
        dataset.pointBackgroundColor = dataset.data.map(data => data.color);
      });
      updateGraphIfNoOtherRequest();
    });
    
    if(index > initialLoad)
      fragment2.appendChild(newEl);
    else if(index < initialLoad)
      fragment1.appendChild(newEl);
    else {
      fragment1.appendChild(newEl);
      gameCards.appendChild(fragment1);
    }
    d.element = newEl;
  });
  //force rendering of fragment2 separatly
  setTimeout(() => {
    gameCards.appendChild(fragment2);
  }, 100);
  
  gameCards.addEventListener('mouseleave', event => {
    currentGraph.userDatasets.forEach(dataset => {
      if(dataset.order !== dataset.defaultOrder) {
        dataset.order = dataset.defaultOrder;
        dataset.type = 'line';
      }
    });
    updateGraphIfNoOtherRequest();
  });
  
  refreshSessions(null);
};

const updateGraphIfNoOtherRequest = () => {
  numberOfUpdates++;
  const currentUpdateNb = numberOfUpdates;
  setTimeout(() => {
    if(numberOfUpdates === currentUpdateNb){
      currentGraph.chart.update();
    }
  }, 30);
};

const refreshSessions = (summoner) => {
  sessions.forEach(s => {
    if(!s.isHidden && s.notHiddenSummoners.length === 0) {
      s.element.children[0].classList.remove('!block');
      s.element.children[0].classList.add('!hidden');
      s.isHidden = true;
    } else if(s.isHidden && s.notHiddenSummoners.length > 0) {
      s.element.children[0].classList.remove('!hidden');
      s.element.children[0].classList.add('!block');
      s.isHidden = false;
    }
    
    if(summoner === null || (s.notHiddenSummoners.length > 0 && s.summoners.includes(summoner))) {
      setSessionDiv(s);
    }
  });
};
const setSessionDiv = (session) => {
  let wins = 0;
  let losses = 0;
  let lp = 0;
  let mr = 0;
  for(let key in session.details) {
    if(session.notHiddenSummoners.includes(key)) {
      wins += session.details[key].wins;
      losses += session.details[key].losses;
      lp += session.details[key].lpGained;
      mr += session.details[key].mrGained;
    }
  }
  
  let lpSign = lp >= 0 ? '+' : '&minus;';
  let mrSign = mr >= 0 ? '+' : '&minus;';
  session.element.children[0].innerHTML = `
    <div class="inline-flex items-center text-[16px]">
      <span>SESSION: ${wins}</span>
      <span class="my-0 mx-[1px] text-[14px] font-normal opacity-40">/</span>
      <span>${losses}</span>
      <span class="my-0 mx-[8px] text-[14px] font-normal opacity-40">&mdash;</span>
      <span>${(wins / (wins + losses) * 100).toFixed(1)}</span>
      <span class="my-0 ml-[2px] text-[14px] font-normal opacity-80">%</span>
      <span class="my-0 mx-[8px] text-[14px] font-normal opacity-40">&mdash;</span>
      <span class="my-0 text-[14px] font-normal">${currentGraph.type === 'lp' ? lpSign : mrSign}</span>
      <span class="ml-[2px]">${Math.abs(currentGraph.type === 'lp' ? lp : mr)}</span>
      <span class="my-0 ml-[4px] text-[14px] font-normal opacity-80">${currentGraph.type === 'lp' ? 'LP' : 'MR'}</span>
    </div>
  `;
};

const findNextGame = (game, index, type = 'none') => {
  let nextGame = matches[index + 1];
  if(nextGame && (nextGame.fighter_id !== game.fighter_id || nextGame.character_id !== game.character_id || (type === 'none' || (type === 'lp' && nextGame.league_point === -1) || (type === 'mr' && nextGame.master_rating === 0))))
    nextGame = matches.find((m, i) => i > index && m.fighter_id === game.fighter_id && m.character_id === game.character_id && (type === 'none' || (type === 'lp' && m.league_point !== -1) || (type === 'mr' && m.master_rating !== 0)));
  return nextGame;
};

const formatData1 = () => {
  let allData = [];
  let sessionCounter = 0;
  matches.forEach((g, i) => {
    let nextGame = findNextGame(g, i, 'lp');
    if(!nextGame)
      nextGame = lps.find(l => l.fighter_id === g.fighter_id && l.character_id === g.character_id);
    
    let newTier = ladderLeaguePoint.find(l => l.id === nextGame.league_rank);
    let newMrTier = ladderMaster.find(l => l.id === nextGame.master_rank);
    let vsTier = ladderLeaguePoint.find(l => l.id === g.vs_league_rank);
    let vsMrTier = ladderMaster.find(l => l.id === g.vs_master_rank);
    let lpDiff = nextGame.league_point - g.league_point;
    let mrLpDiff = nextGame.master_rating - g.master_rating;
    allData.push({
      id: g.id,
      replayId: g.replay_id,
      version: g.version,
      timestamp: g.timestamp,
      outcome: g.is_victory,
      fighter: g.fighter,
      fighterId: g.fighter_id,
      character: g.character,
      characterId: g.character_id,
      battleInputType: g.battle_input_type,
      rounds: g.rounds.split(';'),
      lp: g.league_point,
      newLp: nextGame.league_point,
      placementLp: nextGame.league_point === -1 ? nextGame : null,
      lpDiff: lpDiff,
      tier: g.league_rank,
      newTier: newTier?.tier,
      newDivision: newTier?.division,
      newSymbol: newTier?.symbol,
      mrLp: g.master_rating,
      newMrLp: nextGame.master_rating,
      placementMrLp: nextGame.master_rating === 0 ? nextGame : null,
      mrLpDiff: mrLpDiff,
      mrRank: g.master_ranking,
      mrTier: g.master_rank,
      newMrTier: newMrTier?.tier,
      newMrDivision: newMrTier?.division,
      newMrSymbol: newMrTier?.symbol,
      vsFighter: g.vs_fighter,
      vsFighterId: g.vs_fighter_id,
      vsCharacter: g.vs_character,
      vsCharacterId: g.vs_character_id,
      vsBattleInputType: g.vs_battle_input_type,
      vsRounds: g.vs_rounds.split(';'),
      vsLp: g.vs_league_point,
      vsTier: vsTier?.tier,
      vsDivision: vsTier?.division,
      vsSymbol: vsTier?.symbol,
      vsMrLp: g.vs_master_rating,
      vsMrRank: g.vs_master_ranking,
      vsMrTier: vsMrTier?.tier,
      vsMrDivision: vsMrTier?.division,
      vsMrSymbol: vsMrTier?.symbol,
      y: nextGame.league_point,
      session: sessionCounter,
    });
    
    //champions stats
    let cInfo = champInfo.find(c => c.id === g.character_id);
    if(!cInfo) {
      let cIndex = champInfo.push({
        id: g.character_id,
        name: g.character,
        games: 0,
        wins: 0,
        losses: 0,
        totalLp: 0,
        totalMrLp: 0,
        tiers: [],
        vsCharacters: [],
      });
      cInfo = champInfo[cIndex - 1];
    }
    addDataToCInfo(champInfo[0], g, lpDiff, mrLpDiff);
    addDataToCInfo(cInfo, g, lpDiff, mrLpDiff);
    
    sessionCounter += (matches[i + 1] && matches[i + 1].timestamp > g.timestamp + 14400) ? 1 : 0;//4 hours
  });
  
  //snipers stats
  allData.forEach(d => {
    if(d.vsFighter) {
      let sniper = snipers.find(s => s.name === d.vsFighter);
      if(!sniper) {
        let sIndex = snipers.push({
          name: d.vsFighter,
          wins: 0,
          losses: 0,
          games: 0,
        });
        sniper = snipers[sIndex - 1];
      }
      sniper.wins += d.outcome === 1 ? 1 : 0;
      sniper.losses += d.outcome === 0 ? 1 : 0;
      sniper.games ++;
    }
  });
  
  //sessions stats
  allData.forEach(d => {
    if(d.session !== -1) {
      let label = formatName(d.fighter, d.character);
      let session = sessions.find(s => s.id === d.session);
      if(!session) {
        let sIndex = sessions.push({
          id: d.session,
          details: {},
          summoners: [],
        });
        session = sessions[sIndex - 1];
      }
      if(session.details[label] === undefined) {
        session.details[label] = {
          wins: 0,
          losses: 0,
          lpGained: 0,
          mrGained: 0,
        };
        session.summoners.push(label);
      }
      
      session.details[label].wins += d.outcome === 1 ? 1 : 0;
      session.details[label].losses += d.outcome === 0 ? 1 : 0;
      session.details[label].lpGained += d.lpDiff;
      session.details[label].mrGained += d.mrLpDiff;
    }
  });
  matches = null;
  return allData;
};

const addDataToCInfo = (cInfo, g, lpDiff, mrLpDiff) => {
  let vsCharacter = cInfo.vsCharacters.find(c => c.id === g.vs_character_id);
  if(!vsCharacter) {
    let characterCount = cInfo.vsCharacters.push({
      id: g.vs_character_id,
      name: g.vs_character,
      games: 0,
      wins: 0,
      losses: 0,
    });
    vsCharacter = cInfo.vsCharacters[characterCount - 1];
  }
  
  if(g.league_point !== -1 || g.master_rating !== 0) {
    let tier;
    if(g.master_rank)
      tier = cInfo.tiers.find(c => c.id === g.master_rank);
    else
      tier = cInfo.tiers.find(c => c.id === rankMap[g.league_rank]);
    if(!tier) {
      let tierCount = cInfo.tiers.push({
        id: g.master_rank ? g.master_rank : rankMap[g.league_rank],
        games: 0,
      });
      tier = cInfo.tiers[tierCount - 1];
    }
    tier.games += 1;
  }
  
  if(g.is_victory === 1) {
    cInfo.wins += 1;
    vsCharacter.wins += 1;
    cInfo.games += 1;
    vsCharacter.games += 1;
  } else if(g.is_victory === 0) {
    cInfo.losses += 1;
    vsCharacter.losses += 1;
    cInfo.games += 1;
    vsCharacter.games += 1;
  }
  cInfo.totalLp += lpDiff;
  cInfo.totalMrLp += mrLpDiff;
};

const formatDatasets = () => {
  let userLpDatasets = [];
  let userMrDatasets = [];
  let summoners = [];
  allData.forEach((m, mIndex) => {
    const currentSummoner = summoners.find(s => s.character === m.character && s.fighter === m.fighter);
    if(currentSummoner)
      currentSummoner.lastIndex = mIndex;
    else
      summoners.push({character: m.character, fighter: m.fighter, label: formatName(m.fighter, m.character), lastIndex: 0});
  });
  
  //find the order accounts were last played on to not have an old curve overlaping a new one
  summoners.forEach(s1 => {
    let count = 1;
    summoners.forEach(s2 => {
      if(s1.lastIndex < s2.lastIndex)
        count++;
    });
    s1.order = count;
  });
  
  let curvesHiddenVisibility = localStorage.getItem("curves-hidden-visibility");
  curvesHiddenVisibility = curvesHiddenVisibility ? JSON.parse(curvesHiddenVisibility) : {};
  
  summoners.forEach((s, sIndex) => {
    let summoner_graph = summonersInfo[s.label];
    if(!summoner_graph) {
      summonersInfo[s.label] = {lp: {minY: 999999, maxY: 0, nbGame: 0}, mr: {minY: 999999, maxY: 0, nbGame: 0}, hidden: curvesHiddenVisibility[s.label] ? true : false};
      summoner_graph = summonersInfo[s.label];
    }
    
    let playerDataLp = [];
    let playerDataMr = [];
    let lpCounter = 1;
    let mrCounter = 1;
    allData.forEach((g, i) => {
      let uniqueSummoner = formatName(g.fighter, g.character);
      if(uniqueSummoner === s.label) {
        let lpWithoutPlacement = g.newLp === -1 ? g.placementLp : g.newLp;
        
        if(playerDataLp.length === 0) {
          playerDataLp.push({
            x: 0,
            color: g.outcome === 1 ? curvesColors[sIndex].colorLight : (g.outcome === 0 ? curvesColors[sIndex].colorDark : '#b4b4b4'),
            colorHover: curvesColors[sIndex].colorHover,
            ...g,
            y: lpWithoutPlacement,
            replayId: getUniqueCounter(),
          });
        }
        
        summoner_graph.lp.nbGame = lpCounter;
        if(lpWithoutPlacement < summoner_graph.lp.minY)
          summoner_graph.lp.minY = lpWithoutPlacement;
        if(lpWithoutPlacement > summoner_graph.lp.maxY)
          summoner_graph.lp.maxY = lpWithoutPlacement;
        
        playerDataLp.push({
          x: lpCounter,
          color: g.outcome === 1 ? curvesColors[sIndex].colorLight : (g.outcome === 0 ? curvesColors[sIndex].colorDark : '#b4b4b4'),
          colorHover: curvesColors[sIndex].colorHover,
          ...g,
          y: lpWithoutPlacement,
        });
        lpCounter++;
        
        
        
        if(playerDataMr.length !== 0 || g.newMrLp !== 0) {
          let mrWithoutPlacement = g.newMrLp === -1 ? g.placementMrLp : g.newMrLp;
          
          if(playerDataMr.length === 0) {
            playerDataMr.push({
              x: 0,
              color: g.outcome === 1 ? curvesColors[sIndex].colorLight : (g.outcome === 0 ? curvesColors[sIndex].colorDark : '#b4b4b4'),
              colorHover: curvesColors[sIndex].colorHover,
              ...g,
              y: mrWithoutPlacement,
              replayId: getUniqueCounter(),
            });
          }
          
          summoner_graph.mr.nbGame = mrCounter;
          if(mrWithoutPlacement < summoner_graph.mr.minY)
            summoner_graph.mr.minY = mrWithoutPlacement;
          if(mrWithoutPlacement > summoner_graph.mr.maxY)
            summoner_graph.mr.maxY = mrWithoutPlacement;
          
          playerDataMr.push({
            x: mrCounter,
            color: g.outcome === 1 ? curvesColors[sIndex].colorLight : (g.outcome === 0 ? curvesColors[sIndex].colorDark : '#b4b4b4'),
            colorHover: curvesColors[sIndex].colorHover,
            ...g,
            y: mrWithoutPlacement,
          });
          mrCounter++;
        }
      }
    });
    
    userLpDatasets.push({
      type: 'line',
      label: s.label,
      data: playerDataLp,
      fill: false,
      pointRadius: playerDataLp.map((p, i) => i === 0 ? 0 : 4),
      pointHoverRadius: playerDataLp.map((p, i) => i === 0 ? 0 : 6),
      pointHitRadius: (data) => data.index === 0 ? 0 : 5,
      pointBorderWidth: 0,
      pointHoverBackgroundColor: curvesColors[sIndex].colorHover,
      pointHoverBorderWidth: 0,
      pointBackgroundColor: playerDataLp.map((p, i) => p.color),
      segment: {
        borderColor: ctx => playerDataLp[ctx.p1DataIndex].color,
        borderDash: ctx => playerDataLp[ctx.p1DataIndex].outcome >= 2 ? [2, 1] : undefined,
      },
      order: s.order,
      hidden: summonersInfo[s.label].hidden ? true : false,
      
      //custom prop
      defaultOrder: s.order,
      defaultColor: curvesColors[sIndex].colorLight,
      identifier: 'user',
    });
    userMrDatasets.push({
      type: 'line',
      label: s.label,
      data: playerDataMr,
      fill: false,
      pointRadius: playerDataMr.map((p, i) => i === 0 ? 0 : 4),
      pointHoverRadius: playerDataMr.map((p, i) => i === 0 ? 0 : 6),
      pointHitRadius: (data) => data.index === 0 ? 0 : 5,
      pointBorderWidth: 0,
      pointHoverBackgroundColor: curvesColors[sIndex].colorHover,
      pointHoverBorderWidth: 0,
      pointBackgroundColor: playerDataMr.map((p, i) => p.color),
      segment: {
        borderColor: ctx => playerDataMr[ctx.p1DataIndex].color,
        borderDash: ctx => playerDataMr[ctx.p1DataIndex].outcome >= 2 ? [2, 1] : undefined,
      },
      order: s.order,
      hidden: summonersInfo[s.label].hidden ? true : false,
      
      //custom prop
      defaultOrder: s.order,
      defaultColor: curvesColors[sIndex].colorLight,
      identifier: 'user',
    });
  });
  
  const visibleData = filterHidden(summonersInfo);
  
  const lpMaxLength = Math.max(...userLpDatasets.map(item => item.data.length));
  const yLpMarginBottom = 200;
  const yLpMarginTop = 200;
  const lpMinY = Math.floor((Math.min(...visibleData.map(item => item[1].lp.minY)) - yLpMarginBottom) / 100) * 100;
  const lpMaxY = Math.ceil((Math.max(...visibleData.map(item => item[1].lp.maxY)) + yLpMarginTop) / 100) * 100;
  const lpMaxX = Math.max(...visibleData.map(item => item[1].lp.nbGame));
  const yTicksLp = [];
  ladderLeaguePoint.forEach(l => {
    yTicksLp.push({value: l.min});
    if(l.tier === 'Platinum' || l.tier === 'Diamond')
      yTicksLp.push({value: l.min + 600});
  });
  graphs.push({
    type: 'lp',
    userDatasets: userLpDatasets,
    tierDatasets: createTierDatasets(lpMaxLength, ladderLeaguePoint),
    maxLength: lpMaxLength,
    yTicks: yTicksLp,
    xTicksStep: getTicksStep(lpMaxX),
    minY: lpMinY,
    maxY: lpMaxY,
    maxX: lpMaxX,
    defaultMaxX: lpMaxX,
    yMarginBottom: yLpMarginBottom,
    yMarginTop: yLpMarginTop,
    chart: null,
    colorCallback: (tick) => colorCallback(tick, ladderLeaguePoint),
    tickCallback: (value, index, tick) => tickCallback(value, ladderLeaguePoint, lpMinY, lpMaxY),
    gridColorCallback: (tick) => gridColorCallback(tick, ladderLeaguePoint, lpMinY, lpMaxY),
  });
  
  const mrMaxLength = Math.max(...userMrDatasets.map(item => item.data.length));
  const yMrMarginBottom = 100;
  const yMrMarginTop = 300;
  const mrMinY = Math.floor((Math.min(...visibleData.map(item => item[1].mr.minY)) - yMrMarginBottom) / 100) * 100;
  const mrMaxY = Math.ceil((Math.max(...visibleData.map(item => item[1].mr.maxY)) + yMrMarginTop) / 100) * 100;
  const mrMaxX = Math.max(...visibleData.map(item => item[1].mr.nbGame));
  const yTicksMr = [];
  const legendMin = ladderMaster.find(l => l.tier === 'Legend')?.min;
  for(let i = 1000; i <= 2600; i += 50) {
    yTicksMr.push({value: i});
    if(legendMin > i && legendMin < i + 50)
      yTicksMr.push({value: legendMin});
  }
  graphs.push({
    type: 'mr',
    userDatasets: userMrDatasets,
    tierDatasets: createTierDatasets(mrMaxLength, ladderMaster),
    maxLength: mrMaxLength,
    yTicks: yTicksMr,
    xTicksStep: getTicksStep(mrMaxX),
    minY: mrMinY,
    maxY: mrMaxY,
    maxX: mrMaxX,
    defaultMaxX: mrMaxX,
    yMarginBottom: yMrMarginBottom,
    yMarginTop: yMrMarginTop,
    chart: null,
    colorCallback: (tick) => colorCallback(tick, ladderMaster),
    tickCallback: (value, index, tick) => tickCallback(value, ladderMaster, mrMinY, mrMaxY),
    gridColorCallback: (tick) => gridColorCallback(tick, ladderMaster, mrMinY, mrMaxY),
  });
};

const filterHidden = (obj) => Object.entries(obj).filter(([key, value]) => !value.hidden);

const colorCallback = (tick, ladder) => {
  const found = ladder.find(l => tick.tick.value >= l.min && tick.tick.value < l.max);
  return found && found.colorText ? found.colorText : 'rgb(200, 200, 200)';
};

const tickCallback = (value, ladder, minY, maxY) => {
  const found = ladder.find(l => value === l.min);
  if(!found || value < minY || value > maxY)
    return '';
  if(found.division)
    return found.tier + ' ' + found.division;
  else
    return [...found.tier.split(' '), found.min];
};

const gridColorCallback = (tick, ladder, minY, maxY) => {
  const found = ladder.find(l => tick.tick.value >= l.min && tick.tick.value < l.max);
  const color = found && found.colorGrid ? found.colorGrid : 'rgba(200, 200, 200, 0.08)';
  return tick.tick.value >= minY && tick.tick.value <= maxY ? color : '';
};

const createTierDatasets = (maxLength, ladder) => {
  const lastRank = ladder[ladder.length - 1];
  let tierDatasets = [];
  ladder.forEach(l => {
    tierDatasets.push({
      label: l.tier,
      data: [
        {x: 0, y: l === lastRank ? l.min : l.max},
        {x: maxLength, y: l === lastRank ? l.min : l.max},
      ],
      fill: l === ladder[0] ? 'start' : (l === lastRank ? 'end' : '-1'),
      borderColor: 'rgba(0, 0, 0, 0)',
      backgroundColor: (context) => l.color,
      pointRadius: 0,
      pointHitRadius: 0,
      order: 100,
      identifier: 'tier',
    });
  });
  return tierDatasets;
};

class ShadowLine extends Chart.LineController {
  draw() {
    const ctx = this.chart.ctx;
    const _stroke = ctx.stroke;
    const meta = this.getMeta();
    const color = meta._dataset.defaultColor;
    ctx.stroke = function() {
      ctx.shadowColor = color;
      ctx.shadowBlur = 10;
      _stroke.apply(this, arguments);
    };
    super.draw(arguments);
    ctx.stroke = _stroke;
  }
};
ShadowLine.id = 'shadowLine';
ShadowLine.defaults = Chart.LineController.defaults;
Chart.register(ShadowLine);

const initChart = (graph, canvasElement) => {
  const data = {
    datasets: [...graph.userDatasets, ...graph.tierDatasets]
  };
  
  Chart.defaults.color = 'rgb(200, 200, 200)';
  graph.chart = new Chart(document.getElementById(canvasElement), {
      type: 'line',
      data: data,
      options: {
        animation: {
          duration: 0,
        },
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: {
            axis: 'y',
            type: 'linear',
            beginAtZero: false,
            min: graph.minY,
            max: graph.maxY,
            display: true,
            afterBuildTicks: (axis) => {
              axis.ticks = graph.yTicks;
            },
            ticks: {
              offset: false,
              autoSkip: false,
              includeBounds: false,
              color: graph.colorCallback,
              callback: graph.tickCallback,
            },
            grid: {
              color: graph.gridColorCallback,
              tickBorderDash: [5, 5],
              z: 1
            },
            border: {
              width: 0,
              dash: [5, 5],
            },
          },
          x: {
            axis: 'x',
            type: 'linear',
            beginAtZero: true,
            min: 0,
            max: graph.maxX + 1,
            ticks: {
              offset: true,
              stepSize: graph.xTicksStep,
              autoSkip: true,
              includeBounds: false,
              callback: function(value, index, ticks) {
                if(value % graph.xTicksStep === 0) {
                  return value;
                }
              },
            },
            grid: {
              color: 'rgba(200, 200, 200, 0.08)',
              tickBorderDash: [5, 5],
            },
            border: {
              width: 0,
              dash: [5, 5],
            },
          }
        },
        onClick: function(event, elements) {
          if (elements.length && elements[0].element.raw) {
            let raw = elements[0].element.raw;
            allData.forEach(currentGame => {
              if(currentGame.replayId === raw.replayId) {
                currentGame.element.scrollIntoView({behavior: "smooth", block: "center"});
              }
            });
          }
        },
        onHover: function(event, elements) {
          const canvas = event.native.target;
          canvas.style.cursor = elements.length ? 'pointer' : 'default';
          
          if (elements.length && elements[0].element.raw) {
            var index = elements[0].index;
            var datasetIndex = elements[0].datasetIndex;
            data.datasets[datasetIndex].segment.borderColor = ctx => ctx.p1DataIndex === index ? data.datasets[datasetIndex].data[ctx.p1DataIndex].colorHover : data.datasets[datasetIndex].data[ctx.p1DataIndex].color;
            
            let raw = elements[0].element.raw;
            allData.forEach(currentGame => {
              if(currentGame.replayId === raw.replayId) {
                switch(currentGame.outcome) {
                  case 1:
                    currentGame.element.classList.remove('win');
                    currentGame.element.classList.add('winHover');
                    break;
                  case 0:
                    currentGame.element.classList.remove('lose');
                    currentGame.element.classList.add('loseHover');
                    break;
                  default:
                    currentGame.element.classList.remove('remake');
                    currentGame.element.classList.add('remakeHover');
                }
              } else {
                switch(currentGame.outcome) {
                  case 1:
                    currentGame.element.classList.remove('winHover');
                    currentGame.element.classList.add('win');
                    break;
                  case 0:
                    currentGame.element.classList.remove('loseHover');
                    currentGame.element.classList.add('lose');
                    break;
                  default:
                    currentGame.element.classList.remove('remakeHover');
                    currentGame.element.classList.add('remake');
                }
              }
            });
            
          } else {
            data.datasets.forEach((dataset, i) => {
              if(dataset.segment)
                dataset.segment.borderColor = ctx => dataset.data[ctx.p1DataIndex].color;
            });
            
            allData.forEach(d => {
              if(d.element) {
                switch(d.outcome) {
                  case 1:
                    d.element.classList.remove('winHover');
                    d.element.classList.add('win');
                    break;
                  case 0:
                    d.element.classList.remove('loseHover');
                    d.element.classList.add('lose');
                    break;
                  default:
                    d.element.classList.remove('remakeHover');
                    d.element.classList.add('remake');
                }
              }
            });
          }
          graph.chart.update();
        },
        layout: {
          padding: {
            left: 20,
            right: 20,
            top: 20,
            bottom: 20,
          },
        },
        plugins: {
          legend: {
            labels: {
              generateLabels: function(chart) {
                let labels = Chart.defaults.plugins.legend.labels.generateLabels(chart);
                labels.forEach(label => label.datasetIndex < graph.userDatasets.length ? label.fillStyle = curvesColors[label.datasetIndex].colorLight : null);
                return labels;
              },
              filter: (item, chartData) => !tiersColor.some(t => t.name === item.text),
              sort: (a, b, chartData) =>  chartData.datasets.find(d => d.label === a.text).defaultOrder - chartData.datasets.find(d => d.label === b.text).defaultOrder,
              usePointStyle: true,
              pointStyle: 'rectRounded'
            },
            onHover: (event, legendItem, legend) => {
              event.native.target.style.cursor = 'pointer';
            },
            onLeave: (event, legendItem, legend) => {
              event.native.target.style.cursor = 'default';
            },
            onClick: (event, legendItem, legend) => {
              let summoner_graph = summonersInfo[legendItem.text];
              const index = legendItem.datasetIndex;
              const ci = legend.chart;
              
              // Base on click action, need because overdrive
              if (ci.isDatasetVisible(index)) {
                legendItem.hidden = true;
                summoner_graph.hidden = true;
              } else {
                legendItem.hidden = false;
                summoner_graph.hidden = false;
              }
              
              graph.userDatasets.forEach(dataset => {
                if(dataset.label === legendItem.text) {
                  dataset.hidden = ci.isDatasetVisible(index);
                }
              });
              
              sessions.forEach(s => {
                if(s.summoners.includes(legendItem.text)) {
                  if(legendItem.hidden)
                    s.notHiddenSummoners.splice(s.notHiddenSummoners.indexOf(legendItem.text), 1);
                  else
                    s.notHiddenSummoners.push(legendItem.text);
                }
              });
              showVsFighter();
              setBounds(graph);
              
              let curvesHiddenVisibility = localStorage.getItem("curves-hidden-visibility");
              let newCurvesHiddenVisibility = curvesHiddenVisibility ? {...JSON.parse(curvesHiddenVisibility), [legendItem.text]: legendItem.hidden} : {[legendItem.text]: legendItem.hidden};
              localStorage.setItem("curves-hidden-visibility", JSON.stringify(newCurvesHiddenVisibility));
            }
          },
          tooltip: {
            enabled: false,
            external: (context) => {
              let tooltipEl = document.getElementById('chartjs-tooltip');

              if (!tooltipEl) {
                tooltipEl = document.createElement('div');
                tooltipEl.id = 'chartjs-tooltip';
                document.body.appendChild(tooltipEl);
              }

              // Hide if no tooltip
              const tooltipModel = context.tooltip;
              if (tooltipModel.opacity === 0) {
                tooltipEl.style.opacity = 0;
                return;
              }

              // Set Text
              if (tooltipModel.body) {
                const tooltipName = tooltipModel.dataPoints[0].raw.name;
                const date = new Date(tooltipModel.dataPoints[0].raw.timestamp * 1000);
                const tooltipOutcome = tooltipModel.dataPoints[0].raw.outcome;
                
                const tooltipChampion = tooltipModel.dataPoints[0].raw.character;
                const tooltipChampionId = tooltipModel.dataPoints[0].raw.characterId;
                const tooltipLane = tooltipModel.dataPoints[0].raw.battleInputType;
                let tooltipTier = null;
                let tooltipSymbol = null;
                let tooltipDivision = null;
                let tooltipLp = '?';
                let tooltipLpDiff = '';
                const tooltipVsLane = tooltipModel.dataPoints[0].raw.vsBattleInputType;
                let tooltipVsTier = null;
                let tooltipVsSymbol = null;
                let tooltipVsDivision = null;
                let tooltipVsLp = '?';
                if(graph.type === 'lp' && tooltipModel.dataPoints[0].raw.newLp) {
                  tooltipTier = tooltipModel.dataPoints[0].raw.newTier;
                  tooltipSymbol = tooltipModel.dataPoints[0].raw.newSymbol;
                  tooltipDivision = tooltipModel.dataPoints[0].raw.newDivision;
                  tooltipLp = tooltipModel.dataPoints[0].raw.newLp + ' LP';
                  tooltipLpDiff = tooltipModel.dataPoints[0].raw.lpDiff;
                  
                  tooltipVsTier = tooltipModel.dataPoints[0].raw.vsTier;
                  tooltipVsSymbol = tooltipModel.dataPoints[0].raw.vsSymbol;
                  tooltipVsDivision = tooltipModel.dataPoints[0].raw.vsDivision;
                  tooltipVsLp = tooltipModel.dataPoints[0].raw.vsLp + ' LP';
                } else if(graph.type === 'mr' && tooltipModel.dataPoints[0].raw.newMrLp) {
                  tooltipTier = tooltipModel.dataPoints[0].raw.newMrTier;
                  tooltipSymbol = tooltipModel.dataPoints[0].raw.newMrSymbol;
                  tooltipDivision = tooltipModel.dataPoints[0].raw.newMrDivision;
                  tooltipLp = tooltipModel.dataPoints[0].raw.newMrLp + ' MR';
                  tooltipLpDiff = tooltipModel.dataPoints[0].raw.mrLpDiff;
                  
                  tooltipVsTier = tooltipModel.dataPoints[0].raw.vsMrTier;
                  tooltipVsSymbol = tooltipModel.dataPoints[0].raw.vsMrSymbol;
                  tooltipVsDivision = tooltipModel.dataPoints[0].raw.vsMrDivision;
                  tooltipVsLp = tooltipModel.dataPoints[0].raw.vsMrLp + ' MR';
                }
                
                const tooltipVsChampion = tooltipModel.dataPoints[0].raw.vsCharacter;
                const tooltipVsChampionId = tooltipModel.dataPoints[0].raw.vsCharacterId;
                
                
                let bgColor = 'bg-[#323232cc]';
                let borderColor = 'border-[#5c5c5c]';
                if(tooltipOutcome === 1) {
                  bgColor = 'bg-[#30324bcc]';
                  borderColor = 'border-[#5260e3]';
                  tooltipLpDiff = `(+${tooltipLpDiff})`;
                } else if(tooltipOutcome === 0) {
                  bgColor = 'bg-[#4c3232cc]';
                  borderColor = 'border-[#e85f5f]';
                  tooltipLpDiff = tooltipLpDiff === 0 ? `(-${tooltipLpDiff})` : `(${tooltipLpDiff})`;
                }
                
                const tooltipR = tooltipModel.dataPoints[0].raw.rounds;
                let TooltipRounds = '';
                for(let i = 0; i < tooltipR.length; i++) {
                  TooltipRounds += `<img class="h-[15px]${i > 0 ? ' ml-[-6px]' : ''}" src="assets/outcomes/icon_result${tooltipR[i]}_l.png">`;
                }
                const tooltipVsR = tooltipModel.dataPoints[0].raw.vsRounds;
                let TooltipVsRounds = '';
                for(let i = 0; i < tooltipVsR.length; i++) {
                  TooltipVsRounds += `<img class="h-[15px]${i > 0 ? ' ml-[-6px]' : ''}" src="assets/outcomes/icon_result${tooltipVsR[i]}_r.png">`;
                }
                
                let displayedLp = `
                  <div class="mr-[20px] ${textColors[tooltipTier?.toLowerCase()]}"><span>${tooltipSymbol || ''}${tooltipDivision || ''}</span> ${tooltipLp} ${tooltipLp === '?' ? '' : tooltipLpDiff}</div>
                `;
                let displayChampion = `
                  <img class="h-[20px] max-w-none" src="assets/characters/character_${tooltipChampionId}_l.png" alt="${tooltipChampion}" />
                  <img class="h-[17px] ml-[2px] rounded-[4px] max-w-none" src="assets/icon_controltype${tooltipLane}.png" />
                `;
                
                let displayedVsLp = `
                  <div class="mr-[20px] ${textColors[tooltipVsTier?.toLowerCase()]}"><span>${tooltipVsSymbol || ''}${tooltipVsDivision || ''}</span> ${tooltipVsLp}</div>
                `;
                let displayVsChampion = `
                  <img class="h-[20px] max-w-none" src="assets/characters/character_${tooltipVsChampionId}_r.png" alt="${tooltipVsChampion}" />
                  <img class="h-[17px] ml-[2px] rounded-[4px] max-w-none" src="assets/icon_controltype${tooltipVsLane}.png" />
                `;
                
                tooltipEl.innerHTML = `
                  <div class="p-[6px] ${bgColor} border-[1px] ${borderColor} rounded-[4px] translate-x-[-50%] translate-y-[-100%] flex flex-col text-[13px]">
                    <div class="pb-[2px] text-[12px] text-[#999999]">${date.getHours()}:${date.getMinutes() < 10 ? '0' + date.getMinutes() : date.getMinutes()}, ${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}</div>
                    <div class="pb-[4px] flex flex-nowrap">${TooltipRounds}<div class="grow mx-[6px]"></div>${TooltipVsRounds}</div>
                    <div class="flex items-center px-[3px]">
                      ${displayedLp}
                      <div class="grow"></div>
                      ${displayChampion}
                    </div>
                    <div class="flex items-center px-[3px]">
                      ${displayedVsLp}
                      <div class="grow"></div>
                      ${displayVsChampion}
                    </div>
                  </div>
                `;
              }
              
              const position = context.chart.canvas.getBoundingClientRect();
              tooltipEl.style.opacity = 1;
              tooltipEl.style.position = 'absolute';
              tooltipEl.style.left = position.left + window.pageXOffset + tooltipModel.caretX + 'px';
              tooltipEl.style.top = position.top + window.pageYOffset + tooltipModel.caretY - 10 + (tooltipModel.caretY < 100 ? 130 : 0) + 'px';
              tooltipEl.style.pointerEvents = 'none';
            },
          },
        },
      }
  });
};
