// Original fictional creative material. Add entries with stable IDs.
export const industries = [
 {id:'luxury',label:'Luxury fragrance',prefix:'Maison',suffix:'No. 5',offer:'eau de parfum',format:'numbered glass flacon',price:125,channel:'appointment-only counter',rival:'The Ordinary Extravagance',promise:'turning the everyday into a ritual'},
 {id:'finance',label:'Private banking',prefix:'First',suffix:'Capital',offer:'membership account',format:'embossed account folio',price:18,channel:'subscription and advisory',rival:'Standard & Unremarkable',promise:'making uncertainty feel expensive'},
 {id:'wellness',label:'Wellness retreats',prefix:'Still',suffix:'Sanctuary',offer:'guided ritual kit',format:'linen-wrapped box',price:64,channel:'direct-to-consumer rituals',rival:'The Quiet Collective',promise:'restoring a sense of ceremony'},
 {id:'fashion',label:'Haute couture',prefix:'Atelier',suffix:'Studio',offer:'limited-edition accessory',format:'archival garment box',price:240,channel:'limited seasonal drops',rival:'House of Predictability',promise:'making personal taste visible'},
 {id:'tech',label:'Enterprise technology',prefix:'Hyper',suffix:'Systems',offer:'dashboard subscription',format:'minimal digital interface',price:29,channel:'self-service subscription',rival:'Sensible Systems',promise:'giving disorder a user interface'},
 {id:'hospitality',label:'Boutique hospitality',prefix:'The',suffix:'Club',offer:'experience pass',format:'brass-edged membership card',price:85,channel:'ticketed pop-ups',rival:'The Familiar Hotel',promise:'making belonging tangible'},
 {id:'food',label:'Fine dining',prefix:'Grand',suffix:'Table',offer:'tasting collection',format:'numbered tasting carton',price:42,channel:'pre-order tasting experiences',rival:'Conventional Cuisine',promise:'making the overlooked worth tasting'},
 {id:'sports',label:'Performance athletics',prefix:'Ultra',suffix:'Division',offer:'training accessory',format:'technical carry case',price:72,channel:'specialty retail and online',rival:'Peak Normal',promise:'turning a constraint into a competitive edge'},
 {id:'publishing',label:'Independent publishing',prefix:'Minor',suffix:'Press',offer:'quarterly field guide',format:'stitched pocket edition',price:24,channel:'bookshops and subscriptions',rival:'Expected Editions',promise:'making obscure ideas collectible'},
 {id:'beauty',label:'Prestige skincare',prefix:'Institut',suffix:'Laboratoire',offer:'sensory care accessory',format:'refillable display carton',price:56,channel:'curated retail and online',rival:'Perfectly Predictable',promise:'making self-care less predictable'},
 {id:'education',label:'Executive education',prefix:'Institute of',suffix:'Academy',offer:'short course',format:'numbered workbook',price:95,channel:'cohort enrolment',rival:'The School of Obvious Things',promise:'giving neglected knowledge status'},
 {id:'insurance',label:'Specialty insurance',prefix:'Mutual',suffix:'Assurance',offer:'fictional protection plan',format:'certificate envelope',price:12,channel:'monthly membership',rival:'Ordinary Risk Co.',promise:'making imaginary risks discussable'}
];
export const audiences = [
 {id:'pigeons',label:'Urban pigeons',need:'a place in a city designed for everyone else',tone:'imperious'},
 {id:'ghosts',label:'Retired ghosts',need:'a dignified second act',tone:'wistful'},
 {id:'introverts',label:'Ambitious introverts',need:'recognition without compulsory small talk',tone:'understated'},
 {id:'aliens',label:'First-time extraterrestrial tourists',need:'an intelligible introduction to Earth',tone:'inquisitive'},
 {id:'plants',label:'Overachieving houseplants',need:'recognition for growing under pressure',tone:'earnest'},
 {id:'archivists',label:'Obsessive archivists',need:'a system for things nobody thought to catalogue',tone:'precise'},
 {id:'villains',label:'Reformed fictional villains',need:'a new identity without a dramatic monologue',tone:'theatrical'},
 {id:'commuters',label:'Chronically early commuters',need:'a meaningful use for the time before everything starts',tone:'dry'},
 {id:'cats',label:'Cats with executive ambitions',need:'authority without accountability',tone:'aloof'},
 {id:'collectors',label:'Collectors of insignificant objects',need:'a reason to value what others discard',tone:'reverent'},
 {id:'robots',label:'Emotionally exhausted robots',need:'permission to stop optimizing',tone:'deadpan'},
 {id:'children',label:'Adults nostalgic for childhood',need:'a socially acceptable excuse to play',tone:'warm'}
];
export const objects = [
 {id:'sardine',label:'Tinned sardines',word:'Sardine',trait:'a compact, unexpected kind of prestige',motif:'fish',color:['#661E24','#F0DCAF','#7F9AAC','#F7EDE1','#252120']},
 {id:'crumb',label:'Toast crumbs',word:'Crumb',trait:'the overlooked evidence of everyday life',motif:'dots',color:['#B59C63','#F0DCAF','#B37372','#F7EDE1','#252120']},
 {id:'receipt',label:'Forgotten receipts',word:'Receipt',trait:'proof that ordinary moments happened',motif:'ticket',color:['#252120','#CDDEE6','#B59C63','#F7EDE1','#661E24']},
 {id:'sock',label:'Unpaired socks',word:'Odd Sock',trait:'the dignity of being incomplete',motif:'loop',color:['#6B6B94','#EBB9BA','#CDDEE6','#252120','#F7EDE1']},
 {id:'moss',label:'Moss on walls',word:'Moss',trait:'quiet persistence in unlikely places',motif:'dots',color:['#59664F','#B59C63','#F0DCAF','#F7EDE1','#252120']},
 {id:'shadow',label:'Unclaimed shadows',word:'Umbra',trait:'presence without physical evidence',motif:'orbit',color:['#252120','#6B6B94','#BDBCDE','#CDDEE6','#F7EDE1']},
 {id:'dust',label:'Domestic dust',word:'Inert',trait:'the accumulated texture of passing time',motif:'dots',color:['#685D56','#B37372','#F7EDE1','#B59C63','#252120']},
 {id:'spoon',label:'Bent teaspoons',word:'Tilt',trait:'a familiar object refusing its expected form',motif:'loop',color:['#7F9AAC','#CDDEE6','#D64947','#F7EDE1','#252120']},
 {id:'parasite',label:'Parasitic plants',word:'Parasite',trait:'an unapologetic dependence on a host',motif:'orbit',color:['#661E24','#BDBCDE','#B59C63','#EBB9BA','#F7EDE1']},
 {id:'queue',label:'Waiting in queues',word:'Queue',trait:'time that exists between intentions',motif:'ticket',color:['#D64947','#F7EDE1','#6B6B94','#CDDEE6','#252120']},
 {id:'bubble',label:'Bubble wrap',word:'Pop',trait:'small satisfactions with no measurable output',motif:'dots',color:['#6B6B94','#EBB9BA','#F0DCAF','#BDBCDE','#252120']},
 {id:'cloud',label:'Misplaced clouds',word:'Stratus',trait:'a shape that refuses to stay still',motif:'orbit',color:['#7F9AAC','#CDDEE6','#F7EDE1','#B37372','#252120']},
 {id:'pencil',label:'Pencil shavings',word:'Shave',trait:'the by-product of making a point',motif:'loop',color:['#661E24','#B59C63','#F0DCAF','#B37372','#F7EDE1']},
 {id:'door',label:'Doors that lead nowhere',word:'Elsewhere',trait:'the promise of an impossible destination',motif:'ticket',color:['#59664F','#B37372','#F0DCAF','#661E24','#F7EDE1']},
 {id:'silence',label:'Awkward silences',word:'Pause',trait:'an interval that demands nothing',motif:'orbit',color:['#6B6B94','#BDBCDE','#F7EDE1','#B59C63','#252120']},
 {id:'pebble',label:'Pocket pebbles',word:'Grain',trait:'a small and portable sense of place',motif:'dots',color:['#685D56','#F0DCAF','#CDDEE6','#B37372','#F7EDE1']}
];
export const styles = [
 {id:'editorial',label:'Editorial restraint',display:'Helvetica Neue, Helvetica, Arial, sans-serif',body:'Arial, sans-serif',art:'Hard directional light, generous negative space and tightly cropped still lifes.',layout:'restrained grotesque wordmark with small technical annotations'},
 {id:'brutal',label:'Bureaucratic brutalism',display:'Impact, sans-serif',body:'Arial, sans-serif',art:'Photocopied textures, direct flash, industrial grids and deliberately blunt compositions.',layout:'condensed uppercase lettering and an uncompromising grid'},
 {id:'retro',label:'Retro institutional',display:'Courier New, monospace',body:'Georgia, serif',art:'Archival stamps, paper grain, specimen photography and numbered editions.',layout:'typewriter lettering with cataloguing marks'},
 {id:'soft',label:'Soft surrealism',display:'Georgia, serif',body:'Trebuchet MS, sans-serif',art:'Diffuse light, improbable scale, floating objects and softly coloured backgrounds.',layout:'expressive serif lettering with unexpected spacing'},
 {id:'modern',label:'Utility modernism',display:'Arial, sans-serif',body:'Courier New, monospace',art:'Flat colour, modular diagrams, precise geometry and spare product photography.',layout:'bold sans-serif wordmark paired with modular symbols'}
];
export const archetypes = ['The Creator','The Jester','The Ruler','The Explorer','The Sage','The Magician','The Everyperson','The Outlaw'];
