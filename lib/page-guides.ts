import type { FaqItem } from "@/lib/faq-data"
import type { CountryProgrammaticPage } from "@/lib/global-seo-data"

/**
 * Subject-matter guidance for the country pages: how each kind of project really runs, what moves
 * its price and what buyers ask. General engineering advice only. Never add client names, results
 * or statistics here unless they can be proven.
 */
type Item = [title: string, text: string]

interface Topic {
  /** reads naturally after "What moves the price of" */
  name: string
  steps: Item[]
  drivers: Item[]
  faqs: Item[]
}

const TOPICS = {
  custom: {
    name: "custom software",
    steps: [
      ["Map the work as it happens today", "We sit with the people who do the job, follow one real case from start to finish and write down every exception."],
      ["Agree the smallest useful release", "Features are ranked by the time or risk they remove. Anything that can wait moves to a later milestone with its own price."],
      ["Build in thin slices", "Each sprint finishes one workflow end to end, from screen to database, so your team can use it instead of reading a status report."],
      ["Run alongside the old process", "The new system works in parallel for a short period. Once the numbers match, the old one is switched off."],
    ],
    drivers: [
      ["Number of user roles", "Every role adds permissions, screens and test cases. Three roles is a very different project from eight."],
      ["Systems to connect", "A documented API takes days. An old system with no API can take weeks, so list every connection early."],
      ["State of the existing data", "Duplicates and missing fields have to be cleaned before import, and someone on your side must decide the rules."],
    ],
    faqs: [
      ["Should we buy an off-the-shelf product instead?", "If a product covers most of your process and you can live with its way of doing the rest, buy it. Custom software makes sense when the process is what sets you apart, or when you are paying people to work around the product."],
      ["What do we need before asking for a quote?", "A one-page description is enough: who will use it, the main task they need to finish, the systems it must talk to and any fixed date. Screenshots of the current spreadsheet or tool help more than a long specification."],
    ],
  },
  partner: {
    name: "working with a remote software partner",
    steps: [
      ["Start with a short call", "Describe the problem, the deadline and the budget range. If we are not the right choice, it is better to hear that on day one."],
      ["Begin with something small", "A paid discovery or a single feature shows both sides how the other works before a larger commitment."],
      ["Set a weekly rhythm", "One live review a week at a fixed time, plus a written update, keeps distance from turning into surprises."],
      ["Keep the keys", "Code, cloud accounts and domains are in your name from the start, so you are never locked in."],
    ],
    drivers: [
      ["How clear the goal is", "A clear outcome can be priced as a fixed project. An open question is cheaper to explore in a short discovery first."],
      ["New build or existing system", "Working inside an older system adds time for learning, testing and careful release."],
      ["Who is available on your side", "Quick answers from one decision-maker save more money than any discount on rates."],
    ],
    faqs: [
      ["Do we need a developer in our own city?", "It helps for hardware, site visits or workshops with many people. For most software, regular video calls and shared hours work just as well, and you can choose from a wider pool of skills."],
      ["How do we keep control of a remote project?", "Ask for working software every two weeks, access to the code and task board at all times, and one named contact. If any of those is refused, treat it as a warning."],
    ],
  },
  ai: {
    name: "AI integration",
    steps: [
      ["Pick one measurable task", "We choose a task with a clear right answer, such as sorting tickets or reading invoices, and record how long it takes people today."],
      ["Build the test set first", "A set of real examples with agreed answers comes before any prompt work. Without it nobody can say whether a change helped."],
      ["Connect it where people already work", "Results appear inside the existing inbox, CRM or helpdesk, with the source shown and an easy way to correct it."],
      ["Widen access in stages", "A person approves every output at first. Approval is relaxed only for the cases the test set shows are reliable."],
    ],
    drivers: [
      ["Cost of a wrong answer", "Drafting an email can tolerate mistakes. Approving a payment cannot, and the extra checks take most of the effort."],
      ["Quality of source documents", "Scans, old versions and conflicting policies need sorting out before a model can use them."],
      ["Usage volume", "Model fees grow with every request. Caching and sending simple requests to smaller models keep the monthly bill predictable."],
    ],
    faqs: [
      ["Will our data be used to train someone else's model?", "It should not be. The business terms of the major model providers generally exclude training on your data by default, but check the contract for the exact service you use. For stricter needs the model can run inside your own cloud account."],
      ["How do we know the AI is accurate enough?", "Agree a pass mark on the test set before launch, then keep scoring a sample of live answers every week. If the score drops, the change that caused it can be rolled back."],
    ],
  },
  agents: {
    name: "an AI agent platform",
    steps: [
      ["List what the agent may do", "Every action is written down as read, suggest or execute. Anything that spends money or contacts a customer starts as suggest."],
      ["Give it narrow tools", "The agent calls small, well-defined functions with checked inputs. It never gets direct access to a database."],
      ["Rehearse on past cases", "Closed cases are replayed so its choices can be compared with what your team actually did."],
      ["Go live with a full record", "Each step is logged with its input, output and cost, and one switch pauses the agent for everyone."],
    ],
    drivers: [
      ["Number of tools and permissions", "Each connected system needs its own access rules, error handling and tests."],
      ["Length of each task", "Long chains of steps fail more often and cost more to run. Splitting them up is usually cheaper than a larger model."],
      ["Approval workflow", "Queues, reminders and escalation for human review often take as much work as the agent itself."],
    ],
    faqs: [
      ["When is a simple automation better than an agent?", "When the steps never change. Fixed rules are cheaper, faster and easier to audit. An agent earns its place when the input is messy or the next step depends on reading and judgement."],
      ["What stops an agent from doing something harmful?", "Permissions set outside the model. It can only call the tools it has been given, limits are enforced in code and high-risk actions wait for a person."],
    ],
  },
  erp: {
    name: "a custom ERP",
    steps: [
      ["Walk one order through the business", "We follow a single order from quote to payment and note each place where someone retypes data."],
      ["Fix the master data", "Item codes, units, tax rules and customer records are agreed before screens are designed, because every module depends on them."],
      ["Release one module at a time", "Most teams start with stock or purchasing, then add sales, production and finance once the first module is trusted."],
      ["Close a month in both systems", "Finance completes one period in the old and new systems. Cut-over happens after the balances agree."],
    ],
    drivers: [
      ["Modules in the first release", "Stock and purchasing alone is a contained project. Adding payroll or production planning changes the scale."],
      ["Accounting approach", "Connecting to the accounting package you already use costs far less than rebuilding a general ledger."],
      ["Sites, currencies and barcode hardware", "Multiple warehouses, scanners and label printers all need on-site testing."],
    ],
    faqs: [
      ["Can we keep our current accounting software?", "Yes, and it is usually the better choice. The ERP handles operations and posts finished transactions to the accounting package, so your accountant's routine barely changes."],
      ["What usually goes wrong in ERP projects?", "Trying to launch every module at once, and leaving data clean-up until the end. Releasing in modules and starting on data in week one avoids both."],
    ],
  },
  mvp: {
    name: "a SaaS MVP",
    steps: [
      ["Name the one thing to prove", "An MVP answers a question, such as whether a customer will pay for this. Features that do not help answer it are left out."],
      ["Test a clickable prototype", "A handful of target users try the prototype before code is written, while changes are still nearly free."],
      ["Build the paid path first", "Sign-up, the core task and billing come before settings pages and dashboards."],
      ["Launch to a small group", "Early accounts are watched closely. What they do in the first weeks decides the next milestone."],
    ],
    drivers: [
      ["Billing model", "A flat monthly plan is simple. Usage-based pricing, trials and seat changes each add logic and testing."],
      ["Separation between customers", "A shared database is the usual start. Large buyers may ask for isolated data, which is easier to plan for than to add later."],
      ["Single sign-on and admin tools", "Business customers ask for these early, but they rarely belong in the first release."],
    ],
    faqs: [
      ["How small should the first version be?", "Small enough that you feel slightly uncomfortable showing it, but complete for one type of user doing one job. If it needs a manual step behind the scenes, that is fine at this stage."],
      ["Will we have to rebuild it once we grow?", "Not if the data model, customer separation and automated tests are done properly at the start. Individual parts get replaced over time, but a full rewrite should not be the plan."],
    ],
  },
  web: {
    name: "a web application",
    steps: [
      ["Set out pages, roles and data", "A simple map shows every screen, who can open it and which records it changes. This is what the fixed price is based on."],
      ["Design the hardest screen first", "The busiest screen sets the patterns for tables, forms and errors. The rest follow quickly."],
      ["Build with speed and access targets", "Loading time, keyboard use and screen-reader support are checked on every change, not at the end."],
      ["Launch behind a switch", "New features go live hidden, are tested on the real site and are then turned on for users in stages."],
    ],
    drivers: [
      ["Real-time features", "Live updates, shared editing and notifications need different infrastructure from ordinary pages."],
      ["Forms and business rules", "Long forms with conditional steps usually take more work than they appear to."],
      ["Browser and device range", "Supporting old browsers or offline use in the field adds design and testing time."],
    ],
    faqs: [
      ["Do we need a web app or a mobile app?", "Start with the web if people use it at a desk or only occasionally. Choose mobile when it must work offline, use the camera or location often, or send notifications people rely on."],
      ["Will search engines be able to read it?", "Public pages are rendered on the server so search engines receive full content. Private screens behind a login are kept out of search results."],
    ],
  },
  mobile: {
    name: "a mobile app",
    steps: [
      ["Choose the moments that matter", "We define the two or three things people open the app for, then design those for one hand and a poor signal."],
      ["Prove the risky parts on real phones", "Camera, Bluetooth, maps, payments and background location are tested on devices before the rest is built."],
      ["Share test builds every sprint", "Your team installs each build through TestFlight and Google Play testing, on their own phones."],
      ["Prepare for store review", "Privacy details, screenshots, test accounts and account deletion are ready before submission to avoid rejection."],
    ],
    drivers: [
      ["Offline use", "Saving work without a signal and merging it later is one of the most underestimated parts of an app."],
      ["Back end", "An app needs accounts, data, an admin area and notifications behind it. Existing APIs reduce this a lot."],
      ["Device features", "Bluetooth equipment, background tracking and tap-to-pay need device-specific work and wider testing."],
    ],
    faqs: [
      ["One shared codebase or separate iPhone and Android apps?", "A shared codebase suits most business apps and is cheaper to maintain. Separate native apps make sense for heavy graphics, advanced camera work or very new device features."],
      ["What does an app cost after launch?", "Plan for yearly updates when iOS and Android change, store account fees, hosting and small fixes. Agree the maintenance arrangement before launch, not after the first problem."],
    ],
  },
  cloud: {
    name: "cloud and security work",
    steps: [
      ["Take stock", "We list every server, account, open port, secret and monthly charge. Most teams find something nobody owns."],
      ["Describe it in code", "Infrastructure is written as reviewed code, so environments can be rebuilt and every change has an author."],
      ["Automate release and rollback", "Each change is tested, deployed the same way and can be reversed without a late-night call."],
      ["Practise recovery", "Backups are restored in a drill and timed. A backup that has never been restored is only a hope."],
    ],
    drivers: [
      ["Uptime target", "Moving from occasional maintenance windows to always-on operation can double the infrastructure and testing."],
      ["Audit requirements", "Evidence for a security audit takes planning. Collecting it automatically costs less than gathering it by hand every year."],
      ["Number of environments", "Each extra environment has running costs, so temporary ones should be removed automatically."],
    ],
    faqs: [
      ["Can you reduce our cloud bill?", "Often, once we can see what is running. Common causes are oversized servers, forgotten storage, test environments left on overnight and data moving between regions. We measure first and give you a list with the saving next to each item."],
      ["Do you need full access to our cloud account?", "No. The review needs read-only access. Later work uses named accounts with limited rights that you can revoke at any time."],
    ],
  },
  team: {
    name: "a dedicated team",
    steps: [
      ["Describe the first 90 days", "We start from what the team must deliver, then work out the roles. It is common to need a tester before a fourth developer."],
      ["Interview the actual people", "You meet the engineers who will do the work, see how they think through a problem and can say no."],
      ["Join your way of working", "They use your repository, board, chat and code review rules from the first week."],
      ["Review monthly", "A short review covers delivery, quality and team size, so you can scale up or down with notice."],
    ],
    drivers: [
      ["Seniority mix", "One experienced lead with mid-level engineers is often better value than a team made up only of seniors."],
      ["Overlap hours", "Four shared hours suits most teams. Full-day overlap or on-call cover costs more."],
      ["Specialist skills", "Machine learning, security and data engineers cost more, so book them for the phase that needs them."],
    ],
    faqs: [
      ["Dedicated team or fixed-price project?", "Choose a fixed price when you can describe the finished result. Choose a dedicated team when priorities will change as you learn, or when the work has no natural end."],
      ["What happens if an engineer is not the right fit?", "Say so early. Agree the replacement terms, notice period and handover in the contract before the start date, so a change does not stall the work."],
    ],
  },
  rag: {
    name: "a private RAG chatbot",
    steps: [
      ["Collect the real questions", "Support logs and staff questions show what people ask. Those questions become the test set."],
      ["Prepare the documents", "Outdated versions are removed, scans are converted to text and each document keeps its access rules."],
      ["Tune the search before the chat", "Most wrong answers come from finding the wrong passage. We fix retrieval first, then the wording."],
      ["Show sources and admit gaps", "Every answer links to its passage. When nothing relevant is found, the assistant says so and passes the question on."],
    ],
    drivers: [
      ["Permission rules", "If staff may see different documents, access must be checked on every search, not only on the page."],
      ["How often content changes", "A yearly handbook is easy. Content that changes hourly needs constant re-indexing and removal of old text."],
      ["Where the model runs", "A hosted model is quickest to start. A model in your own cloud gives more control at a higher fixed cost."],
    ],
    faqs: [
      ["Can it answer from our own documents only?", "It can be told to answer only from retrieved passages and to decline otherwise. That greatly reduces invented answers but does not remove them entirely, which is why sources are always shown."],
      ["How many documents do we need to start?", "Fewer than most people expect. One well-kept area, such as product manuals or HR policy, is a better pilot than every shared drive in the company."],
    ],
  },
  telehealth: {
    name: "a telehealth app",
    steps: [
      ["Follow the patient and the clinician", "Booking, consent, the consultation, notes and follow-up are mapped for both sides, including what happens when a call drops."],
      ["Decide where health data lives", "Storage region, encryption, access rules and retention are settled with your compliance lead before building."],
      ["Connect video and records", "Video is usually licensed, not built. Effort goes into the waiting room, notes and the link to patient records."],
      ["Test with clinicians", "A small group runs mock consultations on ordinary phones and connections before real patients are invited."],
    ],
    drivers: [
      ["Health record integration", "Connecting to a records system depends on that vendor's approval process as well as the code."],
      ["Prescriptions and payments", "Each one brings its own rules, suppliers and testing."],
      ["Clinical safety evidence", "Risk assessment and documentation take real time and should be in the budget from the start."],
    ],
    faqs: [
      ["Do we have to build our own video system?", "No. Established video services cover this and many offer healthcare terms. Building your own rarely makes sense unless video is your product."],
      ["Does using a compliant cloud make the app compliant?", "No. The cloud provider covers its own part. Access control, logging, staff process, contracts and how the app handles data remain your responsibility, and a qualified adviser should confirm them."],
    ],
  },
  payments: {
    name: "a payment app",
    steps: [
      ["Draw the flow of money", "We show who holds funds at every moment. That picture decides which licences and partners you need."],
      ["Choose the regulated partner", "Most new products launch on a licensed provider. Their onboarding time often sets the launch date."],
      ["Build the ledger properly", "Every movement is recorded twice and never edited. Balances are calculated from entries, not stored as a number."],
      ["Reconcile before launch", "Test payments, refunds, chargebacks and failed transfers must match the provider's reports to the penny."],
    ],
    drivers: [
      ["Card data handling", "Letting the provider collect card details keeps your security audit much smaller."],
      ["Identity checks", "Checking people is simpler than checking companies, where owners and documents must be verified."],
      ["Countries and currencies", "Each market can add payment methods, rules and reporting."],
    ],
    faqs: [
      ["Do we need our own licence?", "It depends on whether you hold or move customer money, and on the country. Many products start under a licensed partner. Take legal advice on this before finalising the design, because the answer changes the build."],
      ["How do you prevent double charges?", "Each payment request carries a unique key, so a repeated request returns the first result instead of charging again. Automatic reconciliation then catches anything that slips through."],
    ],
  },
  ecommerce: {
    name: "an e-commerce website",
    steps: [
      ["Look at where sales are lost", "Analytics, search terms and support questions show which steps to fix before any redesign."],
      ["Choose platform or custom", "Standard selling belongs on a platform. Custom work goes into what makes your range or pricing different."],
      ["Connect stock, tax and delivery", "Overselling and wrong delivery prices cause most complaints, so these are built and tested early."],
      ["Protect search traffic at launch", "Old addresses are redirected one by one and rankings are watched in the weeks after the switch."],
    ],
    drivers: [
      ["Catalogue complexity", "Ten thousand simple products are easier than two hundred with sizes, bundles and customer-specific prices."],
      ["Trade customers", "Account pricing, credit terms and approval steps turn a shop into a B2B portal."],
      ["Product content", "Photos, descriptions and attributes are often what delays a launch, so start on them first."],
    ],
    faqs: [
      ["Shopify or a custom store?", "Use a platform such as Shopify if you sell standard products in a standard way. Consider a custom or headless front end when pricing rules, product configuration or content needs go beyond what the platform handles well."],
      ["Will we lose our Google rankings when we move?", "Some movement is normal. Losses that last usually come from missing redirects, removed content or slower pages, all of which can be checked before launch."],
    ],
  },
  crm: {
    name: "a custom CRM",
    steps: [
      ["Agree what a lead is", "Sales, marketing and support settle the stages and the fields that matter. Fewer fields means better data."],
      ["Capture activity automatically", "Emails, calls and web enquiries are recorded without typing, because people stop using a CRM that feels like admin."],
      ["Import and remove duplicates", "Contacts from spreadsheets and old tools are matched, merged and checked by the people who know them."],
      ["Train with live deals", "Teams learn on their own pipeline. Reports are built last, once the data can be trusted."],
    ],
    drivers: [
      ["Email, phone and messaging links", "Each channel has its own connection, limits and consent rules."],
      ["Customer portal", "Letting customers log in adds security, support and design work beyond an internal tool."],
      ["Reports and commission rules", "Complex commission plans can take as long to build as the pipeline itself."],
    ],
    faqs: [
      ["Why not use Salesforce or HubSpot?", "They are good products, and for a standard sales process we would suggest starting there. Custom is worth pricing when licence fees grow with headcount, or when the CRM must run a process those tools do not support well."],
      ["Can we move our existing contacts across?", "Yes. Most of the effort is in removing duplicates and deciding which record is correct. We run a trial import first so your team can check the result."],
    ],
  },
  rewrite: {
    name: "a legacy rewrite",
    steps: [
      ["Find out what it really does", "Old code contains rules nobody remembers. We record its behaviour with tests before changing anything."],
      ["Drop what nobody uses", "Usage logs usually show screens and reports that can be retired instead of rebuilt."],
      ["Replace it piece by piece", "New parts take over one function at a time while the old system keeps running."],
      ["Compare, then switch", "Both versions process the same work until the results match, and only then is the old part turned off."],
    ],
    drivers: [
      ["Missing knowledge", "With no documentation and no original developers, discovery takes longer and is worth paying for separately."],
      ["Shared database", "If other systems read the same tables, they must be moved or protected too."],
      ["How long both must run", "Keeping two systems in step has a cost, so shorter overlaps save money."],
    ],
    faqs: [
      ["Rewrite or keep repairing?", "Repair it if changes are still quick and safe. Plan a replacement when small changes take weeks, the technology no longer receives security updates or only one person understands it."],
      ["Is a complete rewrite in one go ever a good idea?", "Only for small systems. For anything the business depends on, gradual replacement is safer because you get value early and can stop at any point."],
    ],
  },
  php: {
    name: "a PHP to Next.js move",
    steps: [
      ["List every address and form", "Pages, form handlers, scheduled jobs and email triggers are recorded, including the ones not linked anywhere."],
      ["Put a router in front", "Traffic passes through one layer that can send each address to either the old or the new application."],
      ["Move sections in order of risk", "Read-only pages go first, then forms, then logins and payments."],
      ["Carry sessions across", "Users stay logged in while moving between old and new pages, so nobody notices the change."],
    ],
    drivers: [
      ["Logic mixed into templates", "Old PHP pages often hold queries and business rules together. Separating them is the main work."],
      ["PHP version", "Very old versions may need a safe upgrade first, just to be able to run tests."],
      ["Password storage", "Outdated password formats can be upgraded as each user signs in, without a mass reset."],
    ],
    faqs: [
      ["Can we keep part of the PHP back end?", "Yes. A well-structured PHP or Laravel back end can stay as an API while only the front end moves to Next.js. That is often the quickest way to see an improvement."],
      ["Will moving to Next.js improve our search rankings?", "Not on its own. Faster pages and clean addresses help, but content and links matter more. The first job is to avoid losing the rankings you have, by keeping or redirecting every address."],
    ],
  },
  dotnet: {
    name: "a .NET to Azure move",
    steps: [
      ["Scan for blockers", "Web Forms, WCF services, Windows-only libraries and local file paths are identified before a date is promised."],
      ["Decide app by app", "Some applications move as they are, some are upgraded and some should be retired."],
      ["Upgrade to a supported version", "Shared libraries go first so old and new applications can use the same code during the change."],
      ["Rehearse the switch", "The full move is timed in a trial run, including the database copy and the way back."],
    ],
    drivers: [
      ["Web Forms screens", "They have no direct upgrade path to modern .NET, so each screen is rebuilt or left in place for now."],
      ["Third-party controls", "Old grid and reporting components may need new licences or replacements."],
      ["Login system", "Moving from on-site Active Directory to Microsoft Entra ID affects every application at once."],
    ],
    faqs: [
      ["Can we move to Azure without changing the code?", "Often yes, by running the application on a virtual machine or App Service. It gets you out of the server room quickly, but the main savings come later, from upgrading to a current .NET version."],
      ["What happens to our SQL Server licences?", "Existing licences with active Software Assurance can reduce Azure costs through Azure Hybrid Benefit. Check the current terms with Microsoft or your reseller before choosing a database tier."],
    ],
  },
  magento: {
    name: "a Magento to Shopify Plus move",
    steps: [
      ["Review every extension", "Each Magento extension is matched to a built-in feature, an app or custom work, or dropped."],
      ["Reshape the catalogue", "Attributes, variants and categories are mapped to the way Shopify organises products."],
      ["Move customers and order history", "Records are imported in a trial run first. Customers are invited to set a new password, as old ones cannot be carried over."],
      ["Redirect, launch and watch", "Every product and category address gets a redirect, and orders are checked against the warehouse for the first days."],
    ],
    drivers: [
      ["Custom pricing rules", "Complex promotions and customer groups may need Shopify Functions or a redesign of the offer."],
      ["Several stores in one", "Magento store views do not map directly, so countries and brands need a plan."],
      ["Checkout changes", "Heavy checkout customisation has to be rebuilt with Shopify's supported extension points."],
    ],
    faqs: [
      ["Can we move without closing the shop?", "Yes. The new store is built and tested while Magento keeps selling. A final import brings over recent orders, then the domain is switched at a quiet time."],
      ["Is Shopify Plus always the right replacement?", "No. If you depend on deep custom pricing or product configuration, a composable store or an upgrade may suit you better. The extension review usually makes the answer clear."],
    ],
  },
  excel: {
    name: "replacing Excel and Access",
    steps: [
      ["Find the spreadsheets that matter", "We list the files the business truly depends on, who changes them and what would break without them."],
      ["Turn formulas into rules", "Hidden calculations and macros are written in plain language and confirmed by the person who made them."],
      ["Rebuild the main table first", "One shared source of truth replaces the most-copied file, with a history of who changed what."],
      ["Keep export to Excel", "People can still download data for their own analysis, but the file is no longer the system."],
    ],
    drivers: [
      ["Macros and hidden logic", "A workbook with years of macros can hold more rules than a small application."],
      ["Conflicting copies", "When versions disagree, someone must decide which is right before import."],
      ["Access forms and reports", "Each form is a screen to redesign. Many old reports turn out to be unused."],
    ],
    faqs: [
      ["When has a spreadsheet become a risk?", "When several people edit copies, when only one person understands it, or when a mistake in it would cost real money. Any one of these is a good reason to move that process out."],
      ["Can staff still use Excel afterwards?", "Yes. Export stays available, and imports can be checked against the rules so a pasted mistake is caught before it is saved."],
    ],
  },
  monolith: {
    name: "splitting up a monolith",
    steps: [
      ["Check that you need to", "If the trouble is slow tests or messy code, tidying the monolith is cheaper. We say so when that is the case."],
      ["Draw boundaries around the business", "Services follow areas such as billing or stock, not technical layers."],
      ["Separate inside first", "Modules are untangled within the existing code, which reveals hidden links at low risk."],
      ["Extract one service", "The first service proves deployment, monitoring and failure handling before others follow."],
    ],
    drivers: [
      ["Shared tables", "Splitting the database is harder than splitting the code and usually sets the timetable."],
      ["Monitoring maturity", "Tracing a request across services needs tooling in place before the first split."],
      ["Team structure", "Services pay off when separate teams own them. One small team rarely benefits from ten."],
    ],
    faqs: [
      ["Do we need microservices at all?", "Many companies do not. A well-organised monolith is simpler to run and can handle a lot of traffic. Services help when teams block each other or one part needs to scale very differently."],
      ["How many services should we end up with?", "As few as solve the problem. Start with one or two that change often or need separate scaling, then stop and judge the benefit before extracting more."],
    ],
  },
  wordpress: {
    name: "a headless WordPress build",
    steps: [
      ["Audit plugins and content types", "Each plugin is sorted into content, layout or function, because only the first carries over unchanged."],
      ["Give editors a real preview", "Draft preview is built early. Editors lose trust quickly if they cannot see a page before publishing."],
      ["Rebuild templates as components", "Page layouts become reusable blocks that editors can arrange without breaking the design."],
      ["Move search settings carefully", "Titles, descriptions, sitemaps and redirects are compared page by page before the switch."],
    ],
    drivers: [
      ["Page builder content", "Pages made in Elementor or similar tools need their content extracted from layout code."],
      ["Plugin features", "Forms, bookings and memberships stop working on the front end and need replacements."],
      ["Languages", "Translation plugins store content in different ways, which affects the import."],
    ],
    faqs: [
      ["Do editors still use WordPress?", "Yes, if you want to keep it. They log in and write as before, while visitors get a faster separate front end. You can also move to another content system at the same time."],
      ["Is headless worth it for a small site?", "Usually not. Good hosting, fewer plugins and proper caching fix most small sites at a fraction of the cost. Headless suits high traffic, several channels or strict design needs."],
    ],
  },
  rescue: {
    name: "a project rescue",
    steps: [
      ["Secure access first", "Repositories, domains, cloud accounts and app store logins are confirmed to be in your name."],
      ["Get it running", "We build the project from scratch on a clean machine. How hard that is says a lot about its condition."],
      ["Report honestly", "You get a written view of what works, what is unsafe and whether to repair, replace or stop."],
      ["Ship something small", "A first fix goes live quickly to prove the release process works again and to rebuild confidence."],
    ],
    drivers: [
      ["Cooperation from the last team", "A proper handover can save weeks. Without one, more is learned by reading the code."],
      ["Missing tests", "Without tests each change is a risk, so the most important paths are covered first."],
      ["Unpaid or unlicensed parts", "Expired licences and unclear ownership need sorting out before new work begins."],
    ],
    faqs: [
      ["Our developer has stopped replying. What should we do first?", "Secure your access. Check that you control the domain, hosting, code repository, app store accounts and database backups, then change shared passwords. Do this before raising a dispute."],
      ["Is it cheaper to start again?", "Sometimes. If the data model is sound, repair is normally cheaper. If the basics are wrong or the code cannot be run at all, a fresh start that reuses the design and lessons may cost less."],
    ],
  },
  sqlserver: {
    name: "a SQL Server to PostgreSQL move",
    steps: [
      ["Measure the stored procedures", "Tables convert easily. The number and complexity of T-SQL procedures decides the size of the project."],
      ["Convert the schema and types", "Dates, money, text comparison and automatic numbers behave differently and are mapped on purpose."],
      ["Copy, then keep in step", "A full copy is followed by continuous replication, so the final switch takes minutes instead of a weekend."],
      ["Compare results", "Row counts, totals and key reports are checked on both sides, then slow queries are tuned."],
    ],
    drivers: [
      ["Procedures and triggers", "Automated tools convert the simple ones. Long procedures are rewritten and tested by hand."],
      ["Reporting and jobs", "SSRS reports, SSIS packages and Agent jobs need their own replacements."],
      ["Allowed downtime", "A weekend window is simple. A few minutes requires live replication and rehearsals."],
    ],
    faqs: [
      ["Does PostgreSQL ignore upper and lower case like SQL Server?", "Not by default. Many SQL Server databases compare text without regard to case, while PostgreSQL is case-sensitive. Searches and logins must be checked for this, or users will report missing records."],
      ["How much can we save?", "PostgreSQL has no licence fee, so the saving depends on your current SQL Server edition and core count. Set the yearly licence cost against the one-off migration cost to see the payback time."],
    ],
  },
  rnflutter: {
    name: "a React Native to Flutter move",
    steps: [
      ["Question the reason", "If the problem is old dependencies, upgrading React Native may be cheaper. We compare both before you commit."],
      ["Record how the app behaves", "Screens, gestures, deep links, notifications and saved data are listed so nothing disappears quietly."],
      ["Rebuild shared parts first", "Design system, networking and login come first, followed by screens in order of use."],
      ["Update in place", "The new app keeps the same store listing, reviews and signed-in users where the stored data allows it."],
    ],
    drivers: [
      ["Native modules", "Custom iOS and Android code can often be reused, but it needs new connections to Flutter."],
      ["Data saved on the phone", "Offline records and login tokens must be read by the new app on first launch."],
      ["Both versions in development", "Pausing new features during the move shortens it more than anything else."],
    ],
    faqs: [
      ["Do users have to download a new app?", "No. It is published as an update to the existing listing, using the same app identity and signing keys, so reviews and installs are kept."],
      ["Can we move one screen at a time?", "It is possible to embed Flutter in an existing app, but mixing it with React Native adds size and complexity. For most apps a short, complete rebuild is simpler."],
    ],
  },
  manualops: {
    name: "automating manual work",
    steps: [
      ["Time the work", "We watch the task being done and count hours, errors and waiting time, so the benefit can be checked later."],
      ["Remove steps before automating", "Some approvals and copies exist only out of habit. Dropping them is free."],
      ["Automate the common case", "Rules handle fixed steps and AI reads the messy input. Unusual cases go to a person with the details filled in."],
      ["Track exceptions", "The list of cases that needed help shows what to improve next."],
    ],
    drivers: [
      ["Number of exceptions", "Automating the common route is quick. Chasing the last few unusual cases often costs more than it saves."],
      ["Systems without an API", "Screen automation works but breaks when the screen changes, so budget for upkeep."],
      ["Handwriting and poor scans", "Low-quality input needs a checking step, which reduces the time saved."],
    ],
    faqs: [
      ["Which process should we automate first?", "One that happens often, follows clear rules and annoys the people doing it. Avoid starting with the most complicated process, even if it costs the most."],
      ["Will this replace our staff?", "It usually removes the typing and checking, while people handle exceptions and customers. Involve the team early, because they know the exceptions and will spot problems first."],
    ],
  },
  aiml: {
    name: "AI and ML engineers",
    steps: [
      ["Separate the roles", "Training models, building with existing models and moving data are three different jobs. We work out which you need."],
      ["Check judgement, not only maths", "Candidates explain how they would measure success and when they would not use machine learning."],
      ["Start with your data", "The first weeks go into access, data quality and a simple baseline that any model has to beat."],
      ["Plan for upkeep", "Models get worse as the world changes, so monitoring and retraining are part of the job."],
    ],
    drivers: [
      ["Research or product", "Engineers who train new models cost more than those who build products on existing ones."],
      ["Computing costs", "Graphics processors for training can exceed salaries, so experiments need a budget."],
      ["Labelled data", "If examples must be labelled by experts, their time is part of the cost."],
    ],
    faqs: [
      ["Do we need a data scientist or an AI engineer?", "For a feature built on existing language models, hire an AI engineer with strong software skills. For forecasting or models trained on your own data, you need data science experience."],
      ["What should we ask in an interview?", "Ask how they tested a past model, what it got wrong and what they did about it. Vague answers about accuracy are a warning sign."],
    ],
  },
  python: {
    name: "Python development",
    steps: [
      ["Match the framework to the job", "Django suits data-heavy admin systems. FastAPI suits lean APIs. Scripts need neither."],
      ["Set the ground rules", "Type hints, formatting, tests and pinned dependencies are in place before features begin."],
      ["Move slow work to the background", "Reports, imports and AI calls run in queues so users never wait on them."],
      ["Watch it in production", "Errors, slow queries and queue length are visible to your team from the first release."],
    ],
    drivers: [
      ["Existing code version", "Old Python or Django versions need upgrading in steps before new work is safe."],
      ["Data volume", "Processing that fits in memory is simple. Beyond that the design changes."],
      ["Scientific libraries", "Numerical and machine learning packages make builds larger and deployment more involved."],
    ],
    faqs: [
      ["Is Python fast enough for our product?", "For most business applications, yes, because the time goes on databases and networks. Very heavy calculation is passed to optimised libraries or a separate service."],
      ["Django or FastAPI?", "Choose Django when you want accounts, an admin area and forms ready to use. Choose FastAPI for a focused API behind a separate front end. Both are mature and easy to hire for."],
    ],
  },
  react: {
    name: "React and Next.js development",
    steps: [
      ["Decide how each page renders", "Marketing pages are built ahead of time, dashboards load live data and private pages stay private."],
      ["Create the component library", "Buttons, forms and tables are built once with accessibility included, then reused."],
      ["Keep the download small", "Code that can stay on the server does, and each release is checked against a size limit."],
      ["Test the journeys that earn money", "Sign-up, checkout and enquiry are tested automatically in real browsers before every release."],
    ],
    drivers: [
      ["Design readiness", "Finished designs with all states save time. Missing error and empty states cause delays."],
      ["Data grids and editors", "Spreadsheet-like tables and rich text editors are small products in their own right."],
      ["Upgrade history", "Moving an older app to the current React and Next.js versions should be priced separately."],
    ],
    faqs: [
      ["React on its own or Next.js?", "Use Next.js when pages must appear in search or load quickly for new visitors. For a private internal tool, React with a simple build tool can be enough."],
      ["How can we judge a React developer?", "Ask them to explain a slow page they fixed and how they measured it. Good developers talk about users and measurements before libraries."],
    ],
  },
  node: {
    name: "Node.js development",
    steps: [
      ["Write the API contract", "Requests, responses and errors are agreed first, so front-end and back-end work can run side by side."],
      ["Check every input", "Data is validated at the edge of the system, which prevents a whole family of bugs and attacks."],
      ["Keep heavy work off the main thread", "Large files and calculations go to workers so one request cannot slow everyone down."],
      ["Load test before launch", "Expected and double-expected traffic is simulated to find the limits early."],
    ],
    drivers: [
      ["Real-time connections", "Chat and live tracking hold connections open, which changes hosting and scaling."],
      ["Third-party services", "Each payment, messaging or shipping service needs retries and a plan for its outages."],
      ["Package upkeep", "Projects with hundreds of old packages need a security clean-up first."],
    ],
    faqs: [
      ["When is Node.js the wrong choice?", "When the main job is heavy calculation or data science. Python, Go or .NET will usually serve you better there. Node.js is strongest for APIs, real-time features and teams already using TypeScript."],
      ["Express or NestJS?", "Express is light and suits small services. NestJS brings structure that helps larger teams keep code consistent. The size and lifetime of the project should decide."],
    ],
  },
  flutter: {
    name: "Flutter development",
    steps: [
      ["Check the device features", "Every sensor, payment method and background task is checked against available packages before the plan is fixed."],
      ["Choose one way to manage state", "A single agreed pattern keeps the code readable when more developers join."],
      ["Test on modest phones", "Older Android devices show slow animations and memory problems that new phones hide."],
      ["Automate builds for both stores", "Signing and uploading are scripted, so a release does not depend on one person's laptop."],
    ],
    drivers: [
      ["Native connections", "Hardware kits without a Flutter package need iOS and Android code as well."],
      ["Platform look and feel", "Making the app feel native on each system takes more design than one shared look."],
      ["Web and desktop versions", "The code can be shared, but layout, input and testing are extra work."],
    ],
    faqs: [
      ["Does a Flutter app feel like a native app?", "For most business apps, people cannot tell. Differences show up in very platform-specific interactions, which can be handled with native code where it matters."],
      ["Can one developer build both apps?", "One Flutter developer can write both, but you still need testing on both systems, design and a back end. A small team is more realistic for anything customers depend on."],
    ],
  },
  typescript: {
    name: "TypeScript development",
    steps: [
      ["Switch on strict checking", "New projects begin in strict mode. Existing ones move over folder by folder."],
      ["Share types end to end", "The database, API and screens use the same definitions, so a renamed field is caught before release."],
      ["Check data at the borders", "Types vanish when the program runs, so outside data is still validated."],
      ["Keep the build quick", "Fast checks in every pull request mean people do not learn to ignore them."],
    ],
    drivers: [
      ["Size of the JavaScript code", "Converting gradually is safe but takes time in proportion to the code."],
      ["Untyped packages", "Older libraries may need hand-written types or a replacement."],
      ["Several packages in one repository", "Shared code across applications needs a well-planned build."],
    ],
    faqs: [
      ["Is it worth converting our JavaScript?", "For code that will be changed for years, yes. For something stable that is rarely touched, leave it. Start with the shared parts, where mistakes spread the furthest."],
      ["Does TypeScript slow developers down?", "A little in the first weeks. After that, safer changes and better editor support usually make up for it, especially when several people share the code."],
    ],
  },
  aws: {
    name: "AWS and DevOps work",
    steps: [
      ["Separate accounts by purpose", "Production, testing and billing live in different accounts, which limits the damage from any mistake."],
      ["Write infrastructure as code", "Terraform or CDK describes each environment, and changes are reviewed like any other code."],
      ["Choose the simplest way to run it", "Managed containers or functions come first. Kubernetes only when there is a team to run it."],
      ["Alert on what users feel", "Alarms follow errors and slow responses, not every processor spike, so people take them seriously."],
    ],
    drivers: [
      ["Existing manual setup", "Resources created by hand must be documented and imported before they can be managed."],
      ["Kubernetes or not", "It adds flexibility and a lasting running cost in skills and time."],
      ["Out-of-hours cover", "On-call support is a separate commitment from building the platform."],
    ],
    faqs: [
      ["Do we need Kubernetes?", "Most small and mid-size products do not. Managed container services handle steady workloads with far less upkeep. Kubernetes makes sense with many services and people dedicated to running it."],
      ["Who owns the AWS account?", "You should, always. Open it with a company email address and your own payment method, then give partners limited access that you can remove."],
    ],
  },
  postgres: {
    name: "PostgreSQL and data work",
    steps: [
      ["Read the slow query log", "A few queries usually cause most of the load. We find those before touching the hardware."],
      ["Fix the design, then the indexes", "Good structure and the right indexes beat a bigger server, and they cost nothing each month."],
      ["Separate reporting", "Heavy reports run on a copy, so month-end does not slow down customers."],
      ["Test the restore", "Backups are restored regularly to a separate server and the time taken is recorded."],
    ],
    drivers: [
      ["Size and growth", "Very large tables need partitioning and careful, staged changes."],
      ["Allowed downtime", "Upgrades with almost no interruption need replication and rehearsals."],
      ["Data sources", "Each source in a pipeline has its own format, schedule and way of failing."],
    ],
    faqs: [
      ["Can PostgreSQL handle our volume?", "Very likely. It serves large systems when tables, indexes and connections are managed well. Specialised analytics databases become useful for huge reporting workloads."],
      ["Do we need a separate vector database for AI search?", "Often not. The pgvector extension stores embeddings next to your existing data and is enough for many projects. Move to a dedicated service only if tests show you need it."],
    ],
  },
  mcp: {
    name: "MCP and agent development",
    steps: [
      ["Choose what to expose", "Only the few actions an assistant needs become MCP tools. A copy of your whole API makes it less reliable."],
      ["Describe tools clearly", "Names, descriptions and examples decide whether the model picks the right tool, so they are tested like code."],
      ["Act as the user", "Requests run with the permissions of the person asking, never with a shared administrator key."],
      ["Limit and log", "Rate limits, confirmation for risky actions and a full record of calls are in place before access widens."],
    ],
    drivers: [
      ["Sign-in method", "Connecting each user's own account through OAuth is safer and takes more work than one shared key."],
      ["Local or hosted server", "A hosted server reaches everyone but needs security, monitoring and uptime."],
      ["Write actions", "Reading data is simple. Creating or changing records needs previews and a way to undo."],
    ],
    faqs: [
      ["What is an MCP server?", "The Model Context Protocol is an open standard that lets AI assistants use outside tools and data. An MCP server offers your system's functions in that standard form, so compatible assistants can use them without a custom connection for each one."],
      ["Is it safe to connect an assistant to our systems?", "It can be, with narrow tools, per-user permissions and confirmation for important actions. Treat text the assistant reads as untrusted, because hidden instructions in a document can try to misuse its tools."],
    ],
  },
  qa: {
    name: "Playwright QA work",
    steps: [
      ["Rank journeys by damage", "The paths that would hurt most if they broke, such as login and payment, are automated first."],
      ["Make tests independent", "Each test creates its own data, so they can run together and in any order."],
      ["Run on every change", "Results appear in the pull request within minutes, with a recording of any failure."],
      ["Remove unreliable tests", "A test that fails at random is fixed or deleted, because people stop trusting the whole suite."],
    ],
    drivers: [
      ["How testable the app is", "Clear labels and test accounts speed things up. Without them, small code changes are needed first."],
      ["Third-party steps", "Payment pages, emails and one-time codes need test modes or stand-ins."],
      ["Browsers and devices", "Each extra combination adds running time and maintenance."],
    ],
    faqs: [
      ["Can automated tests replace manual testing?", "They replace repeated checking. People are still better at judging whether something is confusing, and at trying what nobody planned for. The best results come from using both."],
      ["Should we move from Selenium or Cypress to Playwright?", "Move if your current tests are slow or unreliable, or if you need Safari's engine or several tabs. If the suite is healthy, write only new tests in Playwright and convert old ones as they need changes."],
    ],
  },
} satisfies Record<string, Topic>

