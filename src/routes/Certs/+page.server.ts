import { dates } from './dates';
import { readdir } from 'node:fs/promises';
import type { PageServerLoad } from './$types';

// Netlify serves the generated gallery without needing runtime filesystem access.
export const prerender = true;

async function readCertificates(directory: string) {
	const entries = await readdir('static' + directory, { withFileTypes: true }).catch((error) => {
		if (error.code === 'ENOENT') return [];
		throw error;
	});
	const files = new Set(entries.filter((entry) => entry.isFile()).map((entry) => entry.name));
	return [...files]
		.filter((name) => !name.startsWith('.') && /\.pdf$/i.test(name))
		.map((name) => {
			const stem = name.slice(0, -4);
			const thumbnail = stem + '.png';
			return {
				...dates[name],
				title: dates[name]?.title || stem.replace(/[-_]+/g, ' ').trim() || stem,
				pdf: directory + '/' + encodeURIComponent(name),
				thumbnail: files.has(thumbnail) ? directory + '/' + encodeURIComponent(thumbnail) : null
			};
		})
		.sort((a, b) => a.title.localeCompare(b.title, 'en', { numeric: true }));
}

export const load: PageServerLoad = async () => {
	const [certifications, historical] = await Promise.all([
		readCertificates('/certs'),
		readCertificates('/certs/historical')
	]);
	return { certifications, historical };
};
