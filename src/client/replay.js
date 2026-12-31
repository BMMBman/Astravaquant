import { chartTraces } from "../data/compound-traces.js";
import { liveMarkets } from "./live-markets.js";

// Compound Capital reference views. Screen coordinates never enter the research APIs.
// Reference coordinates stay in the source chart's coordinate system.
// The axes and signal annotations are separate so they stay sharp on small screens.
(() => {
  const view = document.getElementById('system-view');
  const chart = view.querySelector('.replay-frame');
  const daily = view.querySelector('.trend-live');
  const credit = view.querySelector('.replay-credit');
  const player = document.querySelector('.desk-player');
  const back = view.querySelector('[data-return-live]');
  const market = daily.querySelector('.tradingview-widget-container');
  daily.addEventListener('show-market', event => mountMarket(event.detail));
  function mountMarket(id = 'sniper1d') {
    const container = daily.querySelector('.tradingview-widget-container');
    const feed = liveMarkets[id] || liveMarkets.sniper1d;
    if (container.dataset.symbol === feed.symbol && container.dataset.interval === feed.interval && container.querySelector('script,iframe')) return;
    container.dataset.symbol = feed.symbol;
    container.dataset.interval = feed.interval;
    container.querySelectorAll('script,iframe,style,.tradingview-widget-container__widget').forEach(node => node.remove());
    const widget = document.createElement('div');
    widget.className = 'tradingview-widget-container__widget';
    container.prepend(widget);
    const credit = container.querySelector('.tradingview-widget-copyright a');
    credit.href = feed.url;
    credit.textContent = feed.label + ' on TradingView ↗';
    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js';
    script.async = true;
    script.textContent = JSON.stringify({
      autosize:true, symbol:feed.symbol, interval:feed.interval, timezone:'Etc/UTC',
      theme:'dark', style:'1', locale:'en', backgroundColor:'#0e1623', gridColor:'rgba(120,160,210,0.08)',
      allow_symbol_change:false, hide_side_toolbar:true, hide_top_toolbar:true,
      hide_volume:true, withdateranges:true, save_image:false
    });
    script.onerror = () => {
      widget.textContent = 'Chart unavailable. Open this market on TradingView below.';
      script.remove();
    };
    container.append(script);
  }
  const tabs = [...document.querySelectorAll('.system-tabs button')];
  const scrub = document.getElementById('scrub-chart');
  const play = document.getElementById('play-chart');
  const state = document.getElementById('play-state');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const path = points => 'M' + points.map(p => p.join(',')).join('L');
  const svg = (box, content) => '<svg aria-hidden="true" viewBox="' + box +
    '" preserveAspectRatio="none">' + content + '</svg>';
  const dates = items => '<div class="dates">' + items.map(v => '<span>' + v + '</span>').join('') + '</div>';
  function axis(start, end, items) {
    return items.map(([y,text]) => '<span class="tick" style="top:' +
      (y-start)/(end-start)*100 + '%">' + text + '</span>').join('');
  }
  function candlesticks(valuation) {
    const {cloud,sticks} = valuation ? chartTraces.valuation : chartTraces.trend;
    const width = cloud.at(-1)[0];
    const [top,bottom] = valuation ? [5,420] : [0,600];
    const switches = valuation ?
      [[92,298],[261,125],[351,152],[496,76],[927,281],[1016,176]] :
      [[71,92],[315,274],[437,206],[716,333],[883,148]];
    let long = !valuation, cut = 0, bands = '', tags = '';
    for (const [x,y] of [...switches,[width]]) {
      const next = cloud.findIndex(p => p[0] >= x);
      const part = cloud.slice(cut,next+1);
      const edge = i => part.map(p => [p[0],p[i]]);
      const band = path([...edge(1),...edge(2).reverse()]) + 'Z';
      const mid = path(part.map(([x,a,b]) => [x,(a+b)/2]));
      bands += '<g class="' + (long ? 'aqua' : 'amber') + '"><path class="band" d="' +
        band + '"/><path class="mid" d="' + mid + '"/></g>';
      cut = next;
      long = !long;
      if (y) tags += '<span class="signal ' + (long ? 'aqua' : 'amber') +
        '" style="left:' + x/width*100 + '%;top:' + (y-top)/(bottom-top)*100 +
        '%">' + (long ? 'Risk-on' : 'Risk-off') + '</span>';
    }
    const ink = ['','','',''];
    for(const [x,a,b,u,v,c] of sticks) {
      ink[3] += 'M'+x+','+u+'V'+v;
      ink[c] += 'M'+x+','+a+'v'+Math.max(1,b-a);
    }
    const candles = [3,0,1,2].map(i => '<path class="ink i'+i+'" d="'+ink[i]+'"/>').join('');
    const ticks = valuation ? [[69,'120k'],[150,'92k'],[268,'62.5k'],[360,'46.5k']] :
      [[71,'3.0T'],[160,'2.6T'],[237,'2.2T'],[329,'1.86T'],[408,'1.6T'],[491,'1.37T'],[560,'1.2T']];
    return '<div class="screen price-screen">' + axis(top,bottom,ticks) +
      '<div class="drawing">' + svg('0 '+top+' '+width+' '+(bottom-top), bands+candles) + tags + '</div></div>';
  }
  function oscillator() {
    const curve = path(chartTraces.valuation.score);
    const gradient = '<defs><linearGradient id="zones" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="490" y2="603">' +
      ['#ef5949','#d7a734','#29b77f','#00a5d6'].map((c,i) =>
        '<stop offset="'+i/3+'" stop-color="'+c+'"/>').join('') + '</linearGradient></defs>';
    return '<div class="screen score-screen">' + axis(466,630,[[506,'+2'],[548,'0'],[590,'−2']]) +
      '<div class="drawing">' + svg('0 466 1075 164',gradient +
        '<path d="'+curve+'" fill="none" stroke="url(#zones)" stroke-linecap="round" stroke-width="2.8" stroke-dasharray="2 5" vector-effect="non-scaling-stroke"/>') +
        '</div></div>';
  }
  function priceView(value) {
    const title = value ? 'Bitcoin / U.S. dollar' : 'Crypto market cap';
    const symbol = value ? 'BTCUSD &nbsp; / &nbsp; 6D' : 'Excluding stablecoins &nbsp; / &nbsp; 1D';
    const caption = value ? 'Compare Bitcoin’s price with its valuation score. The dotted line moves through four bands, from the highest valuations to the lowest.' :
      'Compound Capital historical reference. Teal marks risk-on periods and amber marks risk-off periods.';
    const link = value ? 'valuation.html' : 'models.html?model=sniper1d';
    return '<div class="graph"><div class="graph-head"><div><h3>'+title+'</h3><span>'+symbol+
      '</span></div><b>'+(value?'$46,514':'$1.37T')+'</b></div><div class="tracks">' +
      candlesticks(value) + (value?oscillator():'') + '</div>' +
      dates(value?['Aug ’24','Jan ’25','Jul ’25','Jan ’26','Jul ’26','Dec ’26']:['Jan','Mar','May','Jul','Sep','Nov','Dec']) +
      '<div class="replay-note"><span>'+caption+'</span><a href="'+link+'">Open model ↗</a></div></div>';
  }

  let frame, position = 1, running = false, tracks, labels;
  function move(p) {
    position = p;
    tracks.style.setProperty('--progress', p*100+'%');
    tracks.classList.toggle('complete',p===1);
    labels.forEach(el => el.classList.toggle('shown',parseFloat(el.style.left) <= p*100));
    scrub.value = Math.round(1000*p);
    scrub.style.setProperty('--played',p*100+'%');
    scrub.setAttribute('aria-valuetext',Math.round(100*p)+'%');
  }
  function playback(on) {
    cancelAnimationFrame(frame);
    running = on;
    if(on && position===1) move(0);
    state.textContent = on ? 'Pause' : position===1 ? 'Replay' : 'Play';
    play.title = state.textContent+' chart';
    play.setAttribute('aria-label',play.title);
    play.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+
      (on ? 'M8 5v14M16 5v14' : position===1 ? 'M3 4v6h6M3 10a9 9 0 1 1 2 8' : 'M6 4l13 8-13 8z')+'"/></svg>';
    if(!on) return;
    let last = performance.now();
    function advance(now) {
      move(Math.min(1,position+Math.max(0,now-last)/5800));
      last = now;
      if(position<1) frame=requestAnimationFrame(advance);
      else playback(false);
    }
    frame = requestAnimationFrame(advance);
  }
  let active = 0;
  function choose(i, animate, reference = false) {
    active = i;
    view.querySelectorAll('[data-panel]').forEach(panel=>{
      panel.hidden = reference || Number(panel.dataset.panel)!==i;
    });
    tabs.forEach((tab,j) => {
      tab.setAttribute('aria-selected',i===j);
      tab.tabIndex = i===j ? 0 : -1;
    });
    view.setAttribute('aria-labelledby',tabs[i].id);
    const live = i === 0 && !reference;
    daily.hidden = !live;
    chart.hidden = credit.hidden = player.hidden = !reference;
    back.hidden = !reference;
    back.textContent = ['Return to strategies','Return to BTC + Z-score','Return to current pairs'][i]+' ↗';
    if (!reference) {
      cancelAnimationFrame(frame);
      running = false;
        if (live && !market.hidden) daily.dispatchEvent(new CustomEvent('show-market',{detail:daily.dataset.model || 'sniper1d'}));
      return;
    }
    chart.innerHTML = priceView(i===1);
    tracks = view.querySelector('.tracks');
    // Keep the rest of the chart faintly visible while the replay advances.
    tracks.querySelectorAll('.drawing svg').forEach(original => {
      const outline = original.cloneNode(true);
      outline.querySelector('defs')?.remove();
      outline.classList.add('underlay');
      original.parentElement.before(outline);
    });
    labels = [...view.querySelectorAll('.signal')];
    move(1);
    playback(animate && !motion.matches);
  }
  tabs.forEach((tab,i) => {
    tab.addEventListener('click',()=>choose(i,true));
    tab.addEventListener('keydown', e => {
      const target = {ArrowLeft:(i+2)%3, ArrowRight:(i+1)%3, Home:0, End:2}[e.key];
      if(target===undefined) return;
      e.preventDefault();
      tabs[target].focus();
      choose(target,true);
    });
  });
  scrub.addEventListener('input',()=>{move(scrub.value/1000);playback(false);});
  play.addEventListener('click',()=>playback(!running));
  motion.addEventListener('change',()=>{if (!chart.hidden) {move(1);playback(false);}});
  view.querySelectorAll('[data-reference]').forEach(button=>{
    button.onclick = () => { choose(active,true,true); back.focus(); };
  });
  back.onclick = () => { choose(active,false); tabs[active].focus(); };
  choose(location.hash === '#selection' ? 2 : location.hash === '#value' ? 1 : 0,false);
  document.querySelector('[data-expand-chart]').addEventListener('click', () => {
    const frame = document.querySelector('.aq-replay');
    if (document.fullscreenElement) document.exitFullscreen();
    else if (frame.requestFullscreen) frame.requestFullscreen();
    else frame.classList.toggle('expanded');
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') document.querySelector('.aq-replay').classList.remove('expanded');
  });
})();
