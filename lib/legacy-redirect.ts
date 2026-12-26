import {isActiveCity} from './guide-data';
import entries from './legacy-url-map.json';
import venueCategoryRedirects from './venue-category-redirects.json';

const legacyPaths = new Map<string,string>(
 (entries as {sourcePath:string;destination:string}[]).map(entry=>[
   decodeURIComponent(entry.sourcePath).normalize('NFC'),
   entry.destination,
 ]),
);
for(const [source,destination] of Object.entries(venueCategoryRedirects as Record<string,string>))legacyPaths.set(source,destination);

export function legacyDestination(path:string):string|undefined {
 try{const destination=legacyPaths.get(decodeURIComponent(path).normalize('NFC'));return destination && isActiveCity(destination.split('/')[1]) ? destination : undefined;}
 catch{return undefined;}
}
