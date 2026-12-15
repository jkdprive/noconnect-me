# NO CONNECT ME — noconnect.me

Veřejně přístupný statický web soukromého klubu. Doména je spravována u Hostingeru. Kontaktní formulář používá původní `mailto:` na MVP@noconnect.me; nevyžaduje server ani databázi.

## Varianta A: GitHub Pages + DNS u Hostingeru

1. Vytvořte nebo otevřete repozitář na GitHubu, větev `main`.
2. Nahrajte celý rozbalený obsah tohoto ZIP do kořene repozitáře, včetně složky `.github/workflows/` se souborem `pages.yml`, `tools/`, `assets/`, `package.json`, `CNAME` a `.nojekyll`. Nepoužívejte ZIP jako jediný soubor v repozitáři.
3. V **Settings → Pages → Build and deployment → Source** vyberte **GitHub Actions** (nikoli Deploy from a branch). Tím se použije přiložený workflow, který automaticky nainstaluje veřejně dostupné fonty Fontsource, vytvoří `dist/` a nasadí web. Návštěvníci nebudou načítat fonty od Googlu ani z CDN.
4. V **Settings → Pages → Custom domain** zadejte `noconnect.me` a uložte. Pokud se workflow nerozběhne automaticky, otevřete **Actions → Deploy NO CONNECT ME → Run workflow → main**. Zkontrolujte úspěšný běh build a deploy.
5. V Hostinger hPanel otevřete **Domains → noconnect.me → DNS / Nameservers → DNS records** (případně Manage DNS). Pokud doména používá DNS Hostingeru, nastavte:

   | Typ | Name | Value / Target | TTL |
   | --- | --- | --- | --- |
   | A | @ | 185.199.108.153 | 3600 |
   | A | @ | 185.199.109.153 | 3600 |
   | A | @ | 185.199.110.153 | 3600 |
   | A | @ | 185.199.111.153 | 3600 |
   | CNAME | www | jkdprive.github.io | 3600 |

   Bez názvu repozitáře a bez `https://`. Odstraňte pouze konfliktní webové záznamy pro `@` a `www` (např. A/AAAA/ALIAS parkovací stránky, starý CNAME). Nepřepisujte MX, SPF, DKIM, DMARC ani ostatní záznamy pro e-mail. Pokud existuje omezující CAA, musí povolovat Let's Encrypt. Nameservery není nutné měnit, pokud již DNS spravuje Hostinger.
6. Po úspěšné DNS kontrole v GitHub Pages zapněte **Enforce HTTPS**. Ověřte obě adresy a kontaktní okno. Pro ochranu proti převzetí domény doporučujeme také ověření domény v nastavení GitHub účtu/organizace (Pages → Add a domain; GitHub poskytne konkrétní TXT záznam).

## Varianta B: Webhosting přímo u Hostingeru (bez GitHub Pages)

Tato varianta vyžaduje aktivní hostingový tarif, samotná registrace domény nestačí. Na počítači s Node.js 22 spusťte v rozbalené složce `npm install` a následně `npm run build`. Vznikne složka `dist/` obsahující kompletní statický web s lokálními fonty a jejich licencemi. Obsah této složky nahrajte do `public_html` daného webu přes Hostinger **Websites → Manage site → Files → File Manager**. Soubory `CNAME` a `.nojekyll` nejsou u přímého hostingu potřeba. Nastavte DNS podle hodnot přidělených konkrétním hostingovým tarifem (nikoli IP GitHubu) a aktivujte SSL/HTTPS.

## Lokální náhled a fonty

`index.html` funguje i přímo bez sestavení, ale v takovém případě používá systémové náhradní fonty. Pro věrný náhled nejprve spusťte sestavení, pak otevřete `dist/index.html` nebo použijte lokální HTTP server. Fonty Cinzel, Cormorant Garamond a Montserrat se při sestavení získají z balíčků Fontsource a jsou uloženy pod `dist/assets/fonts/` s licencemi SIL OFL. Sestavení vyžaduje připojení k npm registru; samotný nasazený web již nevyžaduje externí zdroje.