type TopicKey = keyof typeof TOPICS

/** First match wins, so specific names come before general ones. */
const RULES: [RegExp, TopicKey][] = [
  [/-hub$/, "partner"],
  [/legacy-php|php-to-nextjs/, "php"], [/dotnet/, "dotnet"], [/magento/, "magento"], [/excel-access/, "excel"],
  [/monolith/, "monolith"], [/wordpress/, "wordpress"], [/failed-software/, "rescue"], [/sql-server/, "sqlserver"],
  [/react-native-to-flutter/, "rnflutter"], [/manual-ops/, "manualops"], [/legacy-rewrite/, "rewrite"],
  [/dedicated-dev|dedicated-developers/, "team"],
  [/ai-ml/, "aiml"], [/python/, "python"], [/react-nextjs/, "react"], [/nodejs/, "node"], [/flutter-mobile-app/, "mobile"],
  [/flutter/, "flutter"], [/typescript/, "typescript"], [/aws-devops/, "aws"], [/postgresql-data/, "postgres"],
  [/mcp-agents/, "mcp"], [/playwright/, "qa"],
  [/rag-chatbot/, "rag"], [/telehealth/, "telehealth"], [/payment-app/, "payments"], [/ecommerce-website/, "ecommerce"], [/crm/, "crm"],
  [/saas-mvp/, "mvp"], [/ai-agent|custom-ai/, "agents"], [/cloud-devops|cloud-security/, "cloud"], [/\berp\b/, "erp"],
  [/web-app/, "web"], [/mobile-app|web-mobile|fintech-app/, "mobile"], [/ai-integration|ai-development/, "ai"],
]

