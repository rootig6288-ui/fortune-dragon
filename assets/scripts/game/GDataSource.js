// Restored from the original Cocos module factory: GDataSource
(function(){
var K=require;
var l=module;
var V=exports;

  'use strict';
  var IF=lf;
  if(!cc["_RF"]["push"](l,"8626dI/n89OPqiO38VameIv","GDataSource")){
    if("ALkbl"!=="ALkbl"){
      this['AM']["put"](K["node"]);
    }
    else{
      var X={
      }
      ;
      X["value"]=!0x0;
      Object["defineProperty"](V,"__esModule",X),V["gameDataSource"]=void 0x0;
      var A=require("./RtConfig"),M=require("./GSlotTransactionModel"),w=require("./DataSource"),Q=require("./PlayerModel"),S=require("./GSlotSystemModel"),f=function(R){
        var Ib=IF;
        if("HYGmB"==="vuMae"){
          'use strict';
          if(!cc["_RF"]["push"](S,"432a9F6wzRMIqq4oWKljb9W","RtConfig")){
            p["__esModule"]=!0x0,N["cs_Config"]=void 0x0;
            var Z=y("LaunchConfig");
            d["cs_Launch"]=Z["cs_Launch"];
            var H={
            }
            ;
            H["gameId"]=q;
            H["globalDomain"]="com.pgsoft";
            H["bundleId"]=W;
            H["loginMethod"]=f["LoginMethod"];
            H["apiDomain"]=F["ApiDomain"];
            H["version"]="2.0.0.4";
            H["certifiedVersion"]="";
            var G=x["freeze"](H);
            b["cs_Config"]=G,cc["_RF"]["pop"]();
          }
        }
        else{
          function Z(){
            var IJ=Ib;
            var H=R["call"](this,{
              'playerModel':new Q["default"](),'systemModel':new S["default"](A["cs_Config"]),'transactionModel':new M["default"]()}
            )||this;
            return H["isSureWinIn"]=!0x1,H["isGameReplay"]=!0x1,H["isHDVersion"]=!0x0,H;
          }
          return __extends(Z,R),Z;
        }
      }
      (w["default"]);
      V["default"]=f;
      var I=new f();
      V["gameDataSource"]=I,cc["_RF"]["pop"]();
    }
  }

window.__FD_MODULES["GDataSource"]=module.exports;
}).call(this);
