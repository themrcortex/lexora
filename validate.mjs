import map from './curriculum-map.json' with {type:'json'}
import bank from './bank.json' with {type:'json'}
const counts={grammar:180,vocabulary:150,reading:90,writing:60,listening:60,mixed:60}
let fail=map.status!=='VERIFIED'||bank.length!==600||new Set(bank.map(q=>q.id)).size!==600
for(const [k,n] of Object.entries(counts)){
 const a=bank.filter(q=>q.category===k).length
 console.log(k,a,'/',n);if(a!==n)fail=true
}
for(const q of bank)if(!map.topics.some(t=>t.id===q.topicId)||!q.correctAnswer||!q.explanationFa||!q.reviewStatus)fail=true
console.log(map.status,bank.length)
process.exitCode=Number(fail)
