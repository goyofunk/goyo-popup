<?php defined( 'ABSPATH' ) or die( 'Nothing to see here.' ); // Security (disable direct access).

    $popup_type = 'primary'; // 항상 primary 타입만 사용

?>

<!-- 팝업 시작 -->
<div id="goyo_popup_container" class="pc">
    <div id="goyo_popup_overlay" ></div>
  

    <div id="goyo_popup_playground" class="goyo_popup_playground">
        <?php foreach ( $list as $popup ) : ?>

            <?php
                $popup_id   = $this->is_set( $popup[ 'id' ] );
                $style      = array(
                    'top:' . $this->is_set( $popup[ 'options' ][ 'top' ], 0 ) . 'px',
                    'left:' . $this->is_set( $popup[ 'options' ][ 'left' ], 0 ) . 'px',
                );
         
                $image_src  = $this->get_image_src( $popup[ 'image' ], 'full' );
                $target     = ( $this->is_set( $popup[ 'target' ], 'Y' ) == 'Y' ? 'target="_blank" rel="noopener noreferrer"' : '' );


            
            ?>

            <article id="goyo_popup_<?php echo $popup_id; ?>" class="goyo_popup_item <?php echo $popup_type; ?>" style="<?php echo implode( ';', $style ); ?>">
                <div class="goyo_popup_item_content">
                    <?php if ( $this->is_set( $popup[ 'url' ] ) ) : ?>

                        <a href="<?php echo $this->is_set( $popup[ 'url' ] ); ?>" <?php echo $target; ?>>
                            <img src="<?php echo $image_src; ?>" alt="BD UX POPUP <?php echo $popup_id; ?>" />
                        </a>

                    <?php else : ?>

                        <img src="<?php echo $image_src; ?>" alt="BD UX POPUP <?php echo $popup_id; ?>" />

                    <?php endif; ?>
                </div><!-- .goyo_popup_item_content -->

                <div class="goyo_popup_controller" >
                    <a class="goyo_popup_notoday" href="#" ><?php _e( '오늘 하루 보지 않음', 'goyo-bd-ux-popup' ); ?></a>
                </div><!-- .goyo_popup_controller -->

                <a class="goyo_popup_close" href="#"><i><?php _e( '닫기', 'goyo-bd-ux-popup' ); ?></i></a>
            </article><!-- .goyo_popup_item -->

        <?php endforeach; ?>
    </div><!-- .goyo_popup_playground -->

</div><!-- #goyo_popup_container -->
<!-- 팝업 종료 -->