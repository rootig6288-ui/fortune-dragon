// Restored from the original Cocos module factory: WildCollectController
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var v9q=lf;
  if(!cc["_RF"]["push"](l,"63946VG5c9MEo4cl7Qd5C2x","WildCollectController")){
    var X={
    }
    ;
    X["value"]=!0x0;
    Object["defineProperty"](V,"__esModule",X);
    var A=require("./Utils"),M=require("./GUtils"),w=require("./DiscoBallController"),Q=cc["_decorator"],S=Q["ccclass"],f=Q["property"],I=function(R){
      var v9h=v9q;
      function Z(){
        var v9W=m;
        var H=null!==R&&R["apply"](this,arguments)||this;
        return H["wildSymbolHolder"]=void 0x0,H["wildSymbolPrefab"]=void 0x0,H['MM']=void 0x0,H['yC']=void 0x0,H['IM']=[],H['OM']=void 0x0,H['AM']=void 0x0,H;
      }
      return __extends(Z,R),Z["prototype"]["init"]=function(){
        var v9F=v9h;
        this['AM']=new cc["NodePool"](),this['wM'](0x9),this["cleanWildCollectItemList"]();
      }
      ,Z["prototype"]["setDiscoBall"]=function(H){
        var v9b=v9h;
        this['MM']=H,this['yC']=this['MM']["getComponent"](w["default"]);
      }
      ,Z["prototype"]['wM']=function(H){
        var v9J=v9h;
        if(!this["wildSymbolPrefab"])throw Error("Missing wildSymbolPrefab, please make sure it is passed in properly before init");
        for(var G=0x0;
        G<H;
        G++){
          if("bmxQq"!=="bmxQq"){
            var C={
            }
            ;
            C["ctor"]=l;
            C["givenName"]="Data";
            C["isRoot"]=!0x0;
            var Y=C;
            return V["createProtoMessages"](Y)["concat"](this["getGameProtoMessage"]());
          }
          else{
            var O=cc["instantiate"](this["wildSymbolPrefab"]);
            this['AM']["put"](O);
          }
        }
      }
      ,Z["prototype"]['BM']=function(){
        var v9c=v9h;
        if("DGJxO"!=="VhmCe"){
          return this['AM']["size"]()>0x0?this['AM']["get"]()["getComponent"]("WildItemController"):cc["instantiate"](this["wildSymbolPrefab"])["getComponent"]("WildItemController");
        }
        else{
          this['Bs']();
        }
      }
      ,Z["prototype"]['HM']=function(H){
        var v9e=v9h;
        this['AM']["put"](H["node"]);
      }
      ,Z["prototype"]["cleanWildCollectItemList"]=function(){
        var v9E=v9h;
        for(var H=0x0;
        H<this['IM']["length"];
        H++)this['HM'](this['IM'][H]);
        this['IM']=[],this['OM']=0x0;
      }
      ,Z["prototype"]["showAllWildCollect"]=function(){
        var v9U=v9h;
        this['IM']["forEach"](function(H){
          var v9z=v9U;
          H["show"]();
        }
        );
      }
      ,Z["prototype"]["setAllWildCollectPosition"]=function(H){
        var v9B=v9h;
        if("COVjP"!=="dABZZ"){
          this['IM']["forEach"](function(G,O){
            var v9j=v9B;
            var C=M["getSymbolPosition"](H[O]);
            G["node"]["setPosition"](C);
          }
          );
        }
        else{
          return cc['v2'](this["numberDisplayLayoutNode"]['x'],this["node"]["parent"]['y']);
        }
      }
      ,Z["prototype"]["spawnWildCollect"]=function(H){
        var v9k=v9h;
        var G=this['BM']();
        this["wildSymbolHolder"]["addChild"](G["node"]),this['IM']["push"](G),G["setup"](),G["hide"](),G["spawnWild"](),H&&H();
      }
      ,Z["prototype"]["playWildCollect"]=function(H,G){
        var v9g=v9h;
        var O=this,C=this['IM'][this['OM']];
        this['OM']++,A["sequenceCallback"](function(Y){
          var v9T=v9g;
          C["playWildCollect"](O['MM']["convertToWorldSpaceAR"](cc["Vec3"]["ZERO"]),function(){
            Y&&Y();
          }
          );
        }
        ,function(Y){
          var v9u=v9g;
          H&&H(),O['yC']["playHittedEffects"](),Y&&Y();
        }
        )(function(){
          G&&G();
        }
        );
      }
      ,__decorate([f(cc["Node"])],Z["prototype"],"wildSymbolHolder",void 0x0),__decorate([f(cc["Prefab"])],Z["prototype"],"wildSymbolPrefab",void 0x0),__decorate([S],Z);
    }
    (cc["Component"]);
    V["default"]=I,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["WildCollectController"]=module.exports;
}).call(this);