/** What software in each industry has to cope with. */
const INDUSTRIES: Record<string, { name: string; items: Item[] }> = {
  healthcare: { name: "healthcare", items: [
    ["Records that follow a standard", "HL7 and FHIR let systems exchange patient data, but each hospital uses them a little differently. Plan time for its test environment."],
    ["Access by role, with a trail", "Reception, nurses and doctors need different views, and every look at a record should be logged."],
    ["Downtime with patients waiting", "Clinics need a read-only fallback, so today's appointments are visible even when the network fails."],
  ] },
  fintech: { name: "fintech", items: [
    ["A ledger that never forgets", "Transactions are added, never edited. Corrections are new entries, so auditors can rebuild any balance."],
    ["Checks without lost customers", "Identity and fraud checks work best in steps, asking for more proof only when the risk is higher."],
    ["Partners that go down", "Banks and card networks have outages, so payments need clear pending states and safe retries."],
  ] },
  ecommerce: { name: "e-commerce", items: [
    ["Stock shared across channels", "Marketplaces, shops and the website draw from the same stock, so reservations must be quick and accurate."],
    ["Peaks that decide the year", "A sale can bring many times normal traffic. Search, basket and checkout are load tested before it starts."],
    ["Returns as part of the product", "Labels, refunds and restocking should be designed with checkout, not added later by support."],
  ] },
  manufacturing: { name: "manufacturing", items: [
    ["Shop-floor conditions", "Screens are used with gloves, noise and patchy Wi-Fi. Large buttons, scanners and offline work matter."],
    ["Machines of every age", "New equipment speaks OPC UA. Older machines may need a gateway or a simple sensor."],
    ["Traceability both ways", "From a finished item you should reach its raw material batch, and from a batch every item it went into."],
  ] },
  logistics: { name: "logistics", items: [
    ["Drivers with no signal", "Proof of delivery, photos and signatures are saved on the phone and sent when the connection returns."],
    ["Carriers with their own formats", "Some offer modern APIs, others still send EDI files or emails. One internal format keeps this under control."],
    ["Exceptions first", "Planners do not need a map of everything that is on time. They need the late loads at the top."],
  ] },
  "real-estate": { name: "real estate", items: [
    ["Listings from many feeds", "Portals and agents describe the same home in different ways, so matching and removing duplicates is essential."],
    ["Long decisions", "Buyers return over months. Saved searches, viewing history and reminders matter more than a flashy page."],
    ["Documents and signatures", "Offers, contracts and identity papers need secure storage, version control and e-signature."],
  ] },
  saas: { name: "SaaS", items: [
    ["Customers kept apart", "One customer must never see another's data. The rule belongs in the database layer and in automated tests."],
    ["Plans that change", "Pricing will change, so limits and features should be settings and not conditions scattered through the code."],
    ["Releases without a quiet hour", "With users in many time zones, updates must go live gradually and be easy to reverse."],
  ] },
  insurance: { name: "insurance", items: [
    ["Rules that change by date", "A claim is judged by the policy wording on the day it applied, so every rule needs a history."],
    ["Claims full of documents", "Photos, reports and invoices can be read automatically, but doubtful cases should go to a handler with the evidence attached."],
    ["Broker connections", "Brokers use their own systems, so quoting usually means an API and a portal, not one or the other."],
  ] },
  legal: { name: "legal", items: [
    ["Confidentiality between matters", "Access follows the matter and the client, including barriers between teams in the same firm."],
    ["Dates that cannot slip", "Deadlines need reminders, a second person informed and a record that the warning was seen."],
    ["AI with sources", "Drafting and search tools must link to the exact clause or case, because a lawyer has to check it."],
  ] },
  energy: { name: "energy", items: [
    ["Readings by the million", "Meter and sensor data belongs in time-series storage with older data summarised, or costs climb quickly."],
    ["Control systems kept separate", "Business software reads from operational equipment through a protected layer and does not control it directly."],
    ["Crews in remote places", "Inspections, photos and safety checklists have to work a full day without a connection."],
  ] },
  edtech: { name: "education", items: [
    ["Links to the learning platform", "LTI and single sign-on let teachers open your tool from the system they already use."],
    ["Children's data", "Collect as little as possible, set clear retention periods and get the right consent for younger users."],
    ["Everyone at 9 am", "A whole year group logs in within minutes, so tests must reflect that surge and not the daily average."],
  ] },
}

