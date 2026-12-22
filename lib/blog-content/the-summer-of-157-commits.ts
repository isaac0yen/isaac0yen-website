export function getTheSummerOf157CommitsContent(): string {
  return `<article class="blog-prose">
    <p>I thought I wanted a standard 9–5.</p>

    <p>I had been working remotely as a software engineer for about four years, and I was genuinely looking forward to something different for my SIWES — an office, a team, a routine, the whole "normal job" experience. Then Lagos reminded me that nothing is ever that simple. Why is Lagos so hard to move around? 😭</p>

    <p>From 3 August to 30 October 2026, I did my Students' Industrial Work Experience Scheme (SIWES) at <a href="https://www.qucoon.com/" target="_blank" rel="noopener noreferrer">QuCoon Limited</a>, Churchgate Towers 2, Victoria Island, Lagos. I was on the Backend Engineering team, working in Kotlin and Spring Boot. Thirteen weeks, two backend systems, and <strong>157 commits</strong> later, I walked out five times the engineer I was when I walked in.</p>

    <p>This is the story of that summer — the work, the traffic, the burnout, and everything else that happened at the same time.</p>

    <h2>Before Day 1: Kotlin, during exams</h2>

    <p>QuCoon is a global technology and management consulting firm working across cloud, AI, custom software engineering, digital transformation, and more. I got placed there through the University of Ilorin's Information Technology Students Association (ITSA) SIWES programme, and honestly, I couldn't wait to start.</p>

    <p>There was just one small problem: the backend team worked in Kotlin, and I hadn't written Kotlin seriously before. So I had to learn it months before resuming — legit during my second-semester exam period. 😂 I still remember juggling exam prep with Kotlin syntax and Spring Boot concepts, hoping it would all click by the time I showed up in Lagos. It did, eventually, but those first weeks were a lot.</p>

    <figure class="blog-figure">
      <img src="/assets/blog/the-summer-of-157-commits/qucoon-office.webp" width="800" height="477" alt="Isaac Oyeniyi in the QuCoon office in Victoria Island, Lagos" class="w-full" />
      <figcaption class="blog-caption">Early days at the QuCoon office in Victoria Island.</figcaption>
    </figure>

    <h2>The Lagos reality check</h2>

    <p>I wanted the standard 9–5 experience. Lagos had other plans.</p>

    <p>The commute to and from Victoria Island was the hardest part of the entire programme. Some days I got home between 9 and 10 p.m. after leaving the office. I fell sick twice during my SIWES, and eventually my attendance had to change from every day to three days a week. It affected how much time I could spend on the work, and it meant I had to plan my days much more carefully than I would have liked.</p>

    <figure class="blog-figure">
      <img src="/assets/blog/the-summer-of-157-commits/churchgate-towers.webp" width="1080" height="1080" alt="Churchgate Towers in Victoria Island, Lagos, home of the QuCoon office" class="w-full" />
      <figcaption class="blog-caption">Churchgate Towers, Victoria Island — the building where I spent the summer.</figcaption>
    </figure>

    <p>But even with all of that, I really couldn't have asked for a better experience. I met people, worked with teams, burnt out, launched a product, cooked beans, and somehow still finished with a smile. The days were long, but the people made them easier.</p>

    <h2>What I actually built</h2>

    <p>My offer letter listed my roles as software engineering, architecture, and research. In practice, most of my time went into two backend systems the company works on: the Rubies Insurance backend and the FSDH Custody backend. Both are written in Kotlin with Spring Boot and run on AWS. Working on them meant reading large existing codebases, following a strict review and release process, and handling rules that carry real money and real customers.</p>

    <p>The stack across both projects included Kotlin, Spring Boot, AWS Lambda, API Gateway, SAM, Amazon EventBridge, Gradle, Azure Pipelines, JDBI, Flyway, SQL Server, SendGrid, AWS Rekognition, Firebase Cloud Messaging, and the Google Maps API. More importantly, I learned how insurance and financial rules actually turn into code.</p>

    <h2>Rubies Insurance: from consumer features to the B2B portal</h2>

    <p>Rubies Insurance is the product behind Rubies Insurance's consumer app, public website, business portal, and staff back office. It is a Spring Boot service written in Kotlin, running on AWS Lambda behind API Gateway. I made <strong>89 commits</strong> to this project between 10 August and 28 October 2026.</p>

    <p>I started on the consumer side of the platform, mostly closing gaps against the product requirements. I added KYC tiers, NIN slip checks, and liveness checks, beneficiaries, claim types, a referral reward feature, a document vault, and notification settings. I worked on subscription renewal and reactivation, receipts, a payment transaction export, and location lookup for claims. I also corrected premium calculations, including the Tenant add-on rates confirmed by the insurance team, and priced the Permanent Disability and Critical Illness add-ons. I wrote and cleaned up documentation too — an endpoint audit, architecture decision records for the sprint, and a deployment guide for the v2.0 release.</p>

    <p>By late August, my focus shifted to the business portal. Companies can register and sign in. Each team member gets their own login and role, with a permission check on every endpoint. A company can add members one by one or upload a CSV file of members, search through them, view the product catalogue and premium rates, compare quote options, and create a policy once payment is made. The dashboard shows statistics, recent policies, an activity feed, and a notification bell. The vault holds policy documents. Claims can be created and moved through their stages, and renewals show when the next premium is due and when a policy will lapse. Every business event sends an email to the company and to the Rubies team.</p>

    <p>Because the portal takes money, I also worked on the payment side. Bank webhooks are now checked before the system acts on them. The price charged is always the one the server works out, not the one sent by the client. Payout name checks send the bank code, claims can only be seen by their owner, admin routes accept only admin tokens, and claims are only accepted for registered members.</p>

    <p>October covered a few more things: KYC consent, so customers must agree to the terms before buying Rubies Shield or Motorcycle and Tricycle cover, with the system recording which version they agreed to; concurrency checks, so a payment cannot collide with a renewal or activate a policy for an empty sheet; moving eight emails and the database-backed templates into template files in the repository, with escaped placeholders; and a form upload for B2B claims with incident date validation. My last Rubies commit added a seven-day maximum period for virtual account number expiry.</p>

    <h2>FSDH Custody: when the system is already live</h2>

    <p>In October, I also moved onto the FSDH Custody backend, which runs the back office of a securities custody business. It handles client accounts, trades, holdings, collateral, coupon and dividend payments, income tax, reconciliation, billing, and reports. I made <strong>68 commits</strong> to it between 1 and 27 October 2026.</p>

    <p>Most of the work here was bug fixes and corrections, because the system was already live and users had found problems. The end-of-day process was a big part of it: about ten automated stages, from pre-checks and trade cut-off through settlement, positions, reconciliation, compliance, corporate actions, income tax, billing, and report generation. I made failures visible so operations can see which stage failed and retry it, and I fixed the numbers it produces — settled amounts are counted once per currency, opening and closing positions were corrected, and reconciliation and billing accept processed days and not only approved days.</p>

    <p>There was also billing and invoicing: one invoice per client per currency each month, the ability to invoice a single client on its own, safekeeping fees recalculated over a date range, old-formula fees removed, CSDR penalties charged without VAT, and cleaner invoice PDFs and emails. On the corporate actions side, I worked on Eurobond record dates that repeat yearly, foreign-currency coupons using their own record date, incomplete bonds checked for due coupons, stub-period and month-end bonds shown as due, and trades without a price counted at face value instead of zero after a user acceptance test caught the problem.</p>

    <p>I also worked on the arbitrage approval queue — linked buy and sell trades that must be approved together, with a creator unable to approve their own legs — and on reports and exports so the PDF, Excel, and CSV downloads match what the screen shows.</p>

    <p>Two things from FSDH still stick with me. The first was an incident where an end-of-day run failed with the message "already exists with status: COMPLETED". The cause was that the system's business date had drifted about three weeks behind the real date. We corrected the date and fixed two related faults: the scheduler's catch-up default included today when it should stop at yesterday, and a retry failed because the code did not use the application's configured JSON mapper for dates. We never established why the date drifted, because the logs from that period were not available.</p>

    <p>The second was learning that scheduled jobs in the custody system do not run on their own. The service runs on AWS Lambda, which only executes when a request arrives, so a normal Spring scheduler never fires. Amazon EventBridge invokes the Lambda on a timetable, and a dispatcher routes each call to the right job: the end-of-day run, the daily safekeeping fee accrual, the monthly invoicing, and the backup trigger. If an EventBridge rule is disabled or wrongly set up, the job simply does not run and no error is raised. That was a humbling lesson in checking infrastructure directly instead of assuming silence means everything is fine.</p>

    <p>I left handover notes for the things still open: a final end-of-day rerun, EventBridge rules to verify in the AWS console, withholding tax on equities, the SUKUK profit rate, and the backup snapshot stub. A good engineer doesn't just finish their tasks; they make sure the next person knows what is left.</p>

    <h2>The summer that clashed with everything else</h2>

    <p>Here is the part that made the summer feel unreal: SIWES was not the only thing happening.</p>

    <p>While all of this was going on, I hosted an AI workshop organized by Future Skills Education Varsity, showed up for my startup's exhibition at GITEX Nigeria, got elected as Software Director for the Information Technology Students Association (ITSA), watched <a href="https://mygenius.ng" target="_blank" rel="noopener noreferrer">mygenius.ng</a> launch more features for our 1,000+ users, and built and launched <a href="https://jola.fusevarsity.com" target="_blank" rel="noopener noreferrer">jola.fusevarsity.com</a>. I attended events, spoke at two others, and somehow still made it to the office.</p>

    <figure class="blog-figure">
      <img src="/assets/blog/the-summer-of-157-commits/gitex-fuse-booth.webp" width="810" height="1080" alt="Isaac Oyeniyi and the FUSE Varsity team at their GITEX Nigeria exhibition booth" class="w-full" />
      <figcaption class="blog-caption">At GITEX Nigeria with the FUSE Varsity team — one of the many things happening at the same time as SIWES.</figcaption>
    </figure>

    <p>Genuinely, I was tired and stressed out. I was working nonstop. 😂 There were weeks where everything felt like it was happening at once, and I was just trying to keep up with all of it. But looking back, I'm proud that I didn't drop any of it. SIWES gave me a foundation, and the other things reminded me why I build in the first place.</p>

    <h2>157 commits and five times the engineer</h2>

    <p>If I had to point to what changed in me, it's not just the Kotlin or the Spring Boot. It's that I now understand how a real engineering team ships software. I understand why code review matters. I understand why financial and insurance rules need so much checking before release. I understand how a small wording change in an email template can affect what a customer reads, and why some tests read source files as text to check that wording. I understand why manual database steps are part of a release checklist. I understand how to read a large codebase, ask better questions, and leave things better documented than I found them.</p>

    <p>I made 157 commits across two production-minded systems, and I ended up five times the engineer I was when I started. That is not me being dramatic; that is just what the work did to me.</p>

    <figure class="blog-figure">
      <img src="/assets/blog/the-summer-of-157-commits/last-day-team.webp" width="768" height="1020" alt="Isaac Oyeniyi with two colleagues at the QuCoon office on his last day of SIWES" class="w-full" />
      <figcaption class="blog-caption">Last day at QuCoon. Grateful for the people who made the summer worth it.</figcaption>
    </figure>

    <p>I want to thank Chukwuma Akunyili for allowing me to push past my limits without restrictions. Everyone needs a Chukwuma in their life. I'm super grateful for everything I learned from you and for how good you are at your craft — you made the experience worth it. Thank you to Yinka Daramola for building the perfect place for growth and innovation; it was hard to keep up sometimes because the execution and speed are at a hundred, but it was an honour to be part of the team. Thank you to Siyanbola Adetu, Adeoluwayemi Ogunmiluyi, and Enjeghe Onukak for working with me on various products, and to Aliu Muibi-hammed and Emmanuella Etuk for your time and our conversations. Thank you to Oo Nwoye for the opportunity and the surprise visit this week. 😂 And thank you to all the friends I made at QuCoon who made the long days easier.</p>

    <p>Cheers to more things to achieve, and impact to be made. ✨</p>
  </article>`;
}
