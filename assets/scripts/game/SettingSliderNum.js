// Restored from the original Cocos module factory: SettingSliderNum
(function(){
var v=require;
var K=module;
var l=exports;

  'use strict';
  var rV=lf;
  if(!cc["_RF"]["push"](K,"89028I5vilAgJwUYY+0IKoT","SettingSliderNum")){
    l["__esModule"]=!0x0,l["default"]=void 0x0;
    var V=require("./Utils"),X=cc["Class"]({
      'extends':cc["Component"],'properties':{
        'numberLabel':cc["Label"],'numSprites':[cc["Sprite"]],'pixelSprites':[cc["SpriteFrame"]],'num':0xa,'shortLine':cc["Node"],'onColor':cc["Color"],'offColor':cc["Color"],'isMin':!0x1}
      ,'setColor':function(A,o){
        var rX=rV;
        this["onColor"]=A,this["offColor"]=o;
      }
      ,'setDisplayValue':function(A,o){
        var rA=rV;
        this["numberLabel"]["string"]=o,this["numberLabel"]["node"]["active"]=A;
      }
      ,'onLoad':function(){
        var ro=rV;
        if("ResuW"==="LSUVq"){
          o(),M["deferCallback"](l)(function(){
            var rM=ro;
            f['nl']["exit"]({
              'after':function(){
                var rs=rM;
                R["replayModeHandler"]["stopReplay"](function(){
                  var rw=rs;
                  H["replayModeHandler"]["endReplay"]();
                }
                );
              }
            }
            );
          }
          );
        }
        else{
          this["isMin"]&&(this["shortLine"]["active"]=!0x1);
        }
      }
      ,'setLight':function(A){
        var rQ=rV;
        if("TepZf"!=="yvGwf"){
          A?(0x0,V["setNodeColorWithOpacity"])(this["numberLabel"]["node"],this["onColor"]):(0x0,V["setNodeColorWithOpacity"])(this["numberLabel"]["node"],this["offColor"]);
        }
        else{
          return this['ka'](K,this['_a']);
        }
      }
    }
    );
    l["default"]=X,K["exports"]=l["default"],cc["_RF"]["pop"]();
  }

window.__FD_MODULES["SettingSliderNum"]=module.exports;
}).call(this);
