const http=require("http"),fs=require("fs");const ls=d=>{try{return fs.readdirSync(d).join(",")}catch(e){return e.code}};
http.createServer((q,r)=>r.end("yb-a456 app. a-pub: "+ls("a-pub")+" | z-priv: "+ls("z-priv")+"\n")).listen(process.env.PORT||3000,"0.0.0.0")
