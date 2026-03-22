<?php
/**
 * PHP file to use when rendering the block type on the server to show on the front end.
 *
 * The following variables are exposed to the file:
 *     $attributes (array): The block attributes.
 *     $content (string): The block default content.
 *     $block (WP_Block): The block instance.
 *
 * @see https://github.com/WordPress/gutenberg/blob/trunk/docs/reference-guides/block-api/block-metadata.md#render
 */
?>
<div <?php echo get_block_wrapper_attributes(array('class' => 'flip-box')); ?>>
	<div class="flip-box-inner">
		<div class="flip-box-front">
			<?php 
			// esc_html_e( 'Flip Box – hello from a dynamic block!', 'flip-box' ); 
			if( ! empty( $attributes['cardIcon'] ) ) {
				echo '<div class="flip-box-icon"><img src="' . esc_url( $attributes['cardIcon'] ) . '" alt="' . esc_attr( $attributes['cardTitle'] ) . '" /></div>';
			}
			if( ! empty( $attributes['cardTitle'] ) ) {
				echo '<h4>' . esc_html( $attributes['cardTitle'] ) . '</h4>';
			}?>
		</div>
		<div class="flip-box-back">
			<?php
			if( ! empty( $attributes['cardLink'] ) ) {
				echo '<a href="' . esc_url( $attributes['cardLink'] ) . '">Learn More</a>';
			}
			?>
		</div>
	</div>
</div>
