const sharp=require(require('module').createRequire('C:/Users/khad6/site2/streamgrid/package.json').resolve('sharp'));
(async()=>{
  const src='C:/Users/khad6/site2/streamgrid/assets-ref/brand-logo.png';
  // keep only the "Omni" wordmark (top part), drop the small IPTV line
  const word=await sharp(src).extract({left:0,top:0,width:212,height:84}).trim().png().toBuffer();
  for (const [size,out] of [[32,'favicon-32.png'],[180,'apple-touch-icon.png'],[512,'favicon-512.png']]) {
    const pad=Math.round(size*0.1), inner=size-2*pad;
    const logo=await sharp(word).resize(inner,inner,{fit:'contain',background:{r:0,g:0,b:0,alpha:0}}).toBuffer();
    const r=Math.round(size*0.22);
    const bg=Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${r}" fill="#fff"/></svg>`);
    await sharp(bg).composite([{input:logo,gravity:'center'}]).png().toFile('C:/Users/khad6/site2/streamgrid/public/'+out);
  }
  console.log((await sharp(word).metadata()).width,(await sharp(word).metadata()).height);
})();
