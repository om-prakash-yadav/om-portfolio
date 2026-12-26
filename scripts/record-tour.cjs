const {chromium} = require("playwright");
const {execFileSync} = require("node:child_process");
const fs = require("node:fs");
const pause = ms => new Promise(resolve => setTimeout(resolve,ms));
async function record(browser,scene,label) {
  const page = await browser.newPage({viewport:{width:1280,height:960}});
  await page.goto("https://devclip-two.vercel.app/#"+(scene==="paste"?"paste":"ai"),{waitUntil:"domcontentloaded"});
  const replay=page.getByRole("button",{name:"Replay "+label,exact:true});
  await replay.scrollIntoViewIfNeeded();
  const frame=page.locator('iframe[src*="scene='+scene+'"]');
  await frame.waitFor();
  await frame.scrollIntoViewIfNeeded();
  await pause(2000);
  await replay.click();
  await frame.evaluate(el=>el.scrollIntoView({block:"center",behavior:"instant"}));
  await pause(350);
  const clip=await frame.boundingBox();
  if(!clip || clip.width<600 || clip.height<300) throw Error("Demo not visible");
  const dir=fs.mkdtempSync("/tmp/devclip-");
  const start=Date.now();
  let count=0;
  do {
    await page.screenshot({clip,type:"jpeg",quality:93,path:dir+"/"+count+++".jpg"});
    await pause(Math.max(0,start+count*80-Date.now()));
  } while(Date.now()-start<12500);
  const fps=count*1000/(Date.now()-start);
  console.log(scene,clip,fps);
  await page.close();
  for(const i of [0,Math.floor(count/2),count-1]){
    const thumbnail=execFileSync("/tmp/recorder/node_modules/@ffmpeg-installer/linux-x64/ffmpeg",["-loglevel","error","-i",dir+"/"+i+".jpg","-vf","scale=380:-2","-f","image2pipe","-vcodec","mjpeg","-"]);
    console.log("FRAME-"+scene+" "+thumbnail.toString("base64"));
  }
  execFileSync("/tmp/recorder/node_modules/@ffmpeg-installer/linux-x64/ffmpeg",["-loglevel","error","-y","-framerate",String(fps),"-i",dir+"/%d.jpg","-vf","pad=ceil(iw/2)*2:ceil(ih/2)*2","-c:v","libx264","-crf","19","-pix_fmt","yuv420p","-movflags","+faststart","public/devclip-"+scene+".mp4"]);
}
(async()=>{
  const browser=await chromium.launch({channel:"chrome"});
  try{
    await record(browser,"paste","Quick paste");
    await record(browser,"rewrite","Rewrite");
  }finally{await browser.close()}
})().catch(error=>{console.error(error);process.exitCode=1});
