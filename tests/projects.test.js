import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProjects, normalizeProjects, projectConfig } from '../lib/project-source.js';

test('unconfigured repository preserves all 13 project records, including missing-photo Mandap', async () => {
  const rows = await loadProjects();
  assert.equal(rows.length, 13);
  assert.equal(rows[0].title, 'Classical Residency');
  assert.deepEqual(rows.find(p=>p.id===12).images,[]);
});
test('configured Supabase uses publishable key, sort and published filter', async () => {
  const result = await loadProjects({url:'https://example.supabase.co',key:'sb_publishable_test',fetcher:async (url,opts)=>{
    const endpoint = new URL(url);
    assert.equal(endpoint.pathname,'/rest/v1/projects');
    assert.equal(endpoint.searchParams.get('published'),'eq.true');
    assert.equal(endpoint.searchParams.get('order'),'sort_order.asc,id.asc');
    assert.equal(opts.headers.apikey,'sb_publishable_test');
    assert.equal(opts.headers.Authorization,undefined);
    return {ok:true,json:async()=>[{id:1,title:'Database project',published:true,sort_order:1,images:['/images/project.png']},{id:2,title:'Draft',published:false,sort_order:2}]};
  }});
  assert.equal(result.length,1);
  assert.equal(result[0].title,'Database project');
});
test('empty database never resurrects seed data',async()=>{
  assert.deepEqual(await loadProjects({url:'https://example.supabase.co',key:'test',fetcher:async()=>({ok:true,json:async()=>[]})}),[]);
});
test('database failures and partial config reject instead of using stale seed',async()=>{
  await assert.rejects(loadProjects({url:'https://example.supabase.co'}),/Configure both/);
  await assert.rejects(loadProjects({url:'https://example.supabase.co',key:'test',fetcher:async()=>({ok:false,status:503})}),/HTTP 503/);
});
test('invalid or directory image values are excluded',()=>{
  const [p]=normalizeProjects([{id:1,title:'Photo',published:true,sort_order:1,images:['/images/','javascript:alert(1)','/images/photo.jpg','https://example.com/image.jpg']}]);
  assert.deepEqual(p.images,['/images/photo.jpg','https://example.com/image.jpg']);
});

test('standard Supabase Next.js environment variables work as a complete pair',()=>{
  assert.deepEqual(projectConfig({NEXT_PUBLIC_SUPABASE_URL:' https://example.supabase.co ',NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY:' sb_publishable_test '}),{url:'https://example.supabase.co',key:'sb_publishable_test'});
});
test('server-only pair takes precedence without silently mixing environments',()=>{
  assert.deepEqual(projectConfig({SUPABASE_URL:'https://server.supabase.co',SUPABASE_PUBLISHABLE_KEY:'server-key',NEXT_PUBLIC_SUPABASE_URL:'https://other.supabase.co',NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY:'other-key'}),{url:'https://server.supabase.co',key:'server-key'});
  assert.throws(()=>projectConfig({SUPABASE_URL:'https://server.supabase.co',NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY:'other-key'}),/Configure both SUPABASE/);
  assert.throws(()=>projectConfig({NEXT_PUBLIC_SUPABASE_URL:'https://example.supabase.co'}),/Configure both NEXT_PUBLIC/);
});
