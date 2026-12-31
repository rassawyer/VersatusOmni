import { readdir } from 'node:fs/promises';
import type { PageServerLoad } from './$types';

// Netlify serves the generated gallery without needing runtime filesystem access.
export const prerender = true;

export const load: PageServerLoad = async () => {
	const entries = await readdir('static/certs', { withFileTypes: true }).catch((error) => {
		if (error.code === 'ENOENT') return [];
		throw error;
	});
	const files = new Set(entries.filter((entry) => entry.isFile()).map((entry) => entry.name));
	const certifications = [...files]
		.filter((name) => !name.startsWith('.') && /\.pdf$/i.test(name))
		.map((name) => {
			const stem = name.slice(0, -4);
			const thumbnail = stem + '.png';
			return {
				title:
					stem
						.replace(/[-_]+/g, ' ')
						.replace(/([a-z])([A-Z])/g, '$1 $2')
						.trim() || stem,
				pdf: '/certs/' + encodeURIComponent(name),
				thumbnail: files.has(thumbnail) ? '/certs/' + encodeURIComponent(thumbnail) : null
			};
		})
		.sort((a, b) => a.title.localeCompare(b.title, 'en', { numeric: true }));

	return { certifications };
};
