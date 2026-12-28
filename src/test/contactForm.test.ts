// Regression test: the contact form must keep working after a client-side page change.
// <ClientRouter /> skips an inline script whose text already ran, so the form on the next page
// would have no submit handler and the visitor's message would be lost.
import { deselectScripts } from 'astro/virtual-modules/transitions-swap-functions.js';
import { parse } from 'node-html-parser';
import { readFileSync } from 'node:fs';

const source = readFileSync(new URL('../components/Contact.astro', import.meta.url), 'utf-8');
const formScript = parse(source)
	.querySelectorAll('script')
	.find((script) => script.textContent.includes("getElementById('contactForm')"));

/**
 * Lets Astro's router decide which scripts of the next page to skip.
 * @returns {boolean} True when the router will run the contact form script on that page.
 */
function runsOnNextPage(): boolean {
	const script = {
		src: '',
		textContent: formScript?.textContent,
		dataset: {} as DOMStringMap,
		hasAttribute: (name: string) => formScript?.hasAttribute(name) ?? false,
	};
	deselectScripts({ scripts: [script] } as unknown as Document);
	return script.dataset['astroExec'] === undefined;
}

describe('contact form script', () => {
	it('is found in Contact.astro', () => {
		expect(formScript).toBeDefined();
	});

	it('runs again on every page the client router opens', () => {
		expect([runsOnNextPage(), runsOnNextPage(), runsOnNextPage()]).toEqual([true, true, true]);
	});
});
