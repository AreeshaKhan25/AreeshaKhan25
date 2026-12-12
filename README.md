<img src="https://capsule-render.vercel.app/api?type=waving&color=0:6E56CF,50:8B5CF6,100:2EA043&height=210&section=header&text=Areesha%20Khan&fontSize=52&fontColor=ffffff&fontAlignY=36&desc=Full-stack%20%C2%B7%20Applied%20ML%20%C2%B7%20Automation&descSize=18&descAlignY=56&animation=fadeIn" width="100%" alt="Areesha Khan, Software Engineer" />

<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=500&size=21&duration=3200&pause=900&color=8B5CF6&center=true&vCenter=true&width=620&height=45&lines=deterministic+before+clever;if+the+README+claims+it%2C+there+is+a+test+for+it;ship+it+somewhere+clickable" alt="deterministic before clever. if the README claims it, there is a test for it. ship it somewhere clickable." />

</div>

<br>

- 🎓 &nbsp;Final-year **BS Software Engineering** at COMSATS University Islamabad, Wah Campus
- 🏁 &nbsp;Most recent build: **[UniAxis](https://github.com/AreeshaKhan25/UniAxis-Smart-Campus-Portal)** — a university portal that survives registration day, built for **CITE 2026**
- 🔬 &nbsp;Also deep in **synthetic data generation**: copulas, utility scoring and privacy attacks
- 💬 &nbsp;Ask me about **deadlock detection**, **Gaussian copulas**, or wiring Stripe into a Flutter app
- 🧪 &nbsp;I like problems where the hard part is *proving* the thing works, not getting it to run
- 🌐 &nbsp;Portfolio: **[areeshakhan25.github.io](https://areeshakhan25.github.io/)**

<br>

<div align="center">

<img src="https://skillicons.dev/icons?i=py,ts,js,dart,php,html,css&theme=dark" alt="Python, TypeScript, JavaScript, Dart, PHP, HTML, CSS" />
<br>
<img src="https://skillicons.dev/icons?i=fastapi,react,nextjs,flutter,laravel,tailwind,sklearn&theme=dark" alt="FastAPI, React, Next.js, Flutter, Laravel, Tailwind, scikit-learn" />
<br>
<img src="https://skillicons.dev/icons?i=postgres,sqlite,firebase,docker,githubactions,vercel,git&theme=dark" alt="PostgreSQL, SQLite, Firebase, Docker, GitHub Actions, Vercel, Git" />

</div>

<br>

## Selected work

> The repositories below say *what* each project is. This says why it was worth building.

<table>
<tr>
<td width="34%" valign="top">

### [UniAxis](https://github.com/AreeshaKhan25/UniAxis-Smart-Campus-Portal)

</td>
<td valign="top">

Registration day is a concurrency problem wearing a web form. Fifty students hit the last seat
in the same second, and the interesting part was never the UI — it is **proving** that exactly
one of them gets it.

Seats are claimed by a single conditional `UPDATE` behind a `CHECK` constraint and a partial
unique index, so there is no read-then-write window to lose a race in. Fee challans carry
CSPRNG verification codes a bank teller can check without logging in. Date sheets refuse to
publish while a room or student clash still exists.

**50 concurrent requests · 4 seats · zero overbooking** &nbsp;·&nbsp; [**Live**](https://tekknights-cite-uniportal-2.onrender.com) &nbsp;·&nbsp; [Verify a challan](https://tekknights-cite-uniportal-2.onrender.com/verify-challan) &nbsp;·&nbsp; <sub>TekKnights entry, CITE 2026</sub>

</td>
</tr>
<tr>
<td valign="top">

### [DataSeed](https://github.com/AreeshaKhan25/DataSeed)

</td>
<td valign="top">

Anything can emit plausible-looking rows. The hard question is whether a model trained on
them survives contact with real data, so DataSeed **grades its own output** and refuses to
export when it fails.

Train-on-synthetic/test-on-real utility, Kolmogorov Smirnov fidelity, a membership inference
attack for leakage, and a detection AUC that catches the case where every column is
individually perfect while the joint structure is broken.

**317 tests · no GPU** &nbsp;·&nbsp; [Architecture](https://github.com/AreeshaKhan25/DataSeed/blob/main/docs/01-ARCHITECTURE.md)

</td>
</tr>
<tr>
<td valign="top">

### [CUIScheduler](https://github.com/AreeshaKhan25/cuischeduler)

</td>
<td valign="top">

Most OS coursework simulates the algorithms on fake processes. This runs them against
**real contention**, where actual students compete for actual lab rooms.

Banker's algorithm deciding whether a booking is safe to grant, a resource allocation graph
finding genuine cycles, and semaphores guarding a critical section that two people really can
hit at once.

[**Live**](https://cuischeduler.vercel.app) &nbsp;·&nbsp; [Developer guide](https://github.com/AreeshaKhan25/cuischeduler/blob/master/docs/DEVELOPER_GUIDE.md)

</td>
</tr>
<tr>
<td valign="top">

### [Campus Navigator](https://github.com/AreeshaKhan25/campus-navigator)

</td>
<td valign="top">

Multi-university, role-based campus wayfinding — because "turn left at the Central Lawn" is a
routing problem *and* a permissions problem.

Live OpenStreetMap routing with off-route detection and arrival thresholds, a pgvector-backed
RAG assistant over campus data, and an admin route editor so each university maintains its own
map instead of filing a ticket.

[**Live demo**](https://areeshakhan25.github.io/campus-navigator/) &nbsp;·&nbsp; Flutter · Supabase · pgvector

</td>
</tr>
<tr>
<td valign="top">

### [AeroTAXI](https://github.com/AreeshaKhan25/AeroTAXI)

</td>
<td valign="top">

The same airport transfer product, built **four times on purpose**: as a Flutter app, as a
Laravel site, as classical PHP with a hand-rolled router and no framework at all, and as a
production React 18 + TypeScript front end over an Express API with Stripe and an admin back
office.

Writing the no-framework one is what taught me which parts of a framework are load-bearing and
which are convenience.

[**Live (React)**](https://aerotaxi-uk.vercel.app) &nbsp;·&nbsp; [Flutter](https://github.com/AreeshaKhan25/AeroTAXI) &nbsp;·&nbsp; [Laravel](https://github.com/AreeshaKhan25/aerotaxi_WEB) &nbsp;·&nbsp; [Zero-dependency PHP](https://github.com/AreeshaKhan25/aerotaxi-php) &nbsp;·&nbsp; [React + TS](https://github.com/AreeshaKhan25/AeroTaxi-React)

</td>
</tr>
<tr>
<td valign="top">

### [Web Portfolio](https://github.com/AreeshaKhan25/web-assignments)

</td>
<td valign="top">

Eight pages, every layout flexbox and grid written by hand. No framework, no utility classes,
no build step.

Kept public because knowing what Tailwind is doing for you is worth more than knowing Tailwind.

[**Live**](https://areeshakhan25.github.io/web-assignments/)

</td>
</tr>
</table>

<br>

## GitHub

<div align="center">

<img src="https://img.shields.io/badge/TypeScript-23%25-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript 23 percent" />
<img src="https://img.shields.io/badge/Dart%20%2F%20Flutter-20%25-0175C2?style=for-the-badge&logo=dart&logoColor=white" alt="Dart and Flutter 20 percent" />
<img src="https://img.shields.io/badge/Python-19%25-3776AB?style=for-the-badge&logo=python&logoColor=white" alt="Python 19 percent" />
<img src="https://img.shields.io/badge/PHP%20%2F%20Laravel-15%25-777BB4?style=for-the-badge&logo=php&logoColor=white" alt="PHP and Laravel 15 percent" />
<img src="https://img.shields.io/badge/JavaScript-11%25-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript 11 percent" />
<img src="https://img.shields.io/badge/HTML%20%2F%20CSS-10%25-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML and CSS 10 percent" />

<sub>Share of 6.5 MB of code across sixteen public repositories. Python includes notebooks; PHP includes Blade.</sub>

<br>
<br>

<img height="170" src="https://streak-stats.demolab.com?user=AreeshaKhan25&theme=dark&hide_border=true&disable_animations=true&ring=8B5CF6&fire=2EA043&currStreakNum=c9d1d9&sideNums=c9d1d9&currStreakLabel=8B5CF6" alt="Contribution streak" />

</div>

<br>

<div align="center">

**Open to software engineering internships and junior roles.**

<a href="https://areeshakhan25.github.io/"><img src="https://img.shields.io/badge/Portfolio-8B5CF6?style=for-the-badge&logo=githubpages&logoColor=white" alt="Portfolio" /></a>
<a href="https://www.linkedin.com/in/areeshakhan12/"><img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" /></a>
<a href="https://github.com/AreeshaKhan25?tab=repositories"><img src="https://img.shields.io/badge/All_repositories-181717?style=for-the-badge&logo=github&logoColor=white" alt="Browse repositories" /></a>

</div>

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:2EA043,100:6E56CF&height=120&section=footer" width="100%" alt="" />