/** What makes sibling pages different: the kind of request behind the search. */
const ANGLES: [RegExp, { label: string; title: string; items: Item[] }][] = [
  [/-zero-downtime$/, { label: "Zero downtime", title: "How the switch happens without closing", items: [
    ["Two systems, one source of truth", "During the move, only one side accepts changes to each kind of record. The other follows it."],
    ["Traffic moved in small shares", "A few percent of users go first. Errors and speed are compared before the share grows."],
    ["A way back that has been tried", "The return route is rehearsed, with a named person who decides and a time limit for deciding."],
  ] }],
  [/-rescue-pod$/, { label: "Rescue team", title: "What a rescue team does in the first two weeks", items: [
    ["Days 1 to 3: control", "Access, backups and hosting are confirmed to be yours, and risky changes are paused."],
    ["Days 4 to 7: diagnosis", "The build is reproduced, the main faults are ranked and the real progress is compared with what was reported."],
    ["Days 8 to 14: first release", "One visible problem is fixed and released, alongside a written plan and price for the rest."],
  ] }],
  [/-enterprise$/, { label: "Enterprise migration", title: "What changes at enterprise scale", items: [
    ["Waves, not one move", "Applications are grouped by what they depend on, and each wave has its own test, date and owner."],
    ["Change approval built in", "Security review, architecture sign-off and freeze periods are in the plan from the start."],
    ["Training and support", "Service desk notes, administrator training and a period of extra cover are priced with the build."],
  ] }],
  [/-audit-plan$/, { label: "Audit first", title: "What a migration audit should give you", items: [
    ["An inventory", "Every component, connection, job and data store, with its owner and whether it is still used."],
    ["Risks in order", "Each risk comes with its likely effect and a recommendation, so you can decide what to accept."],
    ["A plan you can take elsewhere", "Phases, estimates and dependencies are written so any capable team could carry them out."],
  ] }],
  [/-to-[a-z-]+-service$|rescue-service$|workflow-service$/, { label: "Before you start", title: "Three decisions that shape the project", items: [
    ["What stays behind", "Old records and rarely used features can often be archived, which shortens the work straight away."],
    ["Who signs off", "One person on your side should decide when results match. Shared sign-off is a common cause of delay."],
    ["How long to run both", "Set an end date for the old system before starting, or it tends to stay for years."],
  ] }],
  [/-agency-vs-offshore$/, { label: "Comparing suppliers", title: "How to compare a local agency with an offshore team", items: [
    ["Compare the same scope", "Ask both for the same list of features, testing, design and handover. The cheaper quote often leaves something out."],
    ["Ask who does the work", "Some local agencies use offshore developers too. Ask to meet the people who will write the code."],
    ["Price your own time", "Fewer shared hours means more writing things down. Count the time your team will spend on it."],
  ] }],
  [/-enterprise-budget$/, { label: "Budget approval", title: "What to include in the budget request", items: [
    ["The first three years", "Add hosting, licences, support and improvements to the build. Finance will ask for the total."],
    ["Your own people", "Subject experts, testers and a product owner spend real hours, so include them."],
    ["A reserve with rules", "Set money aside for the unknown, and agree in advance who can release it and for what."],
  ] }],
  [/-cost-2026$|-cost-breakdown$|^cost-to-build|-cost-(dubai|toronto)$/, { label: "Reading a quote", title: "How to check any quote you receive", items: [
    ["Look for what is missing", "Testing, data import, app store fees, training and support after launch are the usual omissions."],
    ["Pay for finished work", "Tie payments to working software you can open, not to dates or percentages of effort."],
    ["Agree how changes are priced", "Changes will happen. A fair quote says how they are estimated and approved before you sign."],
  ] }],
  [/^hire-|hire-dedicated-developers$/, { label: "Hiring well", title: "How to choose the right engineer", items: [
    ["Use a small real task", "A paid task from your own backlog tells you more than a puzzle or a list of certificates."],
    ["Read their written updates", "Remote work runs on writing. Clear, honest updates predict a good working relationship."],
    ["Agree the leaving terms", "Notice, handover and removal of access should be settled before the first day."],
  ] }],
  [/-development-company$|-consulting$|-agency$/, { label: "Choosing a company", title: "What to ask before you sign", items: [
    ["Who owns the code, and when", "Ownership should pass to you on payment, with the code in your own repository from day one."],
    ["What happens when it goes wrong", "Ask about a project that ran late and what the company did. Everyone has one."],
    ["Who you will talk to", "Meet the person who will run the work each week, not only the person who sells it."],
  ] }],
]

