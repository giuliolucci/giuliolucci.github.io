# giuliolucci.github.io

Personal academic website of Giulio Lucci. The whole site is the single file `index.html`.

## Preview the site
Click **Code → Download ZIP**, unzip, and double-click `index.html`: it opens in your browser exactly as it will look online.

## Edit a file on github.com
Open the file, click the **pencil icon** (top right), make the change, then click **Commit changes**.

## Add a new paper
In `index.html`, find the list that starts with `const PUBS = [`. Each paper is one block like this:

```js
  { key:"Lucci_2027", type:"article", year:"2027",
    authors:["G. Lucci","P. Nardinocchi"],
    title:"Title of the paper",
    venue:"Journal name", details:"volume, article number",
    doi:"10.xxxx/xxxxx", pdf:"pdf/Lucci_2027.pdf", arxiv:"", abstract:"" },
```

Copy an existing block, paste it in the right position (newest first), and change the fields.
- `type`: `"article"`, `"chapter"` or `"thesis"`
- `pdf`: link to a PDF (leave `""` if none); `oa:true` marks open-access papers
- `abstract`: paste the abstract between the quotes

Keep the comma at the end of each block.

## Upload PDFs, CV and images
**Add file → Upload files**, drag the file in, then **Commit changes**.
- Papers go in the `pdf/` folder, the full CV in `cv/` (named `Lucci_CV.pdf`), images in `img/`.
- To put a file inside a folder that doesn't exist yet: drag the whole folder from your computer into the upload page.

## Add a news item
In `index.html`, find `<dl class="news">` and copy a line like:

```html
<dt>Nov 2026</dt><dd>Text of the news item.</dd>
```

## Going online (when ready)
1. **Settings → General → Danger Zone → Change visibility → Public**.
2. **Settings → Pages**: under *Build and deployment*, choose *Deploy from a branch*, branch **main**, folder **/ (root)**, then **Save**.
3. After a minute or two the site is live at <https://giuliolucci.github.io>.
