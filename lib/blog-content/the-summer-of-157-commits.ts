export function getTheSummerOf157CommitsContent(): string {
  return `<article class="blog-prose">
    <p>I thought I wanted a standard 9-5.</p>

    <p>I had been working remotely as a software engineer for about four years, and I was genuinely looking forward to something different for my SIWES: an office, a team, a routine, the whole "normal job" experience.</p>

    <p>Then Lagos reminded me that nothing is ever that simple. Why is Lagos so hard to move around? 😭</p>

    <p>From 3 August to 30 October 2026, I did my Students' Industrial Work Experience Scheme (SIWES) at <a href="https://www.qucoon.com/" target="_blank" rel="noopener noreferrer">QuCoon Limited</a>, Churchgate Towers 2, Victoria Island, Lagos.</p>

    <p>I was on the Backend Engineering team, working in Kotlin and Spring Boot.</p>

    <p>Thirteen weeks, two backend systems, and <strong>157 commits</strong> later, I walked out five times the engineer I was when I walked in.</p>

    <p>This is the story of that summer. The work. The traffic. The burnout. And everything else that happened at the same time.</p>

    <h2>Before Day 1: Kotlin, during exams</h2>

    <p>QuCoon is a global technology and management consulting firm working across cloud, AI, custom software engineering, digital transformation, and more.</p>

    <p>I got placed there through the University of Ilorin's Information Technology Students Association (ITSA) SIWES programme, and honestly, I couldn't wait to start.</p>

    <p>There was just one small problem: the backend team worked in Kotlin, and I hadn't written Kotlin seriously before.</p>

    <p>So I had to learn it months before resuming. Legit during my second-semester exam period. 😂</p>

    <p>I still remember juggling exam prep with Kotlin syntax and Spring Boot concepts, hoping it would all click by the time I showed up in Lagos. It did, eventually, but those first weeks were a lot.</p>

    <figure class="blog-figure">
      <img src="/assets/blog/the-summer-of-157-commits/qucoon-office.webp" width="800" height="477" alt="Isaac Oyeniyi in the QuCoon office in Victoria Island, Lagos" class="w-full" />
      <figcaption class="blog-caption">Early days at the QuCoon office in Victoria Island.</figcaption>
    </figure>

    <h2>The Lagos reality check</h2>

    <p>I wanted the standard 9-5 experience. Lagos had other plans.</p>

    <p>The commute to and from Victoria Island was the hardest part of the entire programme. Some days I got home between 9 and 10 p.m. after leaving the office.</p>

    <p>I fell sick twice during my SIWES, and eventually my attendance had to change from every day to three days a week. It affected how much time I could spend on the work, and it meant I had to plan my days much more carefully than I would have liked.</p>

    <figure class="blog-figure">
      <img src="/assets/blog/the-summer-of-157-commits/churchgate-towers.webp" width="1080" height="1080" alt="Churchgate Towers in Victoria Island, Lagos, home of the QuCoon office" class="w-full" />
      <figcaption class="blog-caption">Churchgate Towers, Victoria Island - the building where I spent the summer.</figcaption>
    </figure>

    <p>But even with all of that, I really couldn't have asked for a better experience.</p>

    <p>I met people, worked with teams, burnt out, launched a product, cooked beans, and somehow still finished with a smile. The days were long, but the people made them easier.</p>

    <h2>What I actually built</h2>

    <p>My offer letter listed my roles as software engineering, architecture, and research.</p>

    <p>In practice, most of my time went into two backend systems the company works on: the Rubies Insurance backend and the FSDH Custody backend.</p>

    <p>Both are written in Kotlin with Spring Boot and run on AWS. Working on them meant reading large existing codebases, following a strict review and release process, and handling rules that carry real money and real customers.</p>

    <p>Here are some of the tools and technologies I used across both projects:</p>

    <ul>
      <li><strong>Languages and frameworks:</strong> Kotlin, Spring Boot</li>
      <li><strong>AWS:</strong> Lambda, API Gateway, SAM, Amazon EventBridge</li>
      <li><strong>Build and CI:</strong> Gradle, Azure Pipelines</li>
      <li><strong>Databases and migrations:</strong> JDBI, Flyway, SQL Server</li>
      <li><strong>Integrations:</strong> SendGrid, AWS Rekognition, Firebase Cloud Messaging, Google Maps API</li>
    </ul>

    <p>More importantly, I learned how insurance and financial rules actually turn into code. (Not like I didn't know before 😂)</p>

    <h2>Rubies Insurance: from consumer features to the B2B portal</h2>

    <p>Rubies Insurance is the product behind Rubies Insurance's consumer app, public website, business portal, and staff back office. It is a Spring Boot service written in Kotlin, running on AWS Lambda behind API Gateway.</p>

    <p>I made <strong>89 commits</strong> to this project between 10 August and 28 October 2026.</p>

    <p>I started on the consumer side of the platform, mostly closing gaps against the product requirements. Some of the things I worked on:</p>

    <ul>
      <li>KYC tiers, NIN slip checks, liveness checks, beneficiaries, claim types, a referral reward feature, a document vault, and notification settings.</li>
      <li>Subscription renewal and reactivation, receipts, a payment transaction export, and location lookup for claims.</li>
      <li>Corrected premium calculations (including the Tenant add-on rates confirmed by the insurance team) and priced the Permanent Disability and Critical Illness add-ons.</li>
      <li>Documentation: an endpoint audit, architecture decision records for the sprint, and a deployment guide for the v2.0 release.</li>
    </ul>

    <p>By late August, my focus shifted to the business portal. Here is what companies can now do:</p>

    <ul>
      <li>Register and sign in. Each team member gets their own login and role, with a permission check on every endpoint.</li>
      <li>Add members one by one or upload a CSV file, search through them, and manage their records.</li>
      <li>View the product catalogue and premium rates, compare quote options, and create a policy once payment is made.</li>
      <li>See dashboard statistics, recent policies, an activity feed, a notification bell, and policy documents in the vault.</li>
      <li>Create and move claims through their stages. Renewals show when the next premium is due and when a policy will lapse.</li>
      <li>Receive emails on every business event, sent to the company and to the Rubies team.</li>
    </ul>

    <p>Because the portal takes money, I also worked on the payment side. Here are a few things we locked down:</p>

    <ul>
      <li>Bank webhooks are checked before the system acts on them.</li>
      <li>The price charged is always the one the server works out, not the one sent by the client.</li>
      <li>Payout name checks send the bank code.</li>
      <li>Claims can only be seen by their owner, admin routes accept only admin tokens, and claims are only accepted for registered members.</li>
    </ul>

    <p>October covered a few more things:</p>

    <ul>
      <li><strong>KYC consent:</strong> customers must agree to the terms before buying Rubies Shield or Motorcycle and Tricycle cover, and the system records which version they agreed to.</li>
      <li><strong>Concurrency checks:</strong> a payment cannot collide with a renewal or activate a policy for an empty sheet.</li>
      <li><strong>Email templates:</strong> eight emails and the database-backed templates moved into template files in the repository, with escaped placeholders.</li>
      <li><strong>Claims:</strong> a form upload for B2B claims with incident date validation.</li>
      <li><strong>Virtual account numbers:</strong> a seven-day maximum expiry period.</li>
    </ul>

    <h2>FSDH Custody: when the system is already live</h2>

    <p>In October, I also moved onto the FSDH Custody backend, which runs the back office of a securities custody business. It handles client accounts, trades, holdings, collateral, coupon and dividend payments, income tax, reconciliation, billing, and reports.</p>

    <p>I made <strong>68 commits</strong> to it between 1 and 27 October 2026.</p>

    <p>Most of the work here was bug fixes and corrections, because the system was already live and users had found problems.</p>

    <p>The end-of-day process was a big part of it:</p>

    <ul>
      <li>About ten automated stages, from pre-checks and trade cut-off through settlement, positions, reconciliation, compliance, corporate actions, income tax, billing, and report generation.</li>
      <li>I made failures visible so operations can see which stage failed and retry it.</li>
      <li>I fixed the numbers it produces: settled amounts are counted once per currency, opening and closing positions were corrected, and reconciliation and billing accept processed days and not only approved days.</li>
    </ul>

    <p>On billing and invoicing, I worked on:</p>

    <ul>
      <li>One invoice per client per currency each month.</li>
      <li>Invoicing a single client on its own.</li>
      <li>Recalculating safekeeping fees over a date range and removing old-formula fees.</li>
      <li>Charging CSDR penalties without VAT.</li>
      <li>Cleaner invoice PDFs and emails.</li>
    </ul>

    <p>On corporate actions and trade rules, I worked on:</p>

    <ul>
      <li>Eurobond record dates that repeat yearly.</li>
      <li>Foreign-currency coupons using their own record date.</li>
      <li>Incomplete bonds with bond terms being checked for due coupons.</li>
      <li>Stub-period and month-end bonds being shown as due.</li>
      <li>Trades without a price being counted at face value instead of zero, after a user acceptance test caught the problem.</li>
    </ul>

    <p>I also worked on the arbitrage approval queue. Linked buy and sell trades must be approved together, and a creator cannot approve their own legs.</p>

    <p>I worked on reports and exports too, so the PDF, Excel, and CSV downloads match what the screen shows.</p>

    <p>Two things from FSDH still stick with me.</p>

    <p>The first was an incident where an end-of-day run failed with the message "already exists with status: COMPLETED". The cause was that the system's business date had drifted about three weeks behind the real date.</p>

    <p>We corrected the date and fixed two related faults. The scheduler's catch-up default included today when it should stop at yesterday, and a retry failed because the code did not use the application's configured JSON mapper for dates.</p>

    <p>We never established why the date drifted, because the logs from that period were not available.</p>

    <p>The second was learning that scheduled jobs in the custody system do not run on their own.</p>

    <p>The service runs on AWS Lambda, which only executes when a request arrives, so a normal Spring scheduler never fires.</p>

    <p>Amazon EventBridge invokes the Lambda on a timetable, and a dispatcher routes each call to the right job: the end-of-day run, the daily safekeeping fee accrual, the monthly invoicing, and the backup trigger.</p>

    <p>If an EventBridge rule is disabled or wrongly set up, the job simply does not run and no error is raised. That was a humbling lesson in checking infrastructure directly instead of assuming silence means everything is fine.</p>

    <p>I left handover notes for the things still open: a final end-of-day rerun, EventBridge rules to verify in the AWS console, withholding tax on equities, the SUKUK profit rate, and the backup snapshot stub.</p>

    <p>A good engineer doesn't just finish their tasks. They make sure the next person knows what is left.</p>

    <h2>The summer that clashed with everything else</h2>

    <p>Here is the part that made the summer feel unreal: SIWES was not the only thing happening.</p>

    <p>While all of this was going on, I:</p>

    <ul>
      <li>Hosted an AI workshop organized by <a href="https://fusevarsity.com" target="_blank" rel="noopener noreferrer">FUSE Varsity</a>.</li>
      <li>Showed up for my startup's exhibition at GITEX Nigeria.</li>
      <li>Got elected as Software Director for the Information Technology Students Association (ITSA).</li>
      <li>Watched <a href="https://mygenius.ng" target="_blank" rel="noopener noreferrer">mygenius.ng</a> launch more features for our 1,000+ users.</li>
      <li>Built and launched <a href="https://jola.fusevarsity.com" target="_blank" rel="noopener noreferrer">jola.fusevarsity.com</a>.</li>
      <li>Attended events, spoke at two others, and somehow still made it to the office.</li>
    </ul>

    <figure class="blog-figure">
      <img src="/assets/blog/the-summer-of-157-commits/gitex-fuse-booth.webp" width="810" height="1080" alt="Isaac Oyeniyi and the FUSE Varsity team at their GITEX Nigeria exhibition booth" class="w-full" />
      <figcaption class="blog-caption">At GITEX Nigeria with the <a href="https://www.linkedin.com/in/husseinah-abubakar-a573aa194/" target="_blank" rel="noopener noreferrer">Hussy</a> 🥹🤎 and <a href="https://www.linkedin.com/in/hassanat-abubakar-b708a1128/" target="_blank" rel="noopener noreferrer">Hassy</a> 🤍!</figcaption>
    </figure>

    <p>Genuinely, I was tired and stressed out. I was working nonstop. 😂</p>

    <p>There were weeks where everything felt like it was happening at once, and I was just trying to keep up with all of it.</p>

    <p>But looking back, I'm proud that I didn't drop any of it. SIWES gave me a foundation, and the other things reminded me why I build in the first place.</p>

    <h2>157 commits and five times the engineer</h2>

    <p>If I had to point to what changed in me, it's not just the Kotlin or the Spring Boot.</p>

    <p>It's that I now understand how a real engineering team ships software.</p>

    <p>I understand why code review matters.<br />
    I understand why financial and insurance rules need so much checking before release.<br />
    I understand how a small wording change in an email template can affect what a customer reads, and why some tests read source files as text to check that wording.<br />
    I understand why manual database steps are part of a release checklist.<br />
    I understand how to read a large codebase, ask better questions, and leave things better documented than I found them.</p>

    <p>Some of these things feel small until you work on a system where a wrong number or a wrong email affects real people.</p>

    <p>I made 157 commits across two production-minded systems, and I ended up five times the engineer I was when I started. That is not me being dramatic. That is just what the work did to me.</p>

    <figure class="blog-figure">
      <img src="/assets/blog/the-summer-of-157-commits/last-day-team.webp" width="768" height="1020" alt="Isaac Oyeniyi with Oo Nwoye and Yinka Daramola at the QuCoon office on his last day of SIWES" class="w-full" />
      <figcaption class="blog-caption">Last day at QuCoon with <a href="https://oonwoye.com/" target="_blank" rel="noopener noreferrer">Oo Nwoye</a> and <a href="https://www.linkedin.com/in/yinka-daramola1/" target="_blank" rel="noopener noreferrer">Yinka Daramola</a>, the CEO. Grateful for the people who made the summer worth it. Oo Nwoye made a surprise visit to say hi, and he was also the one who pulled the strings and gave me the opportunity to work there.</figcaption>
    </figure>

    <p>I want to thank <span class="link-dropdown"><a href="https://www.linkedin.com/in/chukwuma-akunyili/" target="_blank" rel="noopener noreferrer">Chukwuma Akunyili</a><span class="link-dropdown-caret" aria-hidden="true"> ▾</span><span class="link-dropdown-menu"><a href="https://www.linkedin.com/in/chukwuma-akunyili/" target="_blank" rel="noopener noreferrer">LinkedIn</a><a href="https://www.instagram.com/agulumans/" target="_blank" rel="noopener noreferrer">Instagram</a><a href="https://github.com/aguluman" target="_blank" rel="noopener noreferrer">GitHub</a></span></span> for allowing me to push past my limits without restrictions. Everyone needs a Chukwuma in their life.</p>

    <p>I'm super grateful for everything I learned from you and for how good you are at your craft. You made the experience worth it.</p>

    <p>You have really made me want to be a better engineer than I was, and honestly I'm in awe of you.</p>

    <p>Thank you to <a href="https://www.linkedin.com/in/yinka-daramola1/" target="_blank" rel="noopener noreferrer">Yinka Daramola</a> for building the perfect place for growth and innovation. It was hard to keep up sometimes because the execution and speed are at a hundred, but it was an honour to be part of the team.</p>

    <p>Thank you to <a href="https://www.linkedin.com/in/siyanbola-adetu-24738b389/" target="_blank" rel="noopener noreferrer">Siyanbola Adetu</a>, <a href="https://www.linkedin.com/in/adeoluwayemi-ogunmiluyi-579011247/" target="_blank" rel="noopener noreferrer">Adeoluwayemi Ogunmiluyi</a>, and <a href="https://www.linkedin.com/in/enjegheonukak55/" target="_blank" rel="noopener noreferrer">Enjeghe Onukak</a> for working with me on various products.</p>

    <p>Thank you to <a href="https://www.linkedin.com/in/aliu-muibi-hammed-a501a671/" target="_blank" rel="noopener noreferrer">Aliu Muibi-hammed</a> and <a href="https://emmanuellaetuk.com/" target="_blank" rel="noopener noreferrer">Emmanuella Etuk</a> for your time and our conversations.</p>

    <p>Thank you to <a href="https://oonwoye.com/" target="_blank" rel="noopener noreferrer">Oo Nwoye</a> for the opportunity and for the surprise visit. 😂</p>

    <p>And thank you to all the friends I made at QuCoon who made the long days easier.</p>

    <p>Cheers to more things to achieve, and impact to be made. ✨</p>
  </article>`;
}
