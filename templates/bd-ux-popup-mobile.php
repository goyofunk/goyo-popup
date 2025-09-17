<?php defined( 'ABSPATH' ) or die( 'Nothing to see here.' ); // Security (disable direct access).

   
?>



<!-- 팝업 시작 -->
<div id="goyo_popup_container" class="mobile">

    <div id="goyo_popup_overlay" ></div>

  

    <div id="goyo_popup_playground" class="goyo_popup_playground">
        <?php foreach ( $list as $popup ) : ?>

            <?php
                $popup_id   = $this->is_set( $popup[ 'id' ] );

                $image_src  = $this->get_image_src( $popup[ 'image' ], 'full' );
                $letina_src = $this->get_image_src( $popup[ 'letina' ], 'full' );
                $target     = ( $this->is_set( $popup[ 'target' ], 'Y' ) == 'Y' ? 'target="_blank" rel="noopener noreferrer"' : '' );
            ?>

            <article id="goyo_popup_<?php echo $popup_id; ?>" class="goyo_popup_item">
                <div class="goyo_popup_item_content">
                    <?php if ( $this->is_set( $popup[ 'url' ] ) ) : ?>

                        <a href="<?php echo $this->is_set( $popup[ 'url' ] ); ?>" <?php echo $target; ?>>
                            <?php if ( $this->is_set( $popup[ 'letina' ] ) > 0 ) : ?>

                                <img srcset="<?php echo $letina_src; ?> 2x" src="<?php echo $image_src; ?>" alt="BD UX POPUP <?php echo $popup_id; ?>" />

                            <?php else : ?>

                                <img src="<?php echo $image_src; ?>" alt="BD UX POPUP <?php echo $popup_id; ?>" />

                            <?php endif; ?>
                        </a>

                    <?php else : ?>

                        <?php if ( $this->is_set( $popup[ 'letina' ] ) > 0 ) : ?>

                            <img srcset="<?php echo $letina_src; ?> 2x" src="<?php echo $image_src; ?>" alt="BD UX POPUP <?php echo $popup_id; ?>" />

                        <?php else : ?>

                            <img src="<?php echo $image_src; ?>" alt="BD UX POPUP <?php echo $popup_id; ?>" />

                        <?php endif; ?>

                    <?php endif; ?>
                </div><!-- .goyo_popup_item_content -->

                <div class="goyo_popup_controller">
                    <a class="goyo_popup_notoday" href="#" ><?php _e( '오늘 하루 보지 않음', 'goyo-bd-ux-popup' ); ?></a>
                </div><!-- .goyo_popup_controller -->

                <a class="goyo_popup_close" href="#"><i ><?php _e( '닫기', 'goyo-bd-ux-popup' ); ?></i></a>
            
            </article><!-- .goyo_popup_item -->

        <?php endforeach; ?>
    </div><!-- .goyo_popup_playground -->

</div><!-- #goyo_popup_container -->
<!-- 팝업 종료 -->