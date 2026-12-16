// Extracted Cocos factory: SettingSliderSingleNum
// Factory parameters preserved; requires its original loader context.
(function(v,K,l){
  'use strict';
  var rS=lf;
  if(!cc["_RF"]["push"](K,"449bftyQ69GBqYbHra7PRW2","SettingSliderSingleNum")){
    l["__esModule"]=!0x0,l["default"]=void 0x0;
    var V=v("Utils"),X=cc["Class"]({
      'extends':cc["Component"],'properties':{
        'numberLabel':cc["Label"],'num':0xa,'onColor':cc["Color"],'offColor':cc["Color"]}
      ,'onLoad':function(){
        var rf=rS;
        this["numberLabel"]["string"]=this["num"];
      }
      ,'setColor':function(A,o){
        var rn=rS;
        if("OczXJ"!=="exDVo"){
          this["onColor"]=A,this["offColor"]=o;
        }
        else{
          this["wildBackgroundMask"]["enabled"]=!0x0,this["wildForegroundMask"]["enabled"]=!0x0;
        }
      }
      ,'setLight':function(A){
        var rI=rS;
        A?(0x0,V["setNodeColorWithOpacity"])(this["numberLabel"]["node"],this["onColor"]):(0x0,V["setNodeColorWithOpacity"])(this["numberLabel"]["node"],this["offColor"]);
      }
    }
    );
    l["default"]=X,K["exports"]=l["default"],cc["_RF"]["pop"]();
  }
}
);
