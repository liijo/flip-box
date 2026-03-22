<?php
// This file is generated. Do not modify it manually.
return array(
	'flip-box' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'create-block/flip-box',
		'version' => '0.1.0',
		'title' => 'Flip Box',
		'category' => 'widgets',
		'icon' => 'smiley',
		'description' => 'Example block scaffolded with Create Block tool.',
		'example' => array(
			
		),
		'supports' => array(
			'color' => array(
				'background' => false,
				'text' => true
			),
			'html' => false,
			'typography' => array(
				'fontSize' => true
			)
		),
		'attributes' => array(
			'cardTitle' => array(
				'type' => 'string',
				'default' => ''
			),
			'cardLink' => array(
				'type' => 'string',
				'default' => ''
			),
			'cardIcon' => array(
				'type' => 'string',
				'default' => ''
			)
		),
		'textdomain' => 'flip-box',
		'editorScript' => 'file:./index.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css',
		'render' => 'file:./render.php',
		'viewScript' => 'file:./view.js'
	)
);
