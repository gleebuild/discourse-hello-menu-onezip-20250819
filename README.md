# discourse-hello-menu-onezip-20250819

Single plugin that:
- Adds a **Hello** tab to the top navigation (next to 最新/分类)
- Provides a server-rendered page at **/hello** (with Discourse header/styles)

## Install (host)
```bash
cd /var/discourse/plugins
unzip discourse-hello-menu-onezip-20250819.zip
cd /var/discourse && sudo ./launcher rebuild app
```

After rebuild, open `/` and you will see a **Hello** tab. Clicking it will full-page load `/hello`.
