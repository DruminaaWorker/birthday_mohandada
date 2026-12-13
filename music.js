(function(){
  let audio=null,playing=false;
  function get(){
    if(!audio){audio=new Audio('audio/vintage.mp3');audio.loop=true;audio.volume=0;audio.preload='auto';}
    return audio;
  }
  function fade(to,ms,done){
    const a=get(),from=a.volume,t0=performance.now();
    const step=(now)=>{const p=Math.min(1,(now-t0)/ms);a.volume=from+(to-from)*p;if(p<1)requestAnimationFrame(step);else if(done)done();};
    requestAnimationFrame(step);
  }
  window.BdayMusic={
    toggle(){
      const a=get();
      playing=!playing;
      if(playing){a.play().catch(()=>{playing=false;});fade(0.8,1200);}
      else fade(0,500,()=>a.pause());
      return playing;
    },
    get playing(){return playing;}
  };
})();
