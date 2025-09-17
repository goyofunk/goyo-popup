<?php defined( 'ABSPATH' ) or die( 'Nothing to see here.' ); // Security (disable direct access).
/*
 * Plugin Name: 고요펑크 팝업창
 * Plugin URI: http://goyofunk.com
 * Description: 팝업창 플러그인
 * Author: GOYOFUNK

*/

define( 'GOYO_Bd_UX_POPUP_PATH', plugin_dir_path( __FILE__ ) );
define( 'GOYO_Bd_UX_POPUP_URL', plugins_url( '', __FILE__ ) );
define( 'GOYO_Bd_UX_POPUP_BASENAME', dirname( plugin_basename( __FILE__ ) ) );
define( 'GOYO_Bd_UX_POPUP_TABLE', 'GOYO_Bd_UX_popup' );

// add_image_size( 'goyopopup_thumbnail', 150, 150, true );

require_once GOYO_Bd_UX_POPUP_PATH . 'classes/GOYO_Bd_UX_Popup_Basic.class.php';
require_once GOYO_Bd_UX_POPUP_PATH . 'classes/GOYO_Bd_UX_Popup_Front.class.php';
require_once GOYO_Bd_UX_POPUP_PATH . 'classes/GOYO_Bd_UX_Popup_Admin.class.php';

register_activation_hook( __FILE__, array( 'GOYO_Bd_UX_Popup_Admin', 'active' ) );
register_uninstall_hook( __FILE__, array( 'GOYO_Bd_UX_Popup_Admin', 'uninstall' ) );
