// Extracted Cocos factory: CustomAssetConfig
// Factory parameters preserved; requires its original loader context.
(function(K,l,V){
  'use strict';
  var SO=lf;
  if(!cc["_RF"]["push"](l,"8a33cnZ+INNa7HBdkMRJ/cg","CustomAssetConfig")){
    if("MUJvC"!=="TmTfl"){
      var X={
      }
      ;
      X["value"]=!0x0;
      Object["defineProperty"](V,"__esModule",X),V["customAssetConfig"]=void 0x0;
      var A=K("ResourceLoader"),M=K("SettingMenuHelper"),w=[{
        'name':"setting_menu_audio",'type':A["LoaderType"]["CUSTOM"],'loadFunc':function(Q,S){
          var SC=SO;
          M["settingMenuHelper"]["loadAudio"](function(f){
            f?S(f):Q(void 0x0);
          }
          );
        }
      }
      ];
      V["customAssetConfig"]=w,cc["_RF"]["pop"]();
    }
    else{
      var Q=this['_a'];
      if(Q["length"]>0x0){
        var S=Q[Q["length"]-0x1],f=Q[0x0],I=l["abs"](S['y'])+S["height"]*S["anchorY"];
        I>this["content"]["height"]?this["content"]["height"]=I:I<this["view"]["height"]&&0x0===f["listViewIndex"]?(this["content"]['y']=this["content"]["originY"],this["content"]["oldY"]=this["content"]["originY"],this["content"]["height"]=I):S["listViewIndex"]===this['Sa']-0x1&&(this["content"]["height"]=I);
      }
      else this["content"]["height"]=0x0;
    }
  }
}
);
