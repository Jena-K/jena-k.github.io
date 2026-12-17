import { getCollection } from 'astro:content';

// Newest first. Dates are YYYY-MM-DD, so string order is date order.
export const getNotes = async () =>
	(await getCollection('notes')).sort((a, b) => b.data.date.localeCompare(a.data.date));

export const formatDate = (date: string) => date.replaceAll('-', '.');
