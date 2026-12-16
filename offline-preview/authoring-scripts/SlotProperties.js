// Restored from the original Cocos module factory: SlotProperties
(function(){
var X=require;
var A=module;
var o=exports;

  'use strict';
  var v0c=lf;
  var M={
  }
  ;
  M["value"]=!0x0;
  var w={
  }
  ;
  w["width"]=0x12c;
  w["height"]=0x118;
  var Q={
  }
  ;
  Q["column"]=0x3;
  Q["row"]=0x3;
  var S={
  }
  ;
  S["width"]=0x64;
  S["height"]=0xfa;
  cc["_RF"]["push"](A,"a67997MsapGeZLbdewNfMXr","SlotProperties")||(Object["defineProperty"](o,"__esModule",M),o["sortReelIndex"]=o["getRowFromIndex"]=o["getColumnFromIndex"]=o["getFilteredWinPositions"]=o["SLOT_INDEX"]=o["GlowPosition"]=o["FrameType"]=o["SymbolSize"]=o["EXTENDED_HEIGHT_MASK"]=o["THREE_MULTIPLIER_INDEX"]=o["TWO_MULTIPLIER_INDEX"]=o["ONE_MULTIPLIER_INDEX"]=o["MULTIPLIER_ITEM_SIZE"]=o["xPositionForEachColumn"]=o["offsetX"]=o["TOTAL_SYMBOL"]=o["WILD_MULTIPLIER_FACTOR"]=o["SPECIAL_SYMBOL_MIN_DISTANCE"]=o["FAST_SPIN_SCATTER_CONDITION"]=o["SLOT_TINT_COLOR"]=o["SLOT_TINT_OPACITY"]=o["FAST_SPIN_TARGET_POS"]=o["RESPIN_SLOT_BACKGROUND_TARGET_POS"]=o["NORMAL_SLOT_BACKGROUND_TARGET_POS"]=o["REEL_BACKGROUND_ORI_WIDTH"]=o["REEL_BACKGROUND_FRAME_WIDTH"]=o["NORMAL_SLOT_TARGET_POS"]=o["RESPIN_SLOT_TARGET_POS"]=o["BLUR_SYMBOL_SCALE"]=o["NORMAL_SYMBOL_SCALE"]=o["SLOT_SIZE"]=o["SLOT_ITEM_SIZE"]=void 0x0,o["SLOT_ITEM_SIZE"]=w,o["SLOT_SIZE"]=Q,o["NORMAL_SYMBOL_SCALE"]=cc['v2'](0x1,0x1),o["BLUR_SYMBOL_SCALE"]=cc['v2'](0x2,0x2),o["RESPIN_SLOT_TARGET_POS"]=cc['v2'](1.5*o["SLOT_ITEM_SIZE"]["width"],0x0),o["NORMAL_SLOT_TARGET_POS"]=cc['v2'](0.5*-o["SLOT_ITEM_SIZE"]["width"],0x0),o["REEL_BACKGROUND_FRAME_WIDTH"]=0x8,o["REEL_BACKGROUND_ORI_WIDTH"]=0x109,o["NORMAL_SLOT_BACKGROUND_TARGET_POS"]=cc['v2'](0.5*-o["REEL_BACKGROUND_ORI_WIDTH"],0x0),o["RESPIN_SLOT_BACKGROUND_TARGET_POS"]=cc['v2'](1.5*o["REEL_BACKGROUND_ORI_WIDTH"],0x0),o["FAST_SPIN_TARGET_POS"]=cc['v2'](o["SLOT_ITEM_SIZE"]["width"],0x0),o["SLOT_TINT_OPACITY"]=0xaf,o["SLOT_TINT_COLOR"]=cc["color"](0x7d,0x7d,0x7d),o["FAST_SPIN_SCATTER_CONDITION"]=0x2,o["SPECIAL_SYMBOL_MIN_DISTANCE"]=0x5,o["WILD_MULTIPLIER_FACTOR"]=0x2,o["TOTAL_SYMBOL"]=0xb,o["offsetX"]=[-0xc,0x0,0xc],o["xPositionForEachColumn"]=[-0x12c,0x0,0x12c],o["MULTIPLIER_ITEM_SIZE"]=S,o["ONE_MULTIPLIER_INDEX"]=[0x4],o["TWO_MULTIPLIER_INDEX"]=[0x3,0x5],o["THREE_MULTIPLIER_INDEX"]=[0x2,0x4,0x6],o["EXTENDED_HEIGHT_MASK"]=0x14,function(f){
    var v0e=v0c;
    f[f["SMALL"]=0x0]="SMALL",f[f["MEDIUM"]=0x1]="MEDIUM",f[f["LARGE"]=0x2]="LARGE",f[f["EXTRA_LARGE"]=0x3]="EXTRA_LARGE";
  }
  (o["SymbolSize"]||(o["SymbolSize"]={
  }
  )),function(f){
    var v0E=v0c;
    f[f["NONE"]=0x0]="NONE",f[f["SILVER"]=0x1]="SILVER",f[f["GOLD"]=0x2]="GOLD";
  }
  (o["FrameType"]||(o["FrameType"]={
  }
  )),function(f){
    var v0U=v0c;
    f[f["TOP"]=0x0]="TOP",f[f["BOTTOM"]=0x1]="BOTTOM";
  }
  (o["GlowPosition"]||(o["GlowPosition"]={
  }
  )),function(f){
    var v0z=v0c;
    if("sdeyJ"!=="sdeyJ"){
      return S["equals"](cc["Color"]["BLACK"])?f:new cc["Color"]((0x0,n["getRandomFromRange"])(I["getR"](),R["getR"]()),(0x0,Z["getRandomFromRange"])(H["getG"](),G["getG"]()),(0x0,O["getRandomFromRange"])(C["getB"](),Y["getB"]()));
    }
    else{
      f[f["WILD"]=0x0]="WILD",f[f["SCATTER"]=0x1]="SCATTER",f[f["INGOT"]=0x2]="INGOT",f[f["ANGPAO"]=0x3]="ANGPAO",f[f["LANTERN"]=0x4]="LANTERN",f[f["FIRECRACKER"]=0x5]="FIRECRACKER",f[f["RIBBON"]=0x6]="RIBBON",f[f["COINS"]=0x7]="COINS",f[f["MULTIPLIER_TWO"]=0x33]="MULTIPLIER_TWO",f[f["MULTIPLIER_FIVE"]=0x34]="MULTIPLIER_FIVE",f[f["MULTIPLIER_TEN"]=0x35]="MULTIPLIER_TEN",f[f["NONE"]=0x63]="NONE";
    }
  }
  (o["SLOT_INDEX"]||(o["SLOT_INDEX"]={
  }
  )),o["getFilteredWinPositions"]=function(f){
    var v0B=v0c;
    var n=[];
    return Object["keys"](f)["map"](function(I){
      return f[I];
    }
    )["forEach"](function(I){
      var v0j=v0B;
      if("HrfGS"==="HrfGS"){
        n["push"]["apply"](n,__spread(I));
      }
      else{
        return this["turboSpinOn"];
      }
    }
    ),n["filter"](function(I,R,Z){
      var v0k=v0B;
      return Z["indexOf"](I)===R;
    }
    );
  }
  ,o["getColumnFromIndex"]=function(f,n){
    var v0g=v0c;
    if("jMvpT"==="YdUTi"){
      'use strict';
      if(!cc["_RF"]["push"](X,"f7e90cT1I9BDL45c7FgvgSo","Preference")){
        var I=I["get"]("common")["Preference"];
        for(var R in I)w["exports"][R]=I[R];
        Q["exports"]["__esModule"]=!0x0,cc["_RF"]["pop"]();
      }
    }
    else{
      return void 0x0===n&&(n=o["SLOT_SIZE"]["row"]),Math["floor"](f/n);
    }
  }
  ,o["getRowFromIndex"]=function(f,n){
    var v0T=v0c;
    return void 0x0===n&&(n=o["SLOT_SIZE"]["row"]),f%n;
  }
  ,o["sortReelIndex"]=function(f){
    var v0u=v0c;
    var n=f;
    return n["sort"](function(I,R){
      return I-R;
    }
    ),n;
  }
  ,cc["_RF"]["pop"]());

window.__FD_MODULES["SlotProperties"]=module.exports;
}).call(this);
