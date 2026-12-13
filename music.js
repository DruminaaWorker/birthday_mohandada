(function(){
  let audio=null,playing=false,fadeId=0,startTimer=null;
  function get(){
    if(!audio){audio=new Audio('audio/vintage.mp3');audio.loop=true;audio.volume=0;audio.preload='auto';}
    return audio;
  }
  function set(v){playing=v;if(window.BdayMusic.onchange)window.BdayMusic.onchange(v);}
  // iOS ignores audio.volume, so the fade only smooths things on desktop/Android; muted handles silence everywhere
  function fade(to,ms,done){
    const a=get(),from=a.volume,t0=performance.now(),id=++fadeId;
    const step=(now)=>{if(id!==fadeId)return;const p=Math.min(1,(now-t0)/ms);a.volume=from+(to-from)*p;if(p<1)requestAnimationFrame(step);else if(done)done();};
    requestAnimationFrame(step);
  }
  function play(a){
    a.play().catch(()=>set(false));
  }
  window.BdayMusic={
    onchange:null,
    // call from inside a tap: browsers only allow sound that starts from a user gesture,
    // so start it muted now and unmute after the delay
    startAfter(ms){
      const a=get();
      if(playing)return true;
      a.muted=true;a.volume=0;play(a);
      clearTimeout(startTimer);
      startTimer=setTimeout(()=>{if(!playing)return;a.currentTime=0;a.muted=false;fade(0.8,1200);},ms);
      set(true);
      return true;
    },
    toggle(){
      const a=get();
      clearTimeout(startTimer);
      if(!playing){a.muted=false;play(a);fade(0.8,1200);set(true);}
      else{set(false);fade(0,500,()=>a.pause());}
      return playing;
    },
    get playing(){return playing;}
  };
})();
