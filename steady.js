// Keeps a child in the game on a phone. While a child plays, the game fills the screen, which hides Android's Back, Home and Recents buttons,
// and Back does nothing. A web page cannot switch those buttons off: a swipe from the edge still shows them. The grown-up can pin the app for that.
const phone=/Android/.test(navigator.userAgent),DEPTH=3,full=()=>document.fullscreenElement,
// The installed game already opens in full screen (manifest.webmanifest). Asking again would only bring up Chrome's "To leave full screen" message.
filled=()=>matchMedia('(display-mode: fullscreen)').matches;
export const steady=playing=>{if(!phone)return;
// A few spare steps in the page history, so that pressing Back uses up a step and stays here. The next tap fills them up again.
// Browsers only count steps that follow a real tap.
const at=()=>history.state?.stay||0;
document.addEventListener('click',()=>{if(playing()){for(let i=at()+1;i<=DEPTH;i++)history.pushState({stay:i},'');if(!full()&&!filled())document.documentElement.requestFullscreen?.({navigationUI:'hide'}).catch(()=>{})}else if(full())document.exitFullscreen().catch(()=>{})});
// For a grown-up, Back leaves at once.
addEventListener('popstate',()=>{if(!playing()&&at())history.back()})};
// Small children rest another finger on the screen, slide a little or press for long. The browser then gives no click, and the button seems dead.
// So a finger that comes down and goes up on the same button counts as a tap when no click follows. Pages for grown-ups are left alone.
export const easyTap=playing=>{const down=new Map;let made=null;
const button=(t,x,y)=>{const b=(x===undefined?t:document.elementFromPoint(x,y))?.closest?.('button');return b&&!b.disabled?b:null};
document.addEventListener('touchstart',e=>{if(playing())for(const t of e.changedTouches){const b=button(t.target);if(b)down.set(t.identifier,{b,x:t.clientX,y:t.clientY,at:Date.now(),top:scrollY})}},{capture:true,passive:true});
// A click that comes late, after the tap was already made here, is left out.
document.addEventListener('click',e=>{const b=e.target.closest?.('button');if(!b||!e.isTrusted)return;if(made&&made.b===b&&Date.now()-made.at<500){made=null;e.stopImmediatePropagation();e.preventDefault();return}b.lastTap=Date.now()},true);
document.addEventListener('touchend',e=>{for(const t of e.changedTouches){const d=down.get(t.identifier);down.delete(t.identifier);if(!d||Date.now()-d.at>2000||Math.hypot(t.clientX-d.x,t.clientY-d.y)>30||Math.abs(scrollY-d.top)>4||button(null,t.clientX,t.clientY)!==d.b)continue;
const end=Date.now();setTimeout(()=>{if(button(null,t.clientX,t.clientY)!==d.b||(d.b.lastTap||0)>=end-20)return;made={b:d.b,at:Date.now()};d.b.click()},120)}},{capture:true,passive:true});
document.addEventListener('touchcancel',e=>{for(const t of e.changedTouches)down.delete(t.identifier)},{capture:true,passive:true})};
