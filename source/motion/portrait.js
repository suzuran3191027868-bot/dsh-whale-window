// Native art coordinates. Each pose uses independent rigid parts with a joint at
// the attachment point. No scaling of the face, irises or porcelain bowl.
function makePortrait(canvas, image, scene) {
  const W=1536,H=1024;
  if(image.naturalWidth!==W || image.naturalHeight!==H)throw new Error('Unexpected window dimensions');
  canvas.width=W;canvas.height=H;
  const c=canvas.getContext('2d',{alpha:false});
  const sheet=(w,h)=>{
    const layer=document.createElement('canvas');
    layer.width=w;layer.height=h;return layer;
  };
  const base=sheet(W,H);
  base.getContext('2d',{alpha:false}).drawImage(image,0,0);
  c.drawImage(base,0,0);
  // Feather only the attachment boundaries once. Store close cropped parts.
  function part(x,y,w,h,ox,oy,path,feather){
    const layer=sheet(w,h),d=layer.getContext('2d');
    d.save();d.translate(-x,-y);d.filter='blur('+feather+'px)';
    d.fill(new Path2D(path));d.restore();
    d.globalCompositeOperation='source-in';d.drawImage(base,-x,-y);
    return (dx,dy,turn=0)=>{
      c.save();c.translate(ox+dx,oy+dy);if(turn)c.rotate(turn);
      c.drawImage(layer,x-ox,y-oy);c.restore();
    };
  }
  // Shoulder girdle, separate sleeves and a locked two-hand grip on the bowl.
  const collar=part(852,444,402,316,1074,713,
    'M911 505 Q936 453 982 487 Q1058 509 1139 472 Q1234 451 1236 557 L1198 692 Q1109 735 939 710 Q876 636 911 505Z',7);
  const leftArm=part(811,442,245,388,967,775,
    'M919 478 Q946 453 979 504 L1009 627 L1030 718 Q984 845 896 789 Q847 734 887 684 Q834 649 873 584 Q867 546 893 511Z',6);
  const rightArm=part(1058,440,254,413,1153,776,
    'M1135 484 Q1186 450 1234 479 Q1276 488 1281 559 L1291 663 L1235 706 Q1238 790 1194 818 Q1127 838 1076 723 L1103 622Z',6);
  const hands=part(867,488,325,289,1022,672,
    'M921 557 L992 514 L1093 530 Q1121 564 1129 640 L1160 677 L1119 739 L1036 702 L967 743 L895 674 L917 603Z',5);
  // Long locks swing at their roots. The lowest tips lag behind the outer wave.
  const back=part(484,480,419,316,878,483,
    'M870 505 Q831 538 778 531 Q705 468 638 498 Q603 493 582 544 Q488 565 500 670 L545 748 L625 738 Q730 692 837 654Z',5);
  const ends=part(518,564,402,265,882,564,
    'M548 641 Q609 607 707 590 L841 607 L896 663 L855 682 Q802 672 807 740 L781 817 L706 817 L622 805 L598 762 Q528 747 548 641Z',5);
  const strand=part(600,390,241,181,820,500,
    'M814 467 Q755 504 724 451 Q686 405 650 432 Q623 450 640 489 Q680 512 687 475 Q699 480 729 503 Q768 532 814 508Z',4);
  const curl=part(754,92,228,183,963,191,
    'M967 191 Q944 87 844 112 Q754 147 774 249 Q796 264 849 246 L812 202 Q834 146 891 154 Q941 158 967 191Z',3);
  const ribbon=part(735,223,155,202,858,244,
    'M849 247 L858 269 Q834 276 803 348 Q789 386 816 393 L790 403 Q757 374 813 290Z',3);
  const braid=part(1080,508,146,211,1150,533,
    'M1138 527 Q1223 571 1186 646 L1137 695 L1101 679 Q1150 638 1140 597 L1110 560Z',4);
  const lids=makeLids(c,scene,base);
  let wasBlink=false,wasMoving=false;
  function restore(x,y,w,h){c.drawImage(base,x,y,w,h,x,y,w,h)}
  return p=>{
    const b=p.breath, wind=p.breeze;
    // Restore only the working rectangles. The sky, horizon, window, flowers
    // and stationary parts of the face never participate in a camera movement.
    const moving=!!(b||wind(0)||wind(1));
    if(moving||wasMoving){
      restore(748,87,245,188);
      restore(730,221,164,213);
      restore(591,380,254,193);
      restore(471,438,853,421);
    }
    if(wasBlink||p.blink>0)restore(909,301,247,161);
    if(moving){
      back(-1.55*wind(.5),-.55*b,.010*wind(.72));
      ends(-1.25*wind(1.17),-.4*b,.014*wind(1.28));
      strand(-.75*wind(.68),-.42*b,.022*wind(.85));
      ribbon(-.41*wind(.49),0,.013*wind(.56));
      curl(0,0,.023*wind(.2));
      // Upward rib movement with a small outward clavicle rotation. The
      // forearms lag slightly and the prop stays level.
      collar(0,-2.72*b);
      leftArm(-.48*b,-1.48*b,-.0047*b);
      rightArm(.48*b,-1.48*b,.0047*b);
      braid(.3*b,-1.96*b,-.013*wind(.4));
      hands(-.14*b,-1.78*b);
    }
    if(p.blink>.005)lids(p.blink);
    wasBlink=p.blink>0;wasMoving=moving;
  };
}
