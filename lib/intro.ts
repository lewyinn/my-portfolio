export const INTRO_KEY = "intro-seen";

export const introScript = `try{if(sessionStorage.getItem("${INTRO_KEY}")==="1")document.documentElement.dataset.intro="seen"}catch(e){}`;
