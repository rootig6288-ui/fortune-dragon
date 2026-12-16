// Restored from the original Cocos module factory: GeneralAudio
(function(){
var v5=require;
var v6=module;
var v7=exports;

  'use strict';
  var Os=lf;
  var v8={
  }
  ;
  v8["value"]=!0x0;
  var v9={
  }
  ;
  v9["from"]=0x0;
  v9['to']=13.08125;
  v9["key"]="bgmFsIntro";
  var vv={
  }
  ;
  vv["from"]=0xe;
  vv['to']=16.348958;
  vv["key"]="dragonFly";
  var vK={
  }
  ;
  vK["from"]=0x11;
  vK['to']=23.7975;
  vK["key"]="fireworkBigwinEnd";
  var vD={
  }
  ;
  vD["from"]=0x18;
  vD['to']=24.950979;
  vD["key"]="fsSpin";
  var vm={
  }
  ;
  vm["from"]=0x19;
  vm['to']=26.4375;
  vm["key"]="infobarAfterBigwin";
  var vl={
  }
  ;
  vl["from"]=0x1b;
  vl['to']=27.552854;
  vl["key"]="luckFly";
  var vV={
  }
  ;
  vV["from"]=0x1c;
  vV['to']=28.958333;
  vV["key"]="luckReach";
  var vX={
  }
  ;
  vX["from"]=0x1d;
  vX['to']=30.220208;
  vX["key"]="multi1";
  var vA={
  }
  ;
  vA["from"]=0x1f;
  vA['to']=31.9395;
  vA["key"]="multi2";
  var vo={
  }
  ;
  vo["from"]=0x20;
  vo['to']=33.219771;
  vo["key"]="multi3";
  var vM={
  }
  ;
  vM["from"]=0x22;
  vM['to']=35.2145;
  vM["key"]="multiCombine1";
  var vs={
  }
  ;
  vs["from"]=0x24;
  vs['to']=37.2145;
  vs["key"]="multiCombine2";
  var vw={
  }
  ;
  vw["from"]=0x26;
  vw['to']=39.2145;
  vw["key"]="multiCombine3";
  var vQ={
  }
  ;
  vQ["from"]=0x28;
  vQ['to']=42.113;
  vQ["key"]="multiReach1";
  var vS={
  }
  ;
  vS["from"]=0x2b;
  vS['to']=45.265062;
  vS["key"]="multiReach2";
  var vf={
  }
  ;
  vf["from"]=0x2e;
  vf['to']=48.265062;
  vf["key"]="multiReach3";
  var vn={
  }
  ;
  vn["from"]=0x31;
  vn['to']=49.750042;
  vn["key"]="payoutLine";
  var vI={
  }
  ;
  vI["from"]=0x32;
  vI['to']=53.5;
  vI["key"]="prizeInfobarTotalwinMedwin";
  var vR={
  }
  ;
  vR["from"]=0x36;
  vR['to']=57.5;
  vR["key"]="prizeInfobarTotalwinMedwinOnly";
  var vZ={
  }
  ;
  vZ["from"]=0x3a;
  vZ['to']=58.13125;
  vZ["key"]="spinActiveLoop";
  var vH={
  }
  ;
  vH["from"]=0x3b;
  vH['to']=59.745833;
  vH["key"]="spinBtn";
  var vG={
  }
  ;
  vG["from"]=0x3c;
  vG['to']=60.698;
  vG["key"]="spinBtnHover";
  var vO={
  }
  ;
  vO["from"]=0x3d;
  vO['to']=62.009375;
  vO["key"]="spinReelStart";
  var vC={
  }
  ;
  vC["from"]=0x3f;
  vC['to']=63.144979;
  vC["key"]="spinStop";
  var vY={
  }
  ;
  vY["from"]=0x40;
  vY['to']=64.227604;
  vY["key"]="spinStopQuick";
  var vp={
  }
  ;
  vp["from"]=0x41;
  vp['to']=65.912979;
  vp["key"]="sureWinHover";
  var vN={
  }
  ;
  vN["from"]=0x42;
  vN['to']=66.166667;
  vN["key"]="surewinBtnOff";
  var vy={
  }
  ;
  vy["from"]=0x43;
  vy['to']=67.935688;
  vy["key"]="surewinBtnOn";
  var vd={
  }
  ;
  vd["from"]=0x44;
  vd['to']=69.203271;
  vd["key"]="teaseFail";
  var vt={
  }
  ;
  vt["from"]=0x46;
  vt['to']=73.49375;
  vt["key"]="teaseStart";
  var vx={
  }
  ;
  vx["from"]=0x4a;
  vx['to']=75.787875;
  vx["key"]="uiCollect";
  var vq={
  }
  ;
  vq["from"]=0x4c;
  vq['to']=76.096979;
  vq["key"]="uiInfo";
  var vW={
  }
  ;
  vW["from"]=0x4d;
  vW['to']=78.980854;
  vW["key"]="voxAfterBigwin";
  var vh={
  }
  ;
  vh["from"]=0x4f;
  vh['to']=81.272188;
  vh["key"]="voxMedA";
  var vF={
  }
  ;
  vF["from"]=0x52;
  vF['to']=83.995188;
  vF["key"]="voxMedB";
  var vb={
  }
  ;
  vb["from"]=0x54;
  vb['to']=86.846875;
  vb["key"]="voxTeaseStartA";
  var vJ={
  }
  ;
  vJ["from"]=0x57;
  vJ['to']=89.268062;
  vJ["key"]="voxTeaseStartB";
  var vc={
  }
  ;
  vc["from"]=0x5a;
  vc['to']=91.325;
  vc["key"]="voxWh1A";
  var ve={
  }
  ;
  ve["from"]=0x5c;
  ve['to']=93.375;
  ve["key"]="voxWh1B";
  var vE={
  }
  ;
  vE["from"]=0x5e;
  vE['to']=94.642188;
  vE["key"]="voxWh1C";
  var vU={
  }
  ;
  vU["from"]=0x5f;
  vU['to']=95.975521;
  vU["key"]="voxWh2A";
  var vz={
  }
  ;
  vz["from"]=0x60;
  vz['to']=97.740083;
  vz["key"]="voxWh2B";
  var vB={
  }
  ;
  vB["from"]=0x62;
  vB['to']=99.761708;
  vB["key"]="voxWh2C";
  var vj={
  }
  ;
  vj["from"]=0x64;
  vj['to']=102.959896;
  vj["key"]="voxWh3A";
  var vk={
  }
  ;
  vk["from"]=0x67;
  vk['to']=105.475625;
  vk["key"]="voxWh3B";
  var vg={
  }
  ;
  vg["from"]=0x6a;
  vg['to']=107.078125;
  vg["key"]="wildSpawn";
  var vT={
  }
  ;
  vT["from"]=0x6c;
  vT['to']=109.359708;
  vT["key"]="winHighlight1";
  var vu={
  }
  ;
  vu["from"]=0x6e;
  vu['to']=111.802708;
  vu["key"]="winHighlight2";
  var vr={
  }
  ;
  vr["from"]=0x70;
  vr['to']=114.462896;
  vr["key"]="winHighlight3";
  var va={
  }
  ;
  va["from"]=0x73;
  va['to']=115.694792;
  va["key"]="winHighlightBigwin";
  var vP={
  }
  ;
  vP["bgmFsIntro"]=v9;
  vP["dragonFly"]=vv;
  vP["fireworkBigwinEnd"]=vK;
  vP["fsSpin"]=vD;
  vP["infobarAfterBigwin"]=vm;
  vP["luckFly"]=vl;
  vP["luckReach"]=vV;
  vP["multi1"]=vX;
  vP["multi2"]=vA;
  vP["multi3"]=vo;
  vP["multiCombine1"]=vM;
  vP["multiCombine2"]=vs;
  vP["multiCombine3"]=vw;
  vP["multiReach1"]=vQ;
  vP["multiReach2"]=vS;
  vP["multiReach3"]=vf;
  vP["payoutLine"]=vn;
  vP["prizeInfobarTotalwinMedwin"]=vI;
  vP["prizeInfobarTotalwinMedwinOnly"]=vR;
  vP["spinActiveLoop"]=vZ;
  vP["spinBtn"]=vH;
  vP["spinBtnHover"]=vG;
  vP["spinReelStart"]=vO;
  vP["spinStop"]=vC;
  vP["spinStopQuick"]=vY;
  vP["sureWinHover"]=vp;
  vP["surewinBtnOff"]=vN;
  vP["surewinBtnOn"]=vy;
  vP["teaseFail"]=vd;
  vP["teaseStart"]=vt;
  vP["uiCollect"]=vx;
  vP["uiInfo"]=vq;
  vP["voxAfterBigwin"]=vW;
  vP["voxMedA"]=vh;
  vP["voxMedB"]=vF;
  vP["voxTeaseStartA"]=vb;
  vP["voxTeaseStartB"]=vJ;
  vP["voxWh1A"]=vc;
  vP["voxWh1B"]=ve;
  vP["voxWh1C"]=vE;
  vP["voxWh2A"]=vU;
  vP["voxWh2B"]=vz;
  vP["voxWh2C"]=vB;
  vP["voxWh3A"]=vj;
  vP["voxWh3B"]=vk;
  vP["wildSpawn"]=vg;
  vP["winHighlight1"]=vT;
  vP["winHighlight2"]=vu;
  vP["winHighlight3"]=vr;
  vP["winHighlightBigwin"]=va;
  vP["__duration"]=116.03999999999999;
  cc["_RF"]["push"](v6,"36e2eyaOzBHIYSeMPTog5Q2","GeneralAudio")||(Object["defineProperty"](v7,"__esModule",v8),v7["GENERAL_AUDIO"]=void 0x0,v7["GENERAL_AUDIO"]=vP,cc["_RF"]["pop"]());

window.__FD_MODULES["GeneralAudio"]=module.exports;
}).call(this);
