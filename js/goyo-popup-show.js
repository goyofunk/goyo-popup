/*
 * File : js/goyo-popup.js
 * Author : GOYO (KMS)
 * Guideline: GOYOstyle.1.1
 *
 * SUMMARY:
 * 1)
 */

window.GOYO_Bd_UX_POPUP = {};

jQuery( function ( $ ) {
    window.GOYO_Bd_UX_POPUP.init = function () {
        var $container = $( '#goyo_popup_container' );
        var $popup_group = $( '#goyo_popup_playground' );
        var $overlay = $( '#goyo_popup_overlay' );
        var is_mobile = checkDeviceType();
        var popup_count = 0; // Popup Number
        var language = $( 'html' ).attr( 'lang' ) ;
        var home_url = '';

        try {
            home_url = ( window.__GOYOP.home_url || '' );
        } catch ( e ) { }

        $.ajax( {
            url: home_url + '/wp-json/goyo-bd-ux-popup/list/',
            method: 'get',
            data: {
                type: ( is_mobile ? 'mobile' : 'pc' ),
                location: location.href,
                language: ( typeof window.__GOYOP.language !== 'undefined' ? window.__GOYOP.language : language ),
                is_home : ( typeof window.__GOYOP.is_home !== 'undefined' ? window.__GOYOP.is_home : $( 'body' ).hasClass( 'home' ) ),
                blog_id : ( typeof window.__GOYOP.blog_id !== 'undefined' ? window.__GOYOP.blog_id : null )
            },
            success: function ( res ) {
                if ( res && typeof res.html !== 'undefined' ) {
                    $( 'body' ).append( res.html );

                    $container = $( '#goyo_popup_container' );
                    $popup_group = $( '#goyo_popup_playground' );
                    $overlay = $( '#goyo_popup_overlay' );

                    run();
                }
            },
            error : function ( res ) {
                $.ajax( {
                    url: home_url + '/wp-admin/admin-ajax.php',
                    method: 'get',
                    data: {
                        action: 'GOYO_Bd_UX_popup',
                        type: ( is_mobile ? 'mobile' : 'pc' ),
                        location: location.href,
                        language: ( typeof window.__GOYOP.language !== 'undefined' ? window.__GOYOP.language : language ),
                        is_home : ( typeof window.__GOYOP.is_home !== 'undefined' ? window.__GOYOP.is_home : $( 'body' ).hasClass( 'home' ) ),
                        blog_id : ( typeof window.__GOYOP.blog_id !== 'undefined' ? window.__GOYOP.blog_id : null )
                    },
                    success: function ( res ) {
                        if ( res && typeof res.html !== 'undefined' ) {
                            $( 'body' ).append( res.html );

                            $container = $( '#goyo_popup_container' );
                            $popup_group = $( '#goyo_popup_playground' );
                            $overlay = $( '#goyo_popup_overlay' );

                            run();
                        }
                    }
                } );
            }
        } );

        function run() {
            // Popup Cookie Check
            $( '.goyo_popup_item' ).each( function () {
                if ( $.cookie( $( this ).attr( 'id' ) ) == 'today_none' ) {
                    $( this ).remove();
                } else {
                    popup_count++;
                }
            } );

            // Start Device PC Popup
            if ( is_mobile == false ) {
                $( '.goyo_popup_item' ).each( function () {
                    var $this = $( this );

                    $this.imagesLoaded( function () {
                        // Single Popup (Only One)
                        if ( popup_count == 1 && ! parseInt( $( '.goyo_popup_item' ).css( 'left' ).replace( 'px', '' ) ) && ! parseInt( $( '.goyo_popup_item' ).css( 'top' ).replace( 'px', '' ) ) ) {
                            $( '.goyo_popup_item' ).css( {
                                'position': 'fixed',
                                'margin-top': - ( $( '.goyo_popup_item' ).height() / 2 ) + 'px',
                                'margin-left': - ( $( '.goyo_popup_item' ).width() / 2 ) + 'px',
                                'top': '50%',
                                'left': '50%'
                            } );
                        }
                        
                        // Multiple Popups - Center positioning
                        if ( popup_count > 1 ) {
                            var $allPopups = $( '.goyo_popup_item' );
                            var totalWidth = 0;
                            var maxHeight = 0;
                            
                            // Add multiple class for styling
                            $allPopups.addClass( 'multiple' );
                            
                            // Calculate total width and max height
                            $allPopups.each( function () {
                                totalWidth += $( this ).outerWidth( true );
                                maxHeight = Math.max( maxHeight, $( this ).outerHeight( true ) );
                            } );
                            
                            var startX = ( $( window ).width() - totalWidth ) / 2;
                            var startY = ( $( window ).height() - maxHeight ) / 2;
                            var currentX = startX;
                            
                            // Position each popup
                            $allPopups.each( function ( index ) {
                                var $popup = $( this );
                                var popupWidth = $popup.outerWidth( true );
                                
                                $popup.css( {
                                    'position': 'fixed',
                                    'top': startY + 'px',
                                    'left': currentX + 'px',
                                    'z-index': 100010 + index
                                } );
                                
                                currentX += popupWidth + 20; // 20px gap between popups
                            } );
                        }

                        // Show Popup
                        if ( ! $overlay.is( ':visible' ) ) {
                            $overlay.fadeIn( 'fast' );
                        }

                        $this.fadeIn( 'fast' );

                        // Popup Drag - jQuery UI
                        $this.draggable( {
                            start: function ( event, ui ) {
                                var popupZIndex = 0;

                                $( '.goyo_popup_item' ).each( function () {
                                    popupZIndex = ( popupZIndex < parseInt( $( this ).css( 'z-index' ) ) ? parseInt( $( this ).css( 'z-index' ) ) : popupZIndex );
                                } );

                                $this.css( 'z-index', popupZIndex + 1 );
                            }
                        } );
                    } );
                } );

                // Custom Cursor & Close All Popup
                // 임시로 배경 클릭으로 팝업 닫기 기능 비활성화
                /*
                $overlay.on( 'click', function () { // Close All
                    $container.fadeOut( 'fast', function () {
                        $( this ).remove();
                    } );
                } );
                */
            }
            // End Device PC Popup

            // Start Device Mobile Popup
            if ( is_mobile == true ) {
                if ( $( '.goyo_popup_item' ).length > 0 ) {
                    // Scroll Remove
                    $( 'body' ).addClass( 'bd_ux_popup_scroll_remove' );

                    // Overlay Height 100%
                    window.scroll( function () {
                        $overlay.height( window.innerHeight );
                    } );

                    // Two Or More slide
                    if ( $( '.goyo_popup_item' ).length > 1 ) {
                        // Show Popup
                        $overlay.fadeIn( 'fast' );
                        // $( '#goyo_popup_mobile_close_all' ).fadeIn( 'fast' );

                        $popup_group.css( {
                            opacity: 1,
                            visibility: 'visible'
                        } );

                        // Overlapping positioning for mobile
                        var $allPopups = $( '.goyo_popup_item' );
                        var popupWidth = ( $( window ).width() <= 420 ) ? 300 : 300;
                        var popupHeight = ( $( window ).width() <= 420 ) ? 383: 383;
                        var overlapX = 20;
                        var overlapY = 20;
                        
                        // Add overlapping class
                        $allPopups.addClass( 'overlapping' );
                        
                        // Calculate center position
                        var centerX = ( $( window ).width() - popupWidth ) / 2;
                        var centerY = ( $( window ).height() - popupHeight ) / 2;
                        
                        // Position each popup with overlap
                        $allPopups.each( function ( index ) {
                            var $popup = $( this );
                            var offsetX = index * overlapX;
                            var offsetY = index * overlapY;
                            
                            $popup.css( {
                                'position': 'fixed',
                                'top': ( centerY + offsetY ) + 'px',
                                'left': ( centerX + offsetX ) + 'px',
                                'z-index': 100010 + index,
                                'width': popupWidth + 'px',
                                'height': popupHeight + 'px'
                            } );
                        } );
                    // Only One Slide
                    } else {
                        $( '#goyo_popup_container' ).addClass( 'only_one_slide' );

                        $( '.goyo_popup_item' ).each( function () {
                            var $this = $( this );
                            var popupWidth = ( $( window ).width() <= 420 ) ? 300 : 300;
                            var popupHeight = ( $( window ).width() <= 420 ) ? 383 : 383;

                            $this.find( 'img' ).on( 'load', function () {
                                // Set popup size for small screens
                                $this.css( {
                                    'width': popupWidth + 'px',
                                    'height': popupHeight + 'px'
                                } );
                                
                                $( '#goyo_popup_playground' ).css( {
                                    'margin-left': - ( popupWidth / 2 ) + 'px',
                                    'left': '50%'
                                } );

                                // Show Popup
                                if ( ! $overlay.is( ':visible' ) ) {
                                    $overlay.fadeIn( 'fast' );
                                }

                                $this.fadeIn( 'fast' );
                            } );
                        } );
                    }

                    // Close All
                    /* $( '#goyo_popup_mobile_close_all' ).on( 'click', function ( e ) {
                        e.preventDefault();

                        // Scroll Active
                        $( 'body' ).removeClass( 'bd_ux_popup_scroll_remove' );

                        $container.fadeOut( 'fast', function () {
                            $( this ).remove();
                        } );
                    } ); */
                }
            }
            // End Device Mobile Popup

            // Close Popup
            $( '.goyo_popup_close' ).on( 'click', function ( e ) {
                e.preventDefault();

                if ( $( '.goyo_popup_item' ).length > 0 ) { // Single
                    if ( is_mobile == true ) {
                        // Scroll Active
                        $( 'body' ).removeClass( 'bd_ux_popup_scroll_remove' );
                    }

                    if ( $( '.goyo_popup_item' ).length > 1 ) { // two or more
                        // Remove the clicked popup
                        $( this ).parents( '.goyo_popup_item' ).fadeOut( 'fast', function () {
                            $( this ).remove();
                            
                            // Check if there are remaining popups
                            if ( $( '.goyo_popup_item' ).length == 0 ) {
                                // Scroll Active
                                if ( is_mobile == true ) {
                                    $( 'body' ).removeClass( 'bd_ux_popup_scroll_remove' );
                                }
                                
                                $container.fadeOut( 'fast', function () {
                                    $( this ).remove();
                                } );
                            }
                        } );
                    } else { // Single popup
                        $container.fadeOut( 'fast', function () {
                            $( this ).remove();
                        } );
                    }
                }
            } );

            // Popups Cookie Script
            $( '.goyo_popup_notoday' ).on( 'click', function ( e ) {
                e.preventDefault();

                // Set Cookie
                var parent_wrap = $( this ).parents( '.goyo_popup_item' );

                $.cookie( parent_wrap.attr( 'id' ), 'today_none', { expires: 1, path: '/' } );

                // Popup Close
                if ( $( '.goyo_popup_item' ).length > 0 ) { // Single
                    if ( is_mobile == true ) {
                        // Scroll Active
                        $( 'body' ).removeClass( 'bd_ux_popup_scroll_remove' );
                    }

                    if ( $( '.goyo_popup_item' ).length > 1 ) { // two or more
                        // Remove the clicked popup
                        $( this ).parents( '.goyo_popup_item' ).fadeOut( 'fast', function () {
                            $( this ).remove();
                            
                            // Check if there are remaining popups
                            if ( $( '.goyo_popup_item' ).length == 0 ) {
                                // Scroll Active
                                if ( is_mobile == true ) {
                                    $( 'body' ).removeClass( 'bd_ux_popup_scroll_remove' );
                                }
                                
                                $container.fadeOut( 'fast', function () {
                                    $( this ).remove();
                                } );
                            }
                        } );
                    } else { // Single popup
                        $container.fadeOut( 'fast', function () {
                            $( this ).remove();
                        } );
                    }
                }
            } );

        }
    }

    window.GOYO_Bd_UX_POPUP.init();

    // Device type
    function checkDeviceType() {
        var ua = navigator.userAgent.toLowerCase(),
            is = function(t) {
                return ua.indexOf(t) > -1;
            };

        var isMobileOrTablet = [
            is('android'),
            is('tablet'),
            is('j2me'),
            is('ipad; u; cpu os'),
            is('ipad;u;cpu os'),
            is('iphone'),
            is('ipod'),
            is('ipad'),
            (is('mac') && navigator.maxTouchPoints > 1),
            (is('x11') || (!is('android') && is('linux'))) && navigator.maxTouchPoints > 1
        ].some(function(condition) {
            return condition === true;
        });

        return isMobileOrTablet;
    }
} ); // End jQuery
