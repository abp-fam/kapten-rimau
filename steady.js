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
