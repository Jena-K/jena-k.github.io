import { getCollection } from 'astro:content';
import { categoryIds } from '../data/categories';
import { url } from './url';

// Newest first. Dates are YYYY-MM-DD, so string order is date order.
export const getNotes = async () =>
	(await getCollection('notes')).sort((a, b) => b.data.date.localeCompare(a.data.date));

// Categories that hold at least one note, in menu order, with their counts.
export const usedCategories = (notes: Awaited<ReturnType<typeof getNotes>>) =>
	categoryIds
		.map((id) => ({ id, count: notes.filter((note) => note.data.category === id).length }))
		.filter(({ count }) => count > 0);

export const formatDate = (date: string) => date.replaceAll('-', '.');

export const blogUrl = (path = '') => url(`/blog/${path}`);
export const noteUrl = (id: string) => blogUrl(`${id}/`);
export const categoryUrl = (id: string) => blogUrl(`category/${id}/`);