const topicFor = (slug: string): Topic => TOPICS[RULES.find(([re]) => re.test(slug))?.[1] ?? "custom"]

export function guideFor(page: Pick<CountryProgrammaticPage, "slug" | "matrix">) {
  const { slug } = page
  const topic = topicFor(slug)
  const key = page.matrix === "compliance-industry" ? Object.keys(INDUSTRIES).find((k) => slug.startsWith(`${k}-`)) : undefined
  const special = /healthtech|telehealth/.test(slug) ? "healthcare" : /fintech/.test(slug) ? "fintech" : /real-estate/.test(slug) ? "real-estate" : undefined
  const industry = key || special ? INDUSTRIES[(key || special) as string] : undefined
  const angle = ANGLES.find(([re]) => re.test(slug))?.[1]
  const list = (items: Item[]) => items.map(([title, text]) => ({ title, text }))
  return {
    topicName: topic.name,
    steps: list(topic.steps),
    drivers: list(topic.drivers),
    industry: industry && { name: industry.name, items: list(industry.items) },
    angle: angle && { ...angle, items: list(angle.items) },
  }
}

/** The page's own questions plus the ones buyers ask about this kind of work. Used on the page and in its FAQ data. */
export function faqsFor(page: Pick<CountryProgrammaticPage, "slug" | "matrix" | "faqs">): FaqItem[] {
  const seen = new Set(page.faqs.map((f) => f.question))
  return [...page.faqs, ...topicFor(page.slug).faqs.filter(([q]) => !seen.has(q)).map(([question, answer]) => ({ question, answer }))]
}
