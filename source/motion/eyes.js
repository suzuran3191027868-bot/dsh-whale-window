// Local X points to the temple on each side. The lashes follow a cubic lid,
// with a small counter-motion of the lower lid. The actual painted iris stays put.
function makeLids(c,scene,image) {
  const [skin,cheek,shadow,lash,tip,edge,hairL,hairR]=({
    day:['#ffedf2','#ffe5e9','#eebfc9','#473454','#63476d','#6a5682','#a0a9e5','#919fe6'],
    dawn:['#ffdfec','#ffd3e1','#e5aabc','#39224c','#5c375f','#704e80','#9a93dd','#8995dc'],
    sunset:['#ffdcd9','#ffc7c5','#de949d','#391b3c','#5b304a','#654679','#9382d4','#8080d3'],
    night:['#efcdda','#efc1cd','#cf8ba7','#241437','#482c5a','#453c78','#8286d0','#7276c7']
  })[scene];
  function paint(side,k) {
    c.save();c.scale(side,1);
    const left=side<0;
    const fill=(path,color)=>{c.fillStyle=color;c.fill(new Path2D(path))};
    const mix=(a,b)=>a+(b-a)*k;
    const y0=mix(left?-4:-5,10),y1=mix(left?-26:-21,21);
    const y2=mix(left?-22:-19,24),y3=mix(left?0:6,10);
    const x0=left?31:27,x3=left?92:91;
    const rim='M'+x0+' '+y0+' C45 '+y1+' 75 '+y2+' '+x3+' '+y3;
    const plate=left?
      'M28 -2 Q31 -9 37 -13 L42 -23 Q59 -34 83 -24 L96 -15 Q103 -2 93 16 Q89 26 59 25 Q33 25 28 -2Z':
      'M25 -4 Q32 -24 56 -26 Q66 -27 77 -18 L95 -7 Q99 6 88 21 Q79 30 42 24 Q30 21 25 -4Z';
    const blush=c.createLinearGradient(0,-26,0,26);
    blush.addColorStop(0,skin);blush.addColorStop(.48,skin);blush.addColorStop(1,cheek);
    // Reconstruct the two tufts behind the outer lashes. Follow the different
    // partings on the two temples, preserving the bangs above the brow.
    fill(plate,blush);
    if(left){
      fill('M95 -21 Q103 3 92 20 Q108 3 114 -5 Q106 -4 95 -21Z',hairL);
      fill('M94 -24 Q104 -2 92 19 Q106 -2 94 -24Z',edge);
      fill('M49 -29 Q42 -12 30 -8 Q38 -14 41 -25Z',hairL);
      fill('M49 -29 Q41 -14 30 -8 Q43 -13 49 -29Z',edge);
      fill('M95 -17 Q90 -20 87 -23 L81 -23 L76 -14 L90 -7Z',blush);
    }else{
      fill('M65 -33 Q83 -12 94 -7 Q99 5 89 21 Q103 14 111 6 Q98 -1 95 -13Z',hairR);
      fill('M67 -33 Q80 -14 94 -7 Q99 6 89 21 Q101 9 96 -9 Q81 -16 67 -33Z',edge);
      fill('M86 -12 Q79 -8 68 -17 L69 -21Z M26 -11 Q31 -20 47 -24 L40 -16Z',blush);
    }
    // Use the original unscaled eye through the moving almond-shaped aperture.
    if(k<.99){
      const bottom=mix(left?24:26,20), l=mix(left?18:21,18);
      c.save();
      c.clip(new Path2D(rim+' Q94 '+l+' 75 '+mix(left?21:24,17)+' C47 '+bottom+' 33 '+mix(20,15)+' '+x0+' '+y0+'Z'));
      c.setTransform(1,0,0,1,0,0);c.drawImage(image,902,307,257,154,902,307,257,154);c.restore();
    }
    c.save();c.globalAlpha=.68*k;
    fill('M32 '+(y0-5)+' Q55 '+(y1-11)+' 87 '+(y3-8)+' Q57 '+(y1-9)+' 32 '+(y0-5),shadow);
    c.restore();
    const h=mix(9,4.6),wing=mix(108,101);
    const ink=c.createLinearGradient(42,0,98,0);ink.addColorStop(0,lash);ink.addColorStop(1,tip);
    fill(rim+' Q94 '+(y3+5-5*k)+' 87 '+(y3+10-8*k)+' Q95 '+(y3+3)+' '+wing+' '+(y3-4)+
      ' Q99 '+(y3-4)+' '+x3+' '+(y3-h*.79)+' C75 '+(y2-h)+' 45 '+(y1-h)+' '+x0+' '+y0+'Z',ink);
    const offset=mix(-9,1);
    fill('M79 '+(y3+offset)+' Q87 '+(y3+offset-2)+' 95 '+(y3+offset-8)+' Q91 '+(y3+offset-2)+' 86 '+(y3+offset+1)+'Z',ink);
    c.restore();
  }
  return k=>{
    c.save();c.translate(1032,386);c.rotate(-.381);
    paint(-1,k);paint(1,k);c.restore();
  };
}
