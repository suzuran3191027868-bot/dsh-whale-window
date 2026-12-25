const fs=require("fs");
const get = p=>fs.readFileSync(__dirname+"/"+p,"utf8");
const put = (p,s)=>fs.writeFileSync(__dirname+"/"+p,s);
const bundle = ["dawn","day","sunset","night","mini"].map(n=>"--ww-"+n+':url("data:image/webp;base64,'+fs.readFileSync(__dirname+"/../whale-window/art/"+n+".webp").toString("base64")+'");').join("\n");
const css=get("src/window.css").replace("body[data-whale-window] {","body[data-whale-window] {\n"+bundle)+'\n'+get('src/indicator.css');
const motion=["clock","eyes","portrait","indicator","stage"].map(k=>get('motion/'+k+'.js')).join('\n');
put("../whale-window/lib/client.js",get("src/client.in.js")
  .replace("/* __MOTION__ */",()=>motion)
  .replace("__BUNDLED_CSS__",()=>JSON.stringify(css)));
