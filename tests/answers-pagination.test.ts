import {describe,it,expect} from "vitest";
import {GET} from "../src/app/answers.json/route";
describe("bounded public answer feed",()=>{
 it("preserves discovery and returns bounded, distinct pages",async()=>{
  const first=await GET(new Request("https://giria-ai.volponi.tech/answers.json"));
  expect(first.status).toBe(200);
  const body=await first.json();
  expect(body.itemCount).toBe(body.dataFeedElement.length);
  expect(body.itemCount).toBeLessThanOrEqual(250);
  expect(body.totalItems).toBeGreaterThan(body.itemCount);
  expect(body.pagination.next).toContain("page=2");
  expect(Buffer.byteLength(JSON.stringify(body))).toBeLessThan(4*1024*1024);
  const second=await (await GET(new Request(body.pagination.next))).json();
  expect(second.pagination.page).toBe(2);
  expect(second.totalItems).toBe(body.totalItems);
  const ids=new Set(body.dataFeedElement.map((x:{"@id":string})=>x["@id"]));
  expect(second.dataFeedElement.every((x:{"@id":string})=>!ids.has(x["@id"]))).toBe(true);
 });
 it("rejects invalid and out of range pages",async()=>{
  for(const page of ["0","NaN","-1","99999999","1.5"]) expect((await GET(new Request("https://giria-ai.volponi.tech/answers.json?page="+page))).status).toBe(400);
 });
});
