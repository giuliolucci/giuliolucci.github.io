# giuliolucci.github.io

Personal academic website of Giulio Lucci.

| File | What it contains |
|---|---|
| `index.html` | Home page: header, About, News, Contact |
| `publications.html` | Publications list |
| `cv.html` | Curriculum vitae |
| `style.css` | Colours, fonts and layout shared by all pages |
| `site.js` | Small script that shows the email address |
| `img/` | Banner and other images |
| `pdf/`, `cv/` | Papers (accepted manuscripts) and the full CV |

## Preview the site
With GitHub Desktop, open the repository folder on your computer and double-click `index.html`.
Without it: **Code → Download ZIP**, unzip, double-click `index.html`.

## Edit a file on github.com
Open the file, click the **pencil icon** (top right), make the change, then click **Commit changes**.

## Add a new paper (`publications.html`)
Find the list that starts with `const PUBS = [`. Each paper is one block like this:

```js
  { key:"Lucci:2027", type:"article", year:"2027",
    authors:["G. Lucci","P. Nardinocchi"],
    title:"Title of the paper",
    venue:"Journal name", details:"volume, article number",
    doi:"10.xxxx/xxxxx", pdf:"pdf/Lucci_2027.pdf", arxiv:"", abstract:"" },
```

Copy an existing block, paste it in the right position (newest first), and change the fields.
- `key`: the BibTeX citation key, written as `Surname:Year` (add a, b… if the same first author has two papers in one year)
- `type`: `"article"`, `"chapter"`, `"proceedings"`, `"thesis"` or `"submitted"` (under review)
- `pdf`: link to a PDF (leave `""` if none); `oa:true` marks open-access papers
- `abstract`: paste the abstract between the quotes
- `supp`: link to supplementary material (adds a *Supplementary* button)
- `ssrn`: link to a preprint on SSRN (adds an *SSRN* button)

Keep the comma at the end of each block.

## Add a news item (`index.html`)
Find `<ul class="newslist" id="newslist">` and add a new line at the top (newest first).
Only the first 5 items are shown; the rest go under "Show older news" automatically.

An item that opens when clicked:

```html
<li><time>Nov 2026</time><details><summary>Short headline</summary><div class="news-more">A few more details, with <a href="https://...">links</a> if needed.</div></details></li>
```

A headline-only item:

```html
<li><time>Nov 2026</time><div class="news-head">Short headline</div></li>
```

To hide an item without deleting it, wrap it in `<!-- ... -->`.

## Upload PDFs, CV and images
**Add file → Upload files**, drag the file (or a whole folder) in, then **Commit changes**.
Papers go in `pdf/`, the CVs in `cv/` (named `Lucci_CV_EN.pdf` and `Lucci_CV_IT.pdf`), images in `img/`.

## Going online (when ready)
1. **Settings → General → Danger Zone → Change visibility → Public**.
2. **Settings → Pages**: under *Build and deployment*, choose *Deploy from a branch*, branch **main**, folder **/ (root)**, then **Save**.
3. After a minute or two the site is live at <https://giuliolucci.github.io>.
