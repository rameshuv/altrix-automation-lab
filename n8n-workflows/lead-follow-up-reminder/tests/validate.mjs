// Offline only. No external dependencies, network calls, writes to Google or email.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root=path.join(path.dirname(fileURLToPath(import.meta.url)),'..');
const wf=JSON.parse(fs.readFileSync(path.join(root,'Altrix-Lead-Follow-up-Reminder.json'),'utf8'));
const lines=fs.readFileSync(path.join(root,'Leads-Demo.csv'),'utf8').trim().split(/\r?\n/);
const headers=lines.shift().split(',');
const fixture=lines.map(line=>{const fields=line.split(',');assert.equal(fields.length,headers.length);return Object.fromEntries(headers.map((h,i)=>[h,fields[i]]));});
const byName=Object.fromEntries(wf.nodes.map(n=>[n.name,n]));
const rows=()=>structuredClone(fixture);
const items=data=>data.map(json=>({json}));
const run=(name,data=[],context={},execution={id:'VALIDATION',mode:'test'},edit=code=>code)=>{
  const access={all:()=>items(data),first:()=>items(data)[0]};
  const $=name=>({first:()=>({json:context[name]})});
  return new Function('$input','$','$execution',edit(byName[name].parameters.jsCode))(access,$,execution).map(x=>x.json);
};
const editCfg=(mode='preview',owner='',clock='2027-01-01T12:00:00.000Z',limit=25)=>code=>code.replace("const mode = 'preview';",`const mode = '${mode}';`).replace('REPLACE_WITH_DEMO_SPREADSHEET_ID','DEMO_OFFLINE_ONLY').replace("const ownerEmail = '';",`const ownerEmail = '${owner}';`).replace("const demoClock = '2027-01-01T12:00:00.000Z';",`const demoClock = '${clock}';`).replace('const maxLeads = 25;',`const maxLeads = ${limit};`);
const conf=(mode='preview',owner='',clock='2027-01-01T12:00:00.000Z',limit=25,exec='test')=>run('Configure',[],{},{id:'VALIDATION',mode:exec},editCfg(mode,owner,clock,limit))[0];
const select=(cfg,r=rows())=>run('Select Overdue Leads',r,{Configure:cfg})[0];
const preview=conf();
const send=conf('send_test','owner@example.com');
const selection=select(send);
const ctx={Configure:send,'Select Overdue Leads':selection};
const claims=run('Prepare Claims',[selection],ctx);
const reserved=rows().map(r=>({...r,...claims.find(c=>c.lead_id===r.lead_id)}));
const verify=(r=reserved,cfg=send,s=selection)=>run('Verify Claims',r,{Configure:cfg,'Select Overdue Leads':s})[0];
const digest=verify();
const sent=run('Prepare Sent Updates',[{id:'mock-message-id'}],{Configure:send,'Verify Claims':digest});
const finished=reserved.map(r=>({...r,...sent.find(s=>s.lead_id===r.lead_id)}));
let passed=0;
const test=(name,fn)=>{fn();console.log('PASS '+name);passed++;};
test('Public JSON: inactive, empty pinData, no workflow/credential/webhook metadata',()=>{
 assert.equal(wf.active,false);assert.deepEqual(wf.pinData,{});
 for(const k of ['id','meta','versionId','tags','nodeGroups'])assert.ok(!(k in wf));
 for(const n of wf.nodes)for(const k of ['credentials','webhookId'])assert.ok(!(k in n));
 assert.equal(new Set(wf.nodes.map(n=>n.id)).size,wf.nodes.length);
 assert.equal(wf.nodes.filter(n=>n.type.endsWith('.stickyNote')).length,7);
 assert.equal(new Set(wf.nodes.filter(n=>n.type.endsWith('.stickyNote')).map(n=>n.parameters.color)).size,7);
 assert.equal(wf.nodes.filter(n=>!n.type.endsWith('.stickyNote')).length,14);
 assert.ok(!/[\w.+-]+@[\w.-]+\.[a-z]{2,}/i.test(JSON.stringify(wf)));
});
test('Every Code node compiles',()=>{for(const n of wf.nodes.filter(n=>n.type.endsWith('.code')))new Function('$input','$','$execution',n.parameters.jsCode);});
test('Graph matches expected triggers, send branch, preview branch',()=>{
 const main=['Configure','Read Leads','Select Overdue Leads','Send Allowed?'];
 const truePath=['Prepare Claims','Reserve Reminder','Re-read Leads','Verify Claims','Email Owner Digest','Prepare Sent Updates','Mark Reminder Sent'];
 const next=(name,port=0)=>wf.connections[name].main[port].map(e=>{assert.ok(byName[e.node]);assert.equal(e.type,'main');assert.equal(e.index,0);return e.node;});
 for(const trigger of ['Manual Test','Hourly Schedule'])assert.deepEqual(next(trigger),[main[0]]);
 for(let i=0;i<main.length-1;i++)assert.deepEqual(next(main[i]),[main[i+1]]);
 assert.deepEqual(next('Send Allowed?'),[truePath[0]]);
 assert.deepEqual(next('Send Allowed?',1),['Preview or Nothing Due']);
 for(let i=0;i<truePath.length-1;i++)assert.deepEqual(next(truePath[i]),[truePath[i+1]]);
 assert.ok(!wf.connections['Preview or Nothing Due']);assert.ok(!wf.connections['Mark Reminder Sent']);
});
test('Four Sheets nodes target same Configure ID and Leads tab',()=>{
 for(const n of wf.nodes.filter(n=>n.type.endsWith('.googleSheets'))){
   assert.equal(n.parameters.documentId.value,"={{ $('Configure').first().json.spreadsheetId }}");
   assert.equal(n.parameters.documentId.mode,'id');assert.equal(n.parameters.sheetName.mode,'name');assert.equal(n.parameters.sheetName.value,'Leads');
 }
 for(const name of ['Read Leads','Re-read Leads']){const n=byName[name];assert.equal(n.parameters.operation,'read');assert.equal(n.alwaysOutputData,true);assert.deepEqual(n.parameters.options.outputFormatting.values,{general:'UNFORMATTED_VALUE',date:'FORMATTED_STRING'});}
 assert.equal(byName['Re-read Leads'].executeOnce,true);
 for(const [name,cols] of [['Reserve Reminder',['lead_id','reminder_state','reminder_token','reminder_claimed_at']],['Mark Reminder Sent',['lead_id','reminder_state','reminder_token','reminder_sent_at']]]){
   const p=byName[name].parameters;assert.equal(p.operation,'update');assert.deepEqual(p.columns.matchingColumns,['lead_id']);assert.deepEqual(Object.keys(p.columns.value),cols);assert.equal(p.options.cellFormat,'RAW');
   for(const k of cols)assert.equal(p.columns.value[k],`={{ $json.${k} }}`);
 }
 assert.equal(byName['Email Owner Digest'].parameters.sendTo,'={{ $json.ownerEmail }}');
 assert.equal(byName['Send Allowed?'].parameters.conditions.conditions[0].leftValue,'={{ $json.sendAllowed }}');
});
test('Default placeholder fails closed',()=>assert.throws(()=>run('Configure'),/spreadsheet ID/));
test('Preview configured with no recipient',()=>assert.equal(preview.mode,'preview'));
test('Missing/invalid owner or multiple recipient rejected when sending',()=>{for(const email of ['', 'bad','owner@example.com,other@example.com','owner@example.com;other@example.com'])assert.throws(()=>conf('send_test',email),/owner inbox/);});
test('Test sends accept editor manual/test modes only',()=>{assert.equal(conf('send_test','owner@example.com',undefined,25,'manual').mode,'send_test');assert.throws(()=>conf('send_test','owner@example.com',undefined,25,'production'),/manual test/);});
test('Owner mode blocks simulated clock',()=>assert.throws(()=>conf('send_owner','owner@example.com'),/Clear demoClock/));
test('Owner mode uses real clock when deliberately configured',()=>{const cfg=conf('send_owner','owner@example.com','');assert.ok(Math.abs(cfg.nowMs-Date.now())<5000);});
test('Unknown mode and invalid limits fail closed',()=>{assert.throws(()=>conf('live','owner@example.com'),/Invalid mode/);for(const limit of [0,26,1.5])assert.throws(()=>conf('preview','',undefined,limit),/maxLeads/);});
test('Fixture: first preview exactly two leads, six exclusions, no send',()=>{const s=select(preview);assert.equal(s.dueCount,2);assert.equal(s.selectedCount,2);assert.equal(s.sendAllowed,false);assert.equal(s.skipped.length,6);assert.deepEqual(s.candidates.map(x=>[x.lead_id,x.ageHours]),[['DEMO-FU-OVERDUE',54],['DEMO-FU-BOUNDARY',24]]);assert.deepEqual(s.skipped.map(x=>x.reason),['Not yet 24 hours overdue','Status is not New','Reminder already sent or reserved','Reminder already sent or reserved','Invalid UTC timestamp','Not yet 24 hours overdue']);});
test('Preview branch returns the result unchanged',()=>{const s=select(preview);assert.deepEqual(run('Preview or Nothing Due',[s]),[s]);});
test('Empty sheet / empty item returns no send',()=>{assert.equal(select(send,[{}]).sendAllowed,false);assert.equal(select(send,[]).dueCount,0);});
test('Invalid / missing / duplicate IDs excluded',()=>{let r=rows();r.push({...r[0]});r.push({...r[1],lead_id:' bad id '});r.push({...r[1],lead_id:''});const out=select(send,r);assert.equal(out.selectedCount,1);assert.equal(out.skipped.filter(r=>r.reason==='Missing, invalid or duplicate ID').length,4);});
test('Blank/invalid timestamps excluded and partial reservation excluded',()=>{const r=rows();r[0].received_at='';r[1].reminder_token='existing';const s=select(send,r);assert.equal(s.dueCount,0);});
test('Manual Responded status suppresses reminder',()=>{const r=rows();r[0].status='Responded';assert.equal(select(send,r).selectedCount,1);});
test('Test mode excludes non-demo records even if overdue',()=>{const r=rows();r[0].source='Website';r[1].lead_id='REAL-LEAD';assert.equal(select(send,r).selectedCount,0);});
test('Lead cap: oldest selected first',()=>{const s=select({...send,maxLeads:1});assert.equal(s.dueCount,2);assert.equal(s.selectedCount,1);assert.equal(s.candidates[0].lead_id,'DEMO-FU-OVERDUE');});
test('Prepare Claims rejects preview, unauthorized send, and non-demo records',()=>{assert.throws(()=>run('Prepare Claims',[selection],{Configure:preview}),/not authorized/);assert.throws(()=>run('Prepare Claims',[{...selection,sendAllowed:false}],{Configure:send}),/not allowed/);assert.throws(()=>run('Prepare Claims',[{...selection,candidates:[{lead_id:'REAL',source:'Website'}]}],{Configure:send}),/Non-demo/);});
test('Two reserved rows receive Pending and same token',()=>{assert.equal(claims.length,2);for(const r of claims){assert.equal(r.reminder_state,'Pending');assert.equal(r.reminder_token,send.token);assert.equal(r.reminder_claimed_at,send.claimedAt);}});
test('Verify Claims creates single internal digest only to configured owner',()=>{assert.equal(digest.ownerEmail,'owner@example.com');assert.match(digest.subject,/^\[DEMO\] Lead follow-up reminder/);assert.match(digest.message,/DEMO-FU-OVERDUE \| 54 hours/);assert.match(digest.message,/DEMO-FU-BOUNDARY \| 24 hours/);assert.ok(!digest.message.includes('fictional@example.com'));});
test('Lost, changed or duplicated claim is rejected',()=>{assert.throws(()=>verify(reserved.filter(r=>r.lead_id!=='DEMO-FU-OVERDUE')),/Claim mismatch/);const r=structuredClone(reserved);r[0].reminder_token='other';assert.throws(()=>verify(r),/Claim mismatch/);assert.throws(()=>verify([...reserved,{...reserved[0]}]),/Claim mismatch/);});
test('Status, timestamp, reminder state, sent marker, or source change rejected before send',()=>{for(const [k,v] of [['status','Responded'],['received_at','2026-12-30T07:00:00.000Z'],['reminder_state','Sent'],['reminder_sent_at','already sent'],['source','Website']]){const r=structuredClone(reserved);r[0][k]=v;assert.throws(()=>verify(r),/Lead changed|Non-demo/);}});
test('Verify refuses preview or missing owner even if claims exist',()=>{assert.throws(()=>verify(reserved,preview),/No authorized/);assert.throws(()=>verify(reserved,{...send,ownerEmail:''}),/Invalid owner/);});
test('Missing Gmail message ID fails; no sent updates generated',()=>assert.throws(()=>run('Prepare Sent Updates',[{}],{Configure:send,'Verify Claims':digest}),/Gmail did not return/));
test('Mock Gmail success generates only four intended update fields',()=>{assert.equal(sent.length,2);for(const r of sent){assert.deepEqual(Object.keys(r),['lead_id','reminder_state','reminder_token','reminder_sent_at']);assert.equal(r.reminder_state,'Sent');assert.equal(r.reminder_token,send.token);assert.ok(Number.isFinite(Date.parse(r.reminder_sent_at)));}});
test('Simulated successful final updates preserve lead info',()=>{for(let i=0;i<fixture.length;i++){for(const key of headers.slice(0,9))assert.equal(finished[i][key],fixture[i][key]);if(i>=2)assert.deepEqual(finished[i],fixture[i]);}});
test('Repeat preview and test mode select zero, no duplicate digest',()=>{for(const cfg of [preview,send]){const s=select(cfg,finished);assert.equal(s.dueCount,0);assert.equal(s.selectedCount,0);assert.equal(s.sendAllowed,false);assert.equal(s.skipped.length,8);}});
console.log(`\n${passed} offline checks passed. No external API calls made.\nThis does not validate n8n's live importer, OAuth, Sheets write behavior, delivery, or concurrent execution.\nThe original private workflow was manually tested; this public variant must be tested in each viewer's own environment.`);
