import { distance2, vec2 } from '@utilize/core-2d';
import { distance3, vec3 } from '@utilize/core-3d';
import { MM_PER_METRE, toMetres } from '@utilize/kernel';
import { MACHINE_RUNTIME } from '@utilize/machines';
import { Schema } from 'effect';
import { UiSchema } from 'effect/ui';
import { Html } from 'effect/ui/html';

const AppMessage = UiSchema.TaggedEnum({
	Clicked: {},
});

const AppModel = Schema.Struct({
	clicks: Schema.Number,
});

const planLength = toMetres(distance2(vec2(0, 0), vec2(3000, 4000)));
const sceneLength = toMetres(distance3(vec3(0, 0, 0), vec3(0, 3000, 4000)));

export const App = Html.component({
	name: 'App',
	props: Schema.Struct({}),
	model: AppModel,
	message: AppMessage,
}).make({
	init: () => ({ clicks: 0 }),
	update: {
		Clicked: ($) => $.evolve({ clicks: $.model.clicks + 1 }),
	},
	view: (h, model) =>
		h.main
			.class('shell')
			.children(
				h.header
					.class('hero')
					.children(
						h.p.class('eyebrow').children('@utilize / forge'),
						h.h1.children('Generic 2D and 3D foundations.'),
						h.p
							.class('lede')
							.children(
								'Two independent creation kernels. Architecture, notes, drawings and future verticals are modules on top.'
							)
					),
				h.section
					.class('grid')
					.children(
						h.article
							.class('card')
							.children(
								h.p.class('card-kicker').children('2D'),
								h.h2.children('Sketch and annotate'),
								h.p.children('Shapes, paths, curves, text, images, groups and snapping.'),
								h.code.children('@utilize/core-2d')
							),
						h.article
							.class('card')
							.children(
								h.p.class('card-kicker').children('3D'),
								h.h2.children('Model and inspect'),
								h.p.children('Solids, meshes, transforms, materials, lights and cameras.'),
								h.code.children('@utilize/core-3d')
							),
						h.article
							.class('card')
							.children(
								h.p.class('card-kicker').children('META'),
								h.h2.children('Describe anything'),
								h.p.children('Property sets, material references, quantities and physical data.'),
								h.code.children('@utilize/metadata')
							)
					),
				h.section
					.class('proof')
					.children(
						h.div.children(
							h.p.class('card-kicker').children('Infrastructure proof'),
							h.h2.children('Effect UI is mounted.'),
							h.p.children(
								`Kernel unit: ${MM_PER_METRE} mm/m · 2D distance: ${planLength} m · 3D distance: ${sceneLength} m · ${MACHINE_RUNTIME}`
							)
						),
						h.button
							.attr('type', 'button')
							.on('click', AppMessage.Clicked())
							.children(`Count: ${model.clicks}`)
					),
				h.footer
					.class('foot')
					.children(
						'Offline-first · AI-first · modules under @utilize/* · decisions in GitHub Discussions'
					)
			),
});
