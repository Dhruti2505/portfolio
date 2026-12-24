export const THEME_KEY = "theme";

// Runs before first paint so a saved dark theme never flashes light.
export const themeScript = `try{if(localStorage.getItem("${THEME_KEY}")==="dark")document.documentElement.dataset.theme="dark"}catch(e){}`;
