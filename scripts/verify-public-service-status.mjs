import test from "node:test";
import assert from "node:assert/strict";
import {publicIncidents,normalizeReport,summarize,dailyHistory,loadPublicStatus} from "../src/lib/public-service-status.mjs";
const now=Date.parse("2026-12-13T18:00:00Z");
const report=indicator=>({status:{indicator},page:{updated_at:new Date(now).toISOString()},secret:"never export"});
test("provider state mapping",()=>{for(const [a,b] of Object.entries({none:"operational",minor:"degraded",major:"partial",critical:"outage",maintenance:"maintenance",other:"unknown"}))assert.equal(normalizeReport(report(a),now),b)});
test("missing or malformed evidence unknown",()=>{assert.equal(normalizeReport({},now),"unknown");assert.equal(normalizeReport({status:{indicator:"none"}},now),"unknown");assert.equal(summarize(["operational","unknown"]),"unknown");assert.equal(summarize(["unknown","outage"]),"outage")});
test("no fabricated historical data and Bangkok date",()=>{const days=dailyHistory("operational",now);assert.equal(days.length,30);assert.equal(days.filter(d=>d.state==="unknown").length,29);assert.equal(days.at(-1).day,"2026-12-14")});
test("failed sources are unknown and provider payload is not exposed",async()=>{let n=0;const data=await loadPublicStatus(async()=>{n++;if(n===1)return {ok:true,json:async()=>report("none")};throw Error("network")},now);assert.equal(data.state,"unknown");assert.equal(data.services[0].state,"operational");assert.equal(data.services[1].state,"unknown");assert.ok(!JSON.stringify(data).includes("secret"));});

test("never reuse a previous successful response when upstream fails",async()=>{let failed=false;const request=async(_url,options)=>{assert.equal(options.cache,"no-store");assert.equal(options.next,undefined);if(failed)throw Error("offline");return {ok:true,json:async()=>report("none")}};assert.equal((await loadPublicStatus(request,now)).state,"operational");failed=true;const next=await loadPublicStatus(request,now+301000);assert.equal(next.state,"unknown");assert.ok(next.services.every(s=>s.days.every(d=>d.state==="unknown")));});

test("incident projection exposes bounded public text only",()=>{const result=publicIncidents({incidents:[{name:"Connectivity",privateKey:"hidden",incident_updates:[{body:"Investigating",updated_at:"2026-12-13T12:00:00Z",privateKey:"hidden"}]}]});assert.equal(result[0].title,"Connectivity");assert.equal(result[0].detail,"Investigating");assert.ok(!JSON.stringify(result).includes("hidden"));assert.deepEqual(publicIncidents({}),[]);});
