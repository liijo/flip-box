import { useBlockProps, RichText } from '@wordpress/block-editor';

export default function save({ attributes }) {
    const { cardTitle, cardLink, cardIcon } = attributes;

    return (
        <div { ...useBlockProps.save( { className: 'flip-box' } ) }>
            <div className="flip-box-inner">
                <div className="flip-box-front">
                    { cardTitle && <h4>{ cardTitle }</h4> }
                    { cardIcon && (
                        <div className="flip-box-icon">
                            <img src={ cardIcon } alt={ cardTitle || 'Card Icon' } />
                        </div>
                    ) }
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
    );
}