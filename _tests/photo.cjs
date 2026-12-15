// Offline contract test. No uploads, account access or model calls.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '..');
const api = fs.readFileSync(path.join(root, 'api/photo-tool-finder.js'), 'utf8');
const ui = fs.readFileSync(path.join(root, 'photo-tool-finder.html'), 'utf8');
for (const source of [api,ui]) {
  for (const [,file] of source.matchAll(/\/([\w-]+\.html)/g)) {
    assert.ok(fs.existsSync(path.join(root,file)), file);
  }
}
async function test(retry) {
  let calls = 0;
  const context = vm.createContext({
    process:{env:{}}, console,
    fetch: async (_, options) => {
      const body = JSON.parse(options.body);
      for (const field of ['primary_category','secondary_category']) {
        assert.ok(body.text.format.schema.properties[field].enum.includes('adhesives'));
      }
      assert.match(body.input[0].content[0].text, /- adhesives/);
      calls++;
      const category = retry && calls === 1 ? 'unknown' : 'adhesives';
      return {ok:true,json:async () => ({output_text:JSON.stringify({
        primary_category:category,primary_confidence:category === 'unknown' ? 0 : .95,
        secondary_category:'robotics',secondary_confidence:.1,visible_clues:['heated glue hose']
      })})};
    }
  });
  vm.runInContext(api.replace('export default ', ''), context);
  const result = await context.handler({method:'POST',body:{imageBase64:'stub'}},{
    setHeader(){}, status(code){assert.equal(code,200);return this;},json(data){return data;}
  });
  assert.equal(calls,retry ? 2 : 1);
  assert.equal(result.primary_url,'/adhesives.html');
  assert.ok(result.suggested_links.some(link => link.url === '/adhesive-usage-calculator.html'));
}
Promise.all([test(true),test(false)]).then(() => console.log('Photo routes and mocked classifications passed'));
