<?php defined( 'ABSPATH' ) or die( 'Nothing to see here.' ); // Security (disable direct access)

/*
    Template For GOYO POPUP Short Code
    ex) [GOYO_Bd_UX_popup num="8"]
*/
?>

<?php if ( ! empty( $popup_list ) ) : ?>

    <div class="goyo_isotope_list goyo_isotope">

        <div class="isotope_grid_sizer"></div>
        <div class="isotope_gutter_sizer"></div>

        <?php foreach ( $popup_list as $idx => $row ) : ?>

            <div class="goyo_isotope_list_item isotope_item">
                <?php if ( $row->imglink != '' && $row->imglink != 'http://' ) : ?>

                    <a class="goyo_isotope_list_link" href="<?php echo $row->imglink; ?>" <?php echo ( $row->target == 'blank' ? 'target="_blank"' : '' ); ?>>
                        <figure class="goyo_isotope_list_thumb">
                            <img src="<?php echo $row->img_src; ?>" alt="GOYO_Bd_UX_popup_<?php echo $row->rowid; ?>" />
                        </figure><!-- .goyo_isotope_list_thumb -->
                    </a><!-- .goyo_isotope_list_link -->

                <?php else : ?>

                    <span class="goyo_isotope_list_link">
                        <figure class="goyo_isotope_list_thumb">
                            <img src="<?php echo $row->img_src; ?>" alt="GOYO_Bd_UX_popup_<?php echo $row->rowid; ?>" />
                        </figure><!-- .goyo_isotope_list_thumb -->
                    </span>

                <?php endif; ?>
            </div>

        <?php endforeach; ?>

    </div><!-- .goyo_isotope_list -->

<?php endif; ?>