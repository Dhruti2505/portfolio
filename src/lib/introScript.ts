export const SEEN_KEY = "intro-seen";

// Runs before first paint so returning, deep-linked and reduced-motion visitors never see the intro.
export const introScript = `(function(){var seen=false;try{seen=sessionStorage.getItem("${SEEN_KEY}")==="1"}catch(e){}
document.documentElement.dataset.intro=seen||location.hash||matchMedia("(prefers-reduced-motion: reduce)").matches?"skip":"play"})()`;
