// Restored from the original Cocos module factory: BACKUP_DATA
(function(){
var l=require;
var V=module;
var X=exports;

  'use strict';
  var At=lf;
  if(!cc["_RF"]["push"](V,"4dc392lxVJArKflo+rU3j23","BACKUP_DATA")){
    var A={
    }
    ;
    A["value"]=!0x0;
    Object["defineProperty"](X,"__esModule",A);
    var M={
    }
    ;
    M["default_font"]="Arial";
    var w=new cc["Color"](0xff,0xc8,0x24,0xff),Q=new cc["Color"](0xff,0xff,0xff,0xff),S=Object["freeze"]({
      'game':{
        'theme_color':w,'theme_font_family':"Arial",'white_color':Q}
      ,'game_title':M,'setting':{
        'theme_color':w,'theme_font':"Arial",'slider_switch_color':{
          'false':new cc["Color"](0x90,0x90,0x96,0xff),'true':w}
        ,'slider_line_color':{
          'false':new cc["Color"](0x90,0x90,0x96,0x14),'true':w}
        ,'label_switch_color_a':{
          'false':Q,'true':w}
        ,'label_switch_color_b':{
          'false':new cc["Color"](0x90,0x90,0x96,0x52),'true':w}
        ,'label_switch_color_c':{
          'false':new cc["Color"](0xff,0xff,0xff,0x1e),'true':w}
        ,'button_switch_color_a':{
          'false':new cc["Color"](Q['r'],Q['g'],Q['b'],0x4f),'true':w}
        ,'color_button_transition_a':{
          'normal':w,'pressed':new cc["Color"](w['r'],w['g'],w['b'],0x80),'hover':w,'disabled':new cc["Color"](w['r'],w['g'],w['b'],0x42)}
        ,'white_button_transition_a':{
          'normal':Q,'pressed':new cc["Color"](Q['r'],Q['g'],Q['b'],0x80),'hover':Q,'disabled':new cc["Color"](Q['r'],Q['g'],Q['b'],0x42)}
        ,'grey_button_transition_a':{
          'normal':new cc["Color"](Q['r'],Q['g'],Q['b'],0x99),'pressed':new cc["Color"](0x85,0x85,0x85,0x99),'hover':new cc["Color"](Q['r'],Q['g'],Q['b'],0x99),'disabled':new cc["Color"](0x85,0x85,0x85,0x99)}
        ,'spin_start_label':new cc["Color"](0xff,0xff,0xff,0xc9)}
      ,'login':{
        'theme_color':w,'default_font':"Arial"}
      ,'history':{
        'grey_button_transition_b':{
          'normal':Q,'pressed':new cc["Color"](0x85,0x85,0x85),'hover':Q,'disabled':new cc["Color"](0x85,0x85,0x85)}
        ,'white_button_transition_a':{
          'normal':Q,'pressed':new cc["Color"](0xff,0xff,0xff,0x80),'hover':Q,'disabled':new cc["Color"](0xff,0xff,0xff,0x42)}
        ,'calendar_title_select':{
          'true':w,'false':new cc["Color"](0xff,0xff,0xff,0x4d)}
        ,'calendar_selection_line':new cc["Color"](0x28,0x28,0x34,0xeb),'calendar_title_bg':new cc["Color"](0x30,0x30,0x3c,0xff),'calendar_content_bg':new cc["Color"](0x28,0x28,0x34,0xeb),'calendar_custom_bg':new cc["Color"](0x30,0x30,0x3c,0xff),'calendar_custom_line_bg':new cc["Color"](0x30,0x30,0x3c,0xff),'calendar_custom_title':new cc["Color"](0xff,0xff,0xff,0x99),'calendar_custom_dot':new cc["Color"](0xff,0xff,0xff,0xff),'calendar_custom_btn':{
          'normal':w,'pressed':new cc["Color"](0x77,0x77,0x77,0xff),'hover':w,'disabled':new cc["Color"](0x57,0x57,0x57,0xff)}
        ,'calendar_datepicker_default_font':new cc["Color"](0xff,0xff,0xff,0x4d),'calendar_datepicker_highlight_font':w,'calendar_datepicker_highlight_bg':new cc["Color"](0x30,0x30,0x3c,0xff),'calendar_datepicker_line':new cc["Color"](0x28,0x28,0x34,0xff),'theme_color':w,'theme_font':"Arial",'color_theme_opacity_a':new cc["Color"](w['r'],w['g'],w['b'],0x99),'navigator_bg':new cc["Color"](0x30,0x30,0x3c),'navigator_bar_bg':new cc["Color"](0x28,0x28,0x34),'history_bar_item_bg':{
          'normal':new cc["Color"](0x30,0x30,0x3c),'pressed':new cc["Color"](0x39,0x39,0x4b,0x3c),'hover':new cc["Color"](0x30,0x30,0x3c),'disabled':new cc["Color"](0x28,0x28,0x34)}
        ,'history_bar_item_font_bg':{
          'false':Q,'true':w}
        ,'history_main_title':new cc["Color"](0xf1,0xba,0x5b,0xff),'history_list_item_arrow':new cc["Color"](0xff,0xff,0xff,0x40),'history_list_item_bg_odd':new cc["Color"](0x28,0x28,0x34),'history_list_item_bg_even':new cc["Color"](0x2d,0x2d,0x39),'history_list_item_bg_pressed':new cc["Color"](0x3c,0x3c,0x46),'history_list_item_special_font':w,'history_list_item_value_font':new cc["Color"](0xff,0xff,0xff,0x99),'history_list_item_date_time_font':new cc["Color"](0xff,0xff,0xff,0x99),'history_list_item_line':new cc["Color"](0xff,0xff,0xff,0x0),'history_list_item_free_games_icon':w,'history_list_header_bg':new cc["Color"](0x28,0x28,0x34,0xff),'history_list_header_title_font':new cc["Color"](0xff,0xff,0xff,0x4d),'history_list_bg':new cc["Color"](0x30,0x30,0x3c,0xff),'history_list_bottom_circle_loading':Q,'history_list_middle_circle_loading':new cc["Color"](0xff,0xff,0xff,0x4d),'history_list_bottom_label_color':Q,'history_list_middle_label_color':new cc["Color"](0xff,0xff,0xff,0x4d),'history_list_retry':w,'history_list_message_title':new cc["Color"](0xdc,0xdc,0xdc,0x99),'history_list_message_message':new cc["Color"](0xdc,0xdc,0xdc,0x4d),'history_list_title_date':new cc["Color"](0xff,0xff,0xff,0x99),'history_list_middle_loading_front':w,'history_list_middle_loading_back':new cc["Color"](0.5*w['r'],0.5*w['g'],0.5*w['b']),'history_list_middle_loading_font_color':w,'history_list_bottom_loading_front':w,'history_list_bottom_loading_back':new cc["Color"](0.5*w['r'],0.5*w['g'],0.5*w['b']),'history_summary_bg':new cc["Color"](0x28,0x28,0x34,0xff),'history_summary_title_font':w,'history_summary_record_font':new cc["Color"](0xff,0xff,0xff,0x99),'history_summary_amount_font':Q,'history_detail_header_title_font':w,'history_detail_header_value_font':new cc["Color"](0x78,0x78,0x78,0xff),'history_detail_header_bg':new cc["Color"](0x28,0x28,0x34,0xff),'history_detail_down_arrow':w,'history_detail_line':new cc["Color"](0x28,0x28,0x34,0xff),'history_detail_payout_font':new cc["Color"](0xff,0xff,0xff,0x42),'history_detail_win_line_value_font':Q,'history_detail_content_bg':new cc["Color"](0x30,0x30,0x3c),'history_detail_no_win_combination_font':new cc["Color"](0xff,0xff,0xff,0xcc),'history_detail_title_font':Q,'history_detail_page_arrow':w,'history_detail_page_arrow_bg':new cc["Color"](0x0,0x0,0x0,0x64),'history_bar_close_font':new cc["Color"](0xff,0xff,0xff,0xcc),'history_bar_bg':new cc["Color"](0x30,0x30,0x3c,0xff)}
      ,'alert':{
        'default_title_color':Q,'default_message_color':Q,'default_button_title_color':Q,'default_button_color':w,'default_font':"Arial"}
      ,'free_game':{
        'theme_color':w,'theme_font':"Arial"}
      ,'bonus_wallet':{
        'theme_color':w,'theme_font':"Arial"}
      ,'setting_rules':{
        'title_color':new cc["Color"](0xff,0xff,0xff),'desc_color':new cc["Color"](0xcc,0xcc,0xcc),'font_style':"Arial"}
      ,'setting_payout':{
        'title_color':new cc["Color"](0xff,0xff,0xff),'value_color':new cc["Color"](0xff,0xff,0xff),'value_color_red':new cc["Color"](0xc0,0x26,0x30),'desc_color':new cc["Color"](0xcc,0xcc,0xcc),'font_style':"Arial"}
      ,'loading':{
        'front_icon_color':w,'back_icon_color':new cc["Color"](0.5*w['r'],0.5*w['g'],0.5*w['b']),'background_color':new cc["Color"](0x0,0x0,0x0,0x0),'font_color':w,'font_style':"Arial"}
    }
    );
    X["default"]=S,cc["_RF"]["pop"]();
  }

window.__FD_MODULES["BACKUP_DATA"]=module.exports;
}).call(this);
