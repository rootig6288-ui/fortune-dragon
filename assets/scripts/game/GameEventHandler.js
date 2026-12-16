// Restored from the original Cocos module factory: GameEventHandler
(function(){
var K=require;
var l=module;

  'use strict';
  var O8=lf;
  if(!cc["_RF"]["push"](l,"6da04mFMhpNcpdeGLQM+RKD","GameEventHandler")){
    var V={
    }
    ;
    V["subscribeGameInfoUpdateEvent"]="subscribeUpdateGameInfoEvent";
    V["subscribeGameLayoutInfoRequestEvent"]="subscribeGameLayoutInfoEvent";
    V["subscribeGameConfigRequestEvent"]="subscribeGameConfigRequest";
    V["subscribeGameConfigUpdateEvent"]="subscribeGameConfigUpdateRequest";
    V["subscribeAudioPlayRateUpdateEvent"]="subscribeUpdateAudioPlayRateEvent";
    V["subscribeInUIIdleStateStatusUpdateEvent"]="subscribeUIIdleStateEvent";
    V["subscribeOperatorCurrencyFormatUpdateEvent"]="subscribeOperatorCurrencyFormatUpdate";
    V["subscribeStoredGamesNameRequestEvent"]="subscribeGameNameRequestEvent";
    V["emitGameStateChangedEvent"]="emitGameStateChange";
    V["emitAutoplayStartedEvent"]="emitAutoplayStarted";
    V["emitAutoplayStoppedEvent"]="emitAutoplayStopped";
    V["emitErrorLogEvent"]="emitErrorLog";
    V["emitUIBlockEvent"]="emitBlockUIEvent";
    V["addGamePausedEventCallback"]="setGamePauseEventCallback";
    V["addGameResumedEventCallback"]="setGameResumeEventCallback";
    V["addTransactionInfoChangedEventCallback"]="setTransactionInfoChangedCallback";
    V["removeTransactionInfoChangedEventCallback"]="removeTransactionInfoChangedCallback";
    V["addUIBlockEventCallback"]="setGamePlayUIBlockEventCallback";
    V["addInUIIdleStateCallback"]="setInUIIdleStateCallback";
    V["subscribeSessionSocketErrorEvent"]="subscribeOperationSocketErrorEvent";
    V["subscribeSessionSocketConnectedEvent"]="subscribeOperationSocketConnectedEvent";
    V["subscribeSessionSocketConnectionStatusRequestEvent"]="subscribeOperationSocketConnectionStatusRequestEvent";
    var X=System["get"]("bvframework")["GameEventHandler"],A=V,M=__assign({
    }
    ,X);
    for(var w in(Object["keys"](A)["forEach"](function(Q){
      M[A[Q]]=M[Q];
    }
    ),M["emitGameWinAnnouncement"]=function(){
    }
    ,M))l["exports"][w]=M[w];
    l["exports"]["__esModule"]=!0x0,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["GameEventHandler"]=module.exports;
}).call(this);
