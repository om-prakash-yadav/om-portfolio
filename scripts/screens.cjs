const {chromium}=require("playwright");
(async()=>{
const browser=await chromium.launch({channel:"chrome"});
try{
for(const [name,url] of [["cube","https://cube-pi.vercel.app/"],["resume","https://resumake-one.vercel.app/"]]){
const page=await browser.newPage({viewport:{width:1440,height:900}});
await page.goto(url,{waitUntil:"domcontentloaded"});
await page.waitForTimeout(4200);
console.log(name,await page.title(),(await page.locator("body").innerText()).slice(0,800));
console.log(await page.locator("a").evaluateAll(links=>links.slice(0,12).map(a=>[a.textContent,a.href])));
const snap=async id=>{let img=await page.screenshot({type:"jpeg",quality:93});console.log("MEDIA-"+id+" "+img.toString("base64").match(/.{1,1024}/g).join("\nMEDIA-"+id+" "));};
await snap(name);
if(name==="cube"){await page.waitForTimeout(3200);await snap("cube2");}
await page.close();
}
}finally{await browser.close()}
})();