// Restored from the original Cocos module factory: SymbolImageHandler
(function(){
var l=require;
var V=module;
var X=exports;

  'use strict';
  var v4g=lf;
  if(!cc["_RF"]["push"](V,"39381G2bPtOEYux0lEf/L1o","SymbolImageHandler")){
    var A={
    }
    ;
    A["value"]=!0x0;
    Object["defineProperty"](X,"__esModule",A),X["symbolImageHandler"]=X["SymbolImageHandler"]=X["SCATTER_TYPE"]=void 0x0;
    var M=require("./SlotProperties"),w=["s_wild","s_scatter","h6_ingot","h5_angbao","h4_lantern","h3_firecracker","h2_ribbon","h1_coins"];
    var Q={
    }
    ;
    Q["SCATTER_TEXT"]="s_scatter_txt";
    Q["SCATTER_GRAYSCALE"]="s_scatter_gray";
    Q["SCATTER_NORMAL"]="s_scatter";
    Q["PLUS_ONE_TEXT"]="s_plus1_txt";
    Q["PLUS_ONE_GRAYSCALE"]="s_plus1_gray";
    Q["PLUS_ONE_NORMAL"]="s_plus1";
    X["SCATTER_TYPE"]=Q;
    var S=(function(){
      var v4T=v4g;
      function I(){
        this['My']=[],this['Iy']=[],this['Oy']={
        }
        ;
      }
      return I["prototype"]["setSymbolImage"]=function(R,Z,H,G){
        var v4u=v4T;
        if("iAPip"==="iAPip"){
          for(var O=0x0;
          O<M["TOTAL_SYMBOL"]+0x1;
          O++){
            var C=R,Y=Z;
            O<=M["SLOT_INDEX"]["SCATTER"]&&(C=H,Y=G),this['Ay'](O,C,w[O]),this['wy'](O,Y,w[O]);
          }
        }
        else{
          'use strict';
          if(!cc["_RF"]["push"](X,"75992e1c0JLNIAsOHARyF2L","Printer")){
            var p=p["get"]("bvframework")["Printer"];
            for(var N in p)w["exports"][N]=p[N];
            Q["exports"]["__esModule"]=!0x0,cc["_RF"]["pop"]();
          }
        }
      }
      ,I["prototype"]['Ay']=function(R,Z,H){
        var v4r=v4T;
        this['My'][R]=Z["getSpriteFrame"](H);
      }
      ,I["prototype"]['wy']=function(R,Z,H){
        var v4a=v4T;
        this['Iy'][R]=Z["getSpriteFrame"](H+("_blur"));
      }
      ,Object["defineProperty"](I["prototype"],"symbolImages",{
        'get':function(){
          return this['My'];
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),Object["defineProperty"](I["prototype"],"blurSymbolImages",{
        'get':function(){
          var v4P=v4T;
          if("XDRkD"!=="gigLz"){
            return this['Iy'];
          }
          else{
            return this['u']?this['u']["size"]()?this['u']["get"]():new cc["Node"]():(this['u']=new cc["NodePool"](),new cc["Node"]());
          }
        }
        ,'enumerable':!0x1,'configurable':!0x0}
      ),I["prototype"]["getSymbolImages"]=function(R,Z){
        var v4i=v4T;
        if(Z){
          if("oNHAR"!=="oNHAR"){
            var G=this["beginPullPos"]['y']-this['zi']["getScrollY"]();
            this['ho']&&0x1===this["pullDir"]?(G>0x0&&(G=0x0),this['ho'](Q["abs"](G))):this['uo']&&0x2===this["pullDir"]&&(G<0x0&&(G=0x0),this['uo'](G));
          }
          else{
            var H=R;
            return this['Oy'][H];
          }
        }
        return this['Oy'][R];
      }
      ,I;
    }
    ());
    X["SymbolImageHandler"]=S;
    var f=new S();
    X["symbolImageHandler"]=f,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["SymbolImageHandler"]=module.exports;
}).call(this);
