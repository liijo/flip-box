/**
 * Retrieves the translation of text.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-i18n/
 */
import { __ } from '@wordpress/i18n';

/**
 * React hook that is used to mark the block wrapper element.
 * It provides all the necessary props like the class name.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/packages/packages-block-editor/#useblockprops
 */
import { InspectorControls, useBlockProps, MediaUpload, MediaUploadCheck } from '@wordpress/block-editor';
import { PanelBody, TextControl, Button } from '@wordpress/components';

/**
 * Lets webpack process CSS, SASS or SCSS files referenced in JavaScript files.
 * Those files can contain any CSS code that gets applied to the editor.
 *
 * @see https://www.npmjs.com/package/@wordpress/scripts#using-css
 */
import './editor.scss';

/**
 * The edit function describes the structure of your block in the context of the
 * editor. This represents what the editor will render when the block is used.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-edit-save/#edit
 *
 * @return {Element} Element to render.
 */
export default function Edit({ attributes, setAttributes }) {
	const { cardTitle, cardIcon, cardLink } = attributes;
	let cardTitleValue = cardTitle || '';
	return (
		<>
			<InspectorControls>
                <PanelBody title={ __( 'Settings', 'flip-box' ) }>
                    <TextControl
                        label={ __( 'Card Title', 'flip-box' ) }
                        value={ cardTitle || '' }
                        onChange={ ( value ) =>
                            setAttributes( { cardTitle: value } )
                        }
                    />
                    <MediaUploadCheck>
                        <MediaUpload
                            onSelect={ ( media ) =>
                                setAttributes( { cardIcon: media.url } )
                            }
                            allowedTypes={ ['image'] }
                            value={ cardIcon }
                            render={ ( { open } ) => (
                                <div>
                                    <Button onClick={ open } variant="primary">
                                        { cardIcon ? __( 'Change Icon', 'flip-box' ) : __( 'Upload Icon', 'flip-box' ) }
                                    </Button>
                                    { cardIcon && (
                                        <div style={{ marginTop: '10px', textAlign: 'center' }}>
                                            <img src={ cardIcon } alt="Preview" style={{ maxWidth: '100px', maxHeight: '100px' }} />
                                            <Button
                                                onClick={ () => setAttributes( { cardIcon: '' } ) }
                                                isDestructive
                                                variant="secondary"
                                                style={{ marginTop: '10px', display: 'block' }}
                                            >
                                                { __( 'Remove Icon', 'flip-box' ) }
                                            </Button>
                                        </div>
                                    ) }
                                </div>
                            ) }
                        />
                    </MediaUploadCheck>
                    <TextControl
                        label={ __( 'Card Link', 'flip-box' ) }
                        value={ cardLink || '' }
                        onChange={ ( value ) =>
                            setAttributes( { cardLink: value } )
                        }
                    />
                </PanelBody>
            </InspectorControls>
			<div { ...useBlockProps( { className: 'flip-box' } ) }>
				<div className="flip-box-inner">
					<div className="flip-box-front">
						{ cardIcon && (
							<div className="flip-box-icon">
								<img src={ cardIcon } alt={ cardTitle || 'Card Icon' } />
							</div>
						) }
						{ cardTitle && <h4>{ cardTitle }</h4> }
					</div>
					<div className="flip-box-back">
						{ cardLink ? (
							<a href={ cardLink } target="_blank" rel="noopener noreferrer">
								{ 'Learn More' }
							</a>
						) : (
							'Learn More'
						) }
					</div>
				</div>
			</div>
		</>
	);
}
