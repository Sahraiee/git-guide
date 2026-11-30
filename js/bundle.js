const U={lv:[["مبتدی","Beginner"],["متوسط","Intermediate"],["حرفه‌ای","Pro"]],toc:["در این صفحه","On this page"],path:["مسیر یادگیری","Learning path"],search:["جست‌وجوی دستور، گزینه یا موضوع…","Search commands, options, topics…"],none:["نتیجه‌ای پیدا نشد.","No results."],home:["صفحهٔ اصلی","Home"],cmds:["دستورها (کلیک = ارسال به کنسول)","Commands (click to send to console)"],title:["آموزش Git","Learn Git"],sub:["از اولین کامیت تا بازیابی تاریخچه؛ یک موضوع را انتخاب کنید.","From first commit to history recovery. Pick a topic."],hint:["کنسول تمرین: مخزن شبیه‌سازی‌شده در مرورگر شما ذخیره می‌شود — help یا task را بزنید، لبهٔ بالا را بکشید","Practice console: a simulated Git repo saved in your browser — type help or task, drag the top edge"],next:["بعدی","Next"],prev:["قبلی","Previous"],desc:["آموزش کامل Git به دو زبان فارسی و انگلیسی: دستورها، کانونشن، reset و revert، سناریوها.","Complete Git tutorial in Persian & English: commands, conventions, reset, revert, scenarios."]};
const GROUPS=[["شروع","Start"],["مبانی","Basics"],["کانونشن‌ها","Conventions"],["برگشت و اصلاح","Undo & Fix"],["سناریوها","Scenarios"],["حرفه‌ای","Advanced"]];
// [group, id, [title fa,en], [blurb fa,en], [explanation fa,en], "command|note fa|note en" lines]
const TOPICS=[
[0,"intro",["گیت چیست؟ تاریخچه","What is Git? History"],["سیستم کنترل نسخهٔ توزیع‌شده","Distributed version control"],["گیت یک سیستم کنترل نسخهٔ توزیع‌شده است: هر کلون کل تاریخچه را دارد و بدون اینترنت هم می‌توان کامیت زد. لینوس توروالدز آن را در ۲۰۰۵ برای هستهٔ لینوکس ساخت؛ ۲۰۰۸ گیت‌هاب راه افتاد، ۲۰۱۸ مایکروسافت آن را خرید و حدود ۲۰۲۰ نام main به پیش‌فرض رایج تبدیل شد.","Git is a distributed version control system: every clone holds the full history, so you can commit offline. Linus Torvalds built it in 2005 for the Linux kernel; GitHub arrived in 2008, Microsoft bought it in 2018, and main became the common default around 2020."],`git --version|بررسی نصب بودن گیت|Check Git is installed
git help commit|راهنمای داخلی هر دستور|Built-in manual for a command`],
[0,"setup",["نصب و تنظیم","Setup"],["هویت و اولین ریپو","Identity and first repo"],["پیش از اولین کامیت هویت خود را تنظیم کنید؛ این اطلاعات روی همهٔ کامیت‌ها ثبت می‌شود. گزینهٔ --global برای کل سیستم و بدون آن فقط برای همان ریپو اعمال می‌شود.","Set your identity before the first commit; it is stamped on every commit. --global applies to your whole account, omit it to configure a single repo."],`git config --global user.name "Hamid"|نام نویسندهٔ کامیت‌ها|Author name on commits
git config --global user.email "hamid@mail.com"|ایمیل (مطابق حساب گیت‌هاب)|Email (match your GitHub account)
git config --global init.defaultBranch main|نام شاخهٔ پیش‌فرض|Default branch name
git config --list|نمایش همهٔ تنظیمات|Show all settings
git init|ساخت ریپوی جدید|Create a new repo
git clone https://github.com/user/repo.git|کپی کامل ریپو با تاریخچه|Copy a repo with full history`],
[1,"basics",["وضعیت و کامیت","Status & Commit"],["چرخهٔ اصلی کار","The core loop"],["چرخهٔ اصلی گیت: تغییر ← add (staging) ← commit. staging به شما اجازه می‌دهد فقط بخشی از تغییرات را در یک کامیت بگذارید. قبل از هر کامیت status و diff را ببینید.","The core loop is change → add (staging) → commit. Staging lets you put only part of your changes into a commit. Check status and diff before every commit."],`touch app.js|ساخت فایل نمونه|Create a sample file
git init|ساخت ریپو|Create the repo
git status|وضعیت فایل‌ها|State of your files
git add .|افزودن همه به staging|Stage everything
git commit -m "feat: add app"|ثبت یک snapshot|Record a snapshot
git log --oneline|تاریخچهٔ فشرده|Compact history
git diff|تغییرات staged‌نشده|Unstaged changes`],
[1,"branch",["شاخه و ادغام","Branch & Merge"],["کار موازی بدون ریسک","Parallel work, no risk"],["برای هر کار یک شاخه بسازید تا main پایدار بماند. merge تاریخچه را حفظ می‌کند و rebase آن را خطی می‌کند؛ rebase را روی شاخه‌های اشتراکی و push‌شده نزنید.","Create a branch per task to keep main stable. merge preserves history while rebase makes it linear; never rebase shared, pushed branches."],`git branch dev|ساخت شاخه|Create a branch
git switch dev|رفتن به شاخه|Switch to a branch
git switch -c feature/x|ساخت و رفتن|Create and switch
git merge dev|ادغام dev در شاخهٔ فعلی|Merge dev into current
git rebase main|بازپخش کامیت‌ها روی main|Replay commits onto main
git branch -d dev|حذف شاخهٔ ادغام‌شده|Delete a merged branch`],
[1,"remote",["ریموت و گیت‌هاب","Remote & GitHub"],["همگام‌سازی با سرور","Sync with the server"],["ریموت نسخه‌ای از ریپو روی سرور است (معمولاً origin). fetch فقط می‌گیرد، pull می‌گیرد و ادغام می‌کند؛ با --rebase تاریخچه تمیزتر می‌ماند.","A remote is a copy of the repo on a server (usually origin). fetch only downloads, pull downloads and integrates; --rebase keeps history cleaner."],`git remote add origin URL|اتصال به ریموت|Connect a remote
git remote -v|نمایش ریموت‌ها|List remotes
git push -u origin main|ارسال و ثبت ردیابی|Push and set upstream
git fetch|دریافت بدون ادغام|Download without merging
git pull --rebase|دریافت و بازپخش|Download and rebase`],
[1,"ignore",["‎.gitignore و تگ","Ignore & Tags"],["نادیده‌گرفتن و نسخه‌بندی","Ignore files, mark releases"],["فایل‌های ساخته‌شده، وابستگی‌ها و رازها را در .gitignore بگذارید. تگ یک نام ثابت برای یک کامیت است و برای نسخه‌های انتشار (Semantic Versioning) استفاده می‌شود.","Put build output, dependencies and secrets in .gitignore. A tag is a permanent name for a commit, used for releases (Semantic Versioning)."],`echo node_modules/ >> .gitignore|نادیده‌گرفتن یک پوشه|Ignore a folder
git tag v1.0.0|تگ سبک|Lightweight tag
git tag -a v1.0.0 -m "Release"|تگ کامل با پیام|Annotated tag with message
git push --tags|ارسال تگ‌ها|Push tags`],
[2,"cc",["کانونشن پیام کامیت","Commit Message Convention"],["پیام‌های خوانا و استاندارد","Readable, standard messages"],["از Conventional Commits استفاده کنید: type(scope): خلاصهٔ امری، حداکثر ۷۲ کاراکتر. نوع‌ها: feat، fix، docs، refactor، test، chore. هر کامیت یک تغییر منطقی؛ این قالب تولید خودکار changelog را ممکن می‌کند.","Use Conventional Commits: type(scope): imperative summary, max 72 chars. Types: feat, fix, docs, refactor, test, chore. One logical change per commit; the format enables automatic changelogs."],`git commit -m "feat(auth): add login"|قابلیت جدید|New feature
git commit -m "fix(api): handle null user"|رفع باگ|Bug fix
git commit -m "docs: update README"|فقط مستندات|Docs only
git commit -m "refactor!: drop v1 API"|! یعنی تغییر ناسازگار|! marks a breaking change`],
[2,"bn",["نام‌گذاری شاخه","Branch Naming"],["قالب و گردش کار تیمی","Format and team flow"],["قالب type/توضیح-کوتاه با حروف کوچک و خط‌تیره. main همیشه قابل‌انتشار بماند، شاخه‌ها کوتاه‌عمر باشند و تغییرات با Pull Request و بازبینی وارد شوند.","Use type/short-description in lowercase with hyphens. Keep main always releasable, branches short-lived, and merge through reviewed Pull Requests."],`git switch -c feature/user-login|قابلیت جدید|New feature
git switch -c bugfix/header|رفع باگ|Bug fix
git switch -c hotfix/payment|اصلاح فوری روی نسخهٔ منتشرشده|Urgent fix for production`],
[3,"restore",["لغو تغییر و فایل فراموش‌شده","Restore & Forgotten File"],["تغییر یا فایل جامانده","Discard change, add missed file"],["restore تغییرات را دور می‌اندازد (برگشت‌ناپذیر برای فایل‌های کامیت‌نشده) یا از staging خارج می‌کند. فایل جامانده را با amend به کامیت قبلی اضافه کنید، ولی amend فقط قبل از push امن است.","restore discards changes (irreversible for uncommitted files) or unstages them. Add a forgotten file to the last commit with amend, but amend is only safe before pushing."],`git restore file.txt|دور انداختن تغییرات فایل|Discard a file's changes
git restore --staged file.txt|خارج کردن از staging|Unstage a file
git add forgot.txt|افزودن فایل جامانده|Stage the missed file
git commit --amend --no-edit|افزودن به کامیت قبلی|Fold into last commit
git commit --amend -m "new message"|اصلاح پیام کامیت|Fix the commit message`],
[3,"reset",["Reset","Reset"],["برگشت به کامیت قبلی","Move back to an earlier commit"],["reset شاخه را به عقب می‌برد. soft تغییرات را staged نگه می‌دارد، mixed (پیش‌فرض) آن‌ها را unstaged می‌کند و hard همه را حذف می‌کند (خطرناک!). فقط برای کامیت‌های push‌نشده؛ برای push‌شده‌ها از revert استفاده کنید.","reset moves the branch backwards. soft keeps changes staged, mixed (default) unstages them, and hard deletes them (dangerous!). Use it only on unpushed commits; use revert for pushed ones."],`git reset --soft HEAD~1|حذف کامیت، نگه‌داشتن staged|Drop commit, keep staged
git reset HEAD~1|حذف کامیت، تغییرات unstaged|Drop commit, unstaged
git reset --hard HEAD~1|حذف کامیت و تغییرات|Drop commit and changes`],
[3,"revert",["Revert و Reflog","Revert & Reflog"],["لغو امن و نجات تاریخچه","Safe undo and rescue"],["revert با ساخت کامیت جدید اثر یک کامیت را خنثی می‌کند و برای کامیت‌های push‌شده امن است. reflog تاریخچهٔ حرکت HEAD را نشان می‌دهد و حتی بعد از reset --hard می‌توانید با آن برگردید.","revert undoes a commit by creating a new one, safe for pushed commits. reflog lists where HEAD has been, so you can recover even after reset --hard."],`git revert HEAD|خنثی کردن آخرین کامیت|Undo the last commit
git revert abc1234|خنثی کردن کامیت مشخص|Undo a specific commit
git reflog|تاریخچهٔ حرکت HEAD|History of HEAD moves
git reset --hard HEAD@{2}|برگشت به وضعیت قبلی|Return to an earlier state`],
[4,"wrongbr",["شاخهٔ اشتباه","Wrong Branch"],["کامیت روی شاخهٔ نادرست","Commit landed on wrong branch"],["کامیت را با cherry-pick به شاخهٔ درست کپی کنید، سپس از شاخهٔ اشتباه با reset حذفش کنید. اگر قبلاً push شده، به‌جای reset از revert استفاده کنید.","Copy the commit to the right branch with cherry-pick, then remove it from the wrong one with reset. If already pushed, use revert instead of reset."],`git switch correct-branch|رفتن به شاخهٔ درست|Go to the right branch
git cherry-pick abc1234|کپی کامیت|Copy the commit
git switch wrong-branch|بازگشت به شاخهٔ اشتباه|Back to the wrong branch
git reset --hard HEAD~1|حذف کامیت از آن|Remove it there`],
[4,"conflict",["تداخل ادغام","Merge Conflict"],["حل تداخل مرحله‌به‌مرحله","Resolve conflicts step by step"],["وقتی دو نفر یک خط را تغییر دهند، گیت نشانه‌های <<<<<<<، ======= و >>>>>>> را وارد فایل می‌کند. نسخهٔ نهایی را دستی بسازید، نشانه‌ها را حذف کنید، سپس add و commit بزنید.","When two people change the same line, Git inserts <<<<<<<, ======= and >>>>>>> markers. Craft the final version by hand, remove the markers, then add and commit."],`git merge dev|شروع ادغام|Start the merge
git status|فایل‌های دارای تداخل|Files in conflict
git add file.txt|علامت‌گذاری حل‌شده|Mark as resolved
git commit|پایان ادغام|Finish the merge
git merge --abort|انصراف و بازگشت|Cancel and go back`],
[4,"secret",["رمز در ریپو","Leaked Secret"],["حذف رمز از تاریخچه","Purge a secret from history"],["اول رمز را در سرویس مربوطه عوض کنید؛ حذف از گیت به‌تنهایی کافی نیست چون ممکن است قبلاً کپی شده باشد. سپس فایل را untrack و از تاریخچه پاک کنید و push اجباری انجام دهید.","First rotate the secret at its provider; deleting it from Git is not enough since it may already be copied. Then untrack it, purge it from history and force-push."],`git rm --cached .env|untrack بدون حذف فایل|Untrack, keep the file
echo .env >> .gitignore|جلوگیری از تکرار|Prevent it happening again
git commit -m "chore: untrack .env"|ثبت تغییر|Record the change
git filter-repo --path .env --invert-paths|پاک‌سازی از کل تاریخچه|Purge from all history`],
[4,"stash",["Stash","Stash"],["کار نیمه‌کاره را کنار بگذار","Shelve unfinished work"],["وقتی باید فوری شاخه عوض کنید ولی کار نیمه‌کاره دارید، تغییرات را در stash بگذارید و بعداً برگردانید. به stash پیام بدهید تا بعداً پیدا کردنش آسان باشد.","When you must switch branches with half-done work, stash it and bring it back later. Give stashes a message so they are easy to find."],`git stash push -m "wip"|ذخیرهٔ موقت|Shelve changes
git stash list|فهرست stashها|List stashes
git stash pop|بازگرداندن و حذف|Restore and drop`],
[5,"pro",["ابزارهای حرفه‌ای","Pro Tools"],["rebase، bisect، worktree","rebase, bisect, worktree"],["rebase تعاملی تاریخچه را قبل از PR تمیز می‌کند (ادغام، ویرایش، حذف کامیت). bisect با جست‌وجوی دودویی کامیت معیوب را پیدا می‌کند، worktree چند شاخه را هم‌زمان باز می‌گذارد و blame نویسندهٔ هر خط را نشان می‌دهد.","Interactive rebase cleans history before a PR (squash, edit, drop). bisect binary-searches for the commit that broke things, worktree keeps several branches checked out at once, and blame shows who wrote each line."],`git rebase -i HEAD~3|ویرایش ۳ کامیت آخر|Edit the last 3 commits
git bisect start|شروع یافتن کامیت معیوب|Hunt the bad commit
git worktree add ../fix hotfix|شاخهٔ دوم در پوشهٔ دیگر|Second branch in another folder
git blame file.txt|نویسندهٔ هر خط|Author of each line
git log --graph --oneline --all|نمودار شاخه‌ها|Branch graph`]];

// Extra beginner-friendly blocks per topic: {t:[title fa,en], p:[text fa,en], r:"term|fa|en" lines, c:"command|fa|en" lines}
const EXTRA={
intro:[
{t:["چرا گیت؟","Why Git?"],p:["بدون گیت پوشه‌هایی مثل project_final_v2_REAL می‌سازید. گیت اجازه می‌دهد هر لحظه به نسخهٔ قبلی برگردید، ببینید چه کسی چه چیزی را چرا تغییر داده و چند نفر هم‌زمان روی یک پروژه کار کنند.","Without Git you end up with folders like project_final_v2_REAL. Git lets you return to any earlier version, see who changed what and why, and lets many people work on one project at once."]},
{t:["اصطلاحات پایه","Key terms"],r:`Repository|پوشه‌ای که گیت تاریخچهٔ پروژه را در آن نگه می‌دارد (پوشهٔ مخفی .git)|The project folder whose history Git tracks (the hidden .git folder)
Commit|عکس فوری (snapshot) از پروژه با پیام و نویسنده؛ مثل نقطهٔ ذخیره در بازی|A snapshot of the project with a message and author, like a save point in a game
Branch|مسیر مستقل کار؛ بدون خراب‌کردن نسخهٔ اصلی روی قابلیت جدید کار می‌کنید|An independent line of work; build a feature without breaking the main version
HEAD|اشاره‌گر به جایی که الان هستید (معمولاً آخرین کامیت شاخهٔ فعلی)|Pointer to where you are now (usually the latest commit of the current branch)
Merge|ترکیب کار دو شاخه|Combining the work of two branches
Remote / origin|نسخهٔ ریپو روی سرور (مثل گیت‌هاب)؛ origin نام پیش‌فرض آن است|The repo copy on a server such as GitHub; origin is its default name
Clone / Fork|clone کپی روی کامپیوتر شماست؛ fork کپی ریپوی دیگران در حساب شماست|clone copies a repo to your computer; fork copies someone else's repo to your account
Pull Request|درخواست ادغام تغییرات شما در پروژه همراه با بازبینی تیم|A request to merge your changes, with team review`}],
basics:[
{t:["سه ناحیه در گیت","The three areas"],p:["مهم‌ترین مفهوم برای مبتدی‌ها: فایل‌ها از سه مرحله می‌گذرند.","The most important idea for beginners: files pass through three stages."],r:`Working Directory|پوشهٔ کار شما؛ جایی که فایل‌ها را ویرایش می‌کنید|Your project folder, where you edit files
Staging Area|سبد کامیت بعدی؛ با git add فایل‌ها را داخلش می‌گذارید و می‌توانید فقط بخشی از تغییرات را انتخاب کنید|The basket for the next commit; git add puts files in it, so you can choose only some changes
Repository|تاریخچهٔ کامیت‌ها؛ git commit محتوای staging را اینجا ثبت می‌کند|The commit history; git commit records the staging area here`},
{t:["حالت‌های یک فایل","File states"],r:`Untracked|فایل جدید که گیت هنوز نمی‌شناسد|A new file Git does not know yet
Modified|فایل شناخته‌شده که تغییر کرده ولی هنوز در staging نیست|A known file changed but not staged yet
Staged|برای کامیت بعدی انتخاب شده|Selected for the next commit
Committed|به‌صورت امن در تاریخچه ثبت شده|Safely stored in history`},
{t:["مثال قدم‌به‌قدم (در کنسول امتحان کنید)","Step-by-step example (try it in the console)"],c:`touch a.txt|۱) ساخت یک فایل|1) Create a file
git init|۲) ساخت ریپو|2) Create the repo
git status|۳) a.txt حالت untracked دارد|3) a.txt is untracked
git add a.txt|۴) رفتن به staging|4) Moves to staging
git status|۵) حالا staged است|5) Now it is staged
git commit -m "feat: add a.txt"|۶) ثبت در تاریخچه|6) Recorded in history
git log --oneline|۷) دیدن کامیت|7) See your commit`}],
cc:[
{t:["ساختار یک پیام کامیت","Anatomy of a commit message"],p:["پیام کامل سه بخش دارد: عنوان، بدنه و پاورقی؛ بین بخش‌ها یک خط خالی بگذارید. قالب عنوان: type(scope): summary. این قالب را Conventional Commits می‌نامند و ابزارها از روی آن changelog و شمارهٔ نسخه را خودکار می‌سازند.","A full message has three parts: subject, body and footer, separated by blank lines. Subject format: type(scope): summary. This is called Conventional Commits, and tools use it to generate changelogs and version numbers automatically."],r:`type|نوع تغییر (اجباری)، مثل feat یا fix|Kind of change (required), such as feat or fix
scope|بخشی از پروژه که تغییر کرده، داخل پرانتز (اختیاری)، مثل auth یا api|Part of the project that changed, in parentheses (optional), e.g. auth or api
summary|خلاصهٔ امری و کوتاه، حداکثر ۷۲ کاراکتر، بدون نقطهٔ پایانی|Short imperative summary, max 72 characters, no trailing period
body|اختیاری؛ توضیح «چرا» و جزئیات، هر خط حداکثر ۷۲ کاراکتر|Optional; explains why and the details, wrap at 72 characters
footer|اختیاری؛ ارجاع به ایشو (Closes #12) یا BREAKING CHANGE|Optional; issue links (Closes #12) or BREAKING CHANGE`},
{t:["نوع‌ها: هر کدام برای چه کاری؟","Types: what each one means"],r:`feat|قابلیت جدید برای کاربر؛ در نسخه‌بندی معنایی نسخهٔ MINOR را بالا می‌برد|A new user-facing feature; bumps MINOR in Semantic Versioning
fix|رفع یک باگ؛ نسخهٔ PATCH را بالا می‌برد|A bug fix; bumps PATCH
docs|فقط مستندات (README، کامنت‌ها)|Documentation only (README, comments)
style|فقط ظاهر کد (فاصله، فرمت، نقطه‌ویرگول) بدون تغییر رفتار|Formatting only (whitespace, semicolons), no behavior change
refactor|بازنویسی ساختار کد بدون افزودن قابلیت و بدون رفع باگ|Restructure code without adding features or fixing bugs
perf|بهبود سرعت یا مصرف حافظه|Performance improvement
test|افزودن یا اصلاح تست‌ها|Adding or fixing tests
build|تغییر سیستم ساخت و وابستگی‌ها (npm، Dockerfile)|Build system and dependencies (npm, Dockerfile)
ci|تنظیمات یکپارچه‌سازی مداوم (GitHub Actions)|Continuous integration config (GitHub Actions)
chore|کارهای نگهداری که در دستهٔ دیگری نمی‌گنجد (مثلاً به‌روزرسانی .gitignore)|Maintenance that fits nowhere else (e.g. updating .gitignore)
revert|خنثی‌سازی یک کامیت قبلی|Reverts an earlier commit`},
{t:["قواعد نوشتن","Writing rules"],r:`Imperative|«add login» بنویسید نه «added login»؛ جمله را کامل کنید: اگر این کامیت اعمال شود، ...|Write add login, not added login; complete the sentence: if applied, this commit will ...
Atomic|هر کامیت فقط یک تغییر منطقی؛ بعداً revert و بررسی آن آسان می‌شود|One logical change per commit; easy to review and revert later
Why|در بدنه بنویسید چرا؛ خود تغییر را از diff می‌شود دید|Explain why in the body; the diff already shows what
Breaking|علامت ! بعد از نوع یا خط BREAKING CHANGE یعنی تغییر ناسازگار (نسخهٔ MAJOR)|A ! after the type or a BREAKING CHANGE line means an incompatible change (MAJOR)
Issues|Closes #12 یا Fixes #8 ایشو را هنگام ادغام می‌بندد|Closes #12 or Fixes #8 closes the issue on merge`}],
bn:[
{t:["پیشوندهای رایج شاخه","Common branch prefixes"],r:`feature/|قابلیت جدید: feature/user-login|A new feature: feature/user-login
bugfix/|رفع باگ در حین توسعه: bugfix/header-overlap|Bug fix during development: bugfix/header-overlap
hotfix/|اصلاح فوری روی نسخهٔ منتشرشده: hotfix/payment-crash|Urgent fix on the released version: hotfix/payment-crash
release/|آماده‌سازی انتشار: release/1.4.0|Release preparation: release/1.4.0
docs/|فقط مستندات: docs/install-guide|Documentation only: docs/install-guide
refactor/ chore/|بازسازی یا نگهداری: refactor/auth-module|Restructure or maintenance: refactor/auth-module`},
{t:["قواعد نام‌گذاری","Naming rules"],r:`lowercase-hyphen|فقط حروف کوچک انگلیسی و خط‌تیره، بدون فاصله و حروف فارسی|Lowercase letters and hyphens only; no spaces or non-ASCII characters
ticket id|شمارهٔ تسک را بیاورید تا ردیابی شود: feature/PROJ-123-user-login|Include the task number for traceability: feature/PROJ-123-user-login
short-lived|شاخه را کوتاه‌عمر نگه دارید و بعد از ادغام حذفش کنید|Keep branches short-lived and delete them after merging`}],
restore:[
{t:["restore، reset و revert چه فرقی دارند؟","restore vs reset vs revert"],r:`restore|روی فایل‌ها کار می‌کند: تغییرات یک فایل را برمی‌گرداند یا از staging خارج می‌کند|Works on files: discards a file's changes or unstages it
reset|شاخه را به کامیت دیگری می‌برد و تاریخچه را بازنویسی می‌کند|Moves the branch to another commit, rewriting history
revert|کامیت جدیدی می‌سازد که اثر کامیت قبلی را برعکس می‌کند؛ تاریخچه حفظ می‌شود|Creates a new commit that cancels an earlier one; history is kept
--amend|آخرین کامیت را جایگزین می‌کند (پیام یا فایل جامانده)؛ بعد از push خطرناک است|Replaces the last commit (message or missed file); dangerous after push`}],
reset:[
{t:["سه حالت reset","The three modes"],p:["قانون طلایی: کامیتی که push شده را reset نکنید، چون هم‌تیمی‌ها تاریخچهٔ متفاوت می‌بینند. برای آن‌ها از revert استفاده کنید.","Golden rule: never reset a commit that is already pushed, because teammates would see different history. Use revert for those."],r:`--soft|فقط شاخه عقب می‌رود و تغییرات در staging می‌مانند؛ مناسب برای ساخت دوبارهٔ کامیت‌ها|Only the branch moves back and changes stay staged; good for redoing commits
--mixed|حالت پیش‌فرض: staging خالی می‌شود ولی فایل‌ها دست‌نخورده می‌مانند|Default: staging is cleared but files stay untouched
--hard|هم staging و هم فایل‌ها برمی‌گردند؛ کار کامیت‌نشده برای همیشه از بین می‌رود|Staging and files both revert; uncommitted work is lost for good`},
{t:["نشانی کامیت‌ها","Naming commits"],r:`HEAD~1|یک کامیت قبل از HEAD|One commit before HEAD
HEAD~3|سه کامیت قبل|Three commits back
abc1234|هر کامیت با هش آن (از git log)|Any commit by its hash (from git log)`}],
revert:[
{t:["نجات با reflog","Rescue with reflog"],p:["اگر اشتباهاً reset --hard زدید، کامیت‌ها پاک نشده‌اند. git reflog را بزنید، هش وضعیت دلخواه را پیدا کنید و git reset --hard هش را اجرا کنید. گیت معمولاً حدود ۹۰ روز این سوابق را نگه می‌دارد.","If you ran reset --hard by mistake, the commits are not gone. Run git reflog, find the hash of the state you want, then git reset --hard hash. Git usually keeps these records for about 90 days."]}],
conflict:[
{t:["نشانه‌های تداخل یعنی چه؟","Reading conflict markers"],r:`<<<<<<< HEAD|شروع نسخهٔ شاخهٔ فعلی شما|Start of your current branch's version
=======|جداکننده بین دو نسخه|Divider between the two versions
>>>>>>> dev|پایان نسخهٔ شاخهٔ دیگر (dev)|End of the other branch's version (dev)`},
{t:["تمرین کامل تداخل در کنسول","Full conflict practice in the console"],c:`git init|ساخت ریپو|Create the repo
echo base > a.txt|فایل پایه|Base file
git add .|staging|Stage it
git commit -m "init"|اولین کامیت|First commit
git switch -c dev|ساخت شاخه|Create a branch
echo dev-change > a.txt|ویرایش در dev|Edit on dev
git commit -am "dev edit"|کامیت در dev|Commit on dev
git switch main|بازگشت به main|Back to main
echo main-change > a.txt|ویرایش همان خط|Edit the same line
git commit -am "main edit"|کامیت در main|Commit on main
git merge dev|تداخل رخ می‌دهد|Conflict happens
cat a.txt|نشانه‌ها را ببینید|See the markers
echo final > a.txt|حل دستی|Resolve by hand
git add a.txt|علامت‌گذاری حل‌شده|Mark as resolved
git commit -m "merge dev"|پایان ادغام|Finish the merge`}]
};

// Full option reference: appends blocks to EXTRA. Row format: option|use & purpose (fa)|use & purpose (en)
const add=(id,...b)=>(EXTRA[id]=EXTRA[id]||[]).push(...b);
add("setup",
{t:["git config: سه سطح تنظیمات","git config: three levels"],p:["تنظیمات در سه سطح ذخیره می‌شوند و سطح نزدیک‌تر برنده است: local، سپس global، سپس system.","Settings live at three levels and the closest one wins: local, then global, then system."],r:`--local|فقط همین ریپو (پیش‌فرض)؛ مثلاً ایمیل کاری برای یک پروژه|This repo only (default); e.g. a work email for one project
--global|همهٔ ریپوهای کاربر شما (فایل ‎~/.gitconfig)؛ نام و ایمیل شخصی|All your repos (~/.gitconfig); your personal name and email
--system|همهٔ کاربران دستگاه؛ مخصوص مدیر سیستم|All users on the machine; for sysadmins
--list|نمایش همهٔ تنظیمات مؤثر|Show every effective setting
--unset key|حذف یک تنظیم|Remove a setting`},
{t:["کلیدهای پرکاربرد config","Useful config keys"],r:`core.editor|ویرایشگر پیام کامیت، مثل code --wait|Editor for commit messages, e.g. code --wait
pull.rebase true|pull همیشه rebase کند؛ تاریخچهٔ خطی|Make pull rebase by default; linear history
init.defaultBranch|نام شاخهٔ اول ریپوهای جدید|Name of the first branch in new repos
alias.st status|میان‌بر: git st = git status|Shortcut: git st runs git status
core.autocrlf|پایان خط ویندوز/لینوکس؛ true در ویندوز، input در مک و لینوکس|Line endings; true on Windows, input on macOS/Linux`},
{t:["init و clone: همهٔ گزینه‌ها","init and clone options"],r:`init -b main|ساخت ریپو با نام شاخهٔ دلخواه|Create a repo with a chosen branch name
init --bare|ریپوی بدون پوشهٔ کار؛ فقط برای سرور مشترک|Repo with no working tree; for a shared server
clone --depth 1|فقط آخرین کامیت؛ دانلود سریع ریپوهای بزرگ و CI|Latest commit only; fast for huge repos and CI
clone -b dev|کلون و رفتن مستقیم به شاخهٔ dev|Clone and check out dev directly
clone --single-branch|فقط یک شاخه را بگیر|Fetch only one branch
clone --recurse-submodules|زیرپروژه‌ها (submodule) را هم بگیر|Also fetch submodules
clone URL folder|کلون در پوشه‌ای با نام دلخواه|Clone into a custom folder name`});
add("basics",
{t:["git status: گزینه‌ها","git status options"],r:`-s|خروجی فشرده؛ حرف چپ = staged، حرف راست = unstaged|Short output; left letter = staged, right = unstaged
-b|نام شاخه را در خروجی فشرده هم نشان می‌دهد|Show branch info in short output
--ignored|فایل‌های ignore‌شده را هم فهرست کن|Also list ignored files
-uno|فایل‌های untracked را پنهان کن؛ در پروژه‌های بزرگ سریع‌تر است|Hide untracked files; faster in large projects`},
{t:["git add: همهٔ شکل‌ها","git add: every form"],p:["تفاوت اصلی: . فقط پوشهٔ فعلی، -A کل ریپو و -u فقط فایل‌های شناخته‌شده.","The key difference: . means the current folder, -A the whole repo, -u only already-tracked files."],r:`.|همهٔ تغییرات پوشهٔ فعلی و زیرپوشه‌ها|Everything in the current folder and below
-A|همهٔ ریپو شامل حذف‌ها|Whole repo, including deletions
-u|فقط فایل‌های tracked (ویرایش و حذف)؛ فایل جدید نه|Tracked files only (edits, deletions); no new files
-p|انتخاب تکه‌تکهٔ تغییرات (y/n/s/e)؛ برای کامیت‌های تمیز و کوچک|Pick changes hunk by hunk (y/n/s/e); for small clean commits
-f|اجبار به افزودن فایل ignore‌شده|Force-add an ignored file
-n|فقط نشان بده چه اضافه می‌شود|Dry run: show what would be added`},
{t:["git commit: همهٔ گزینه‌ها","git commit: all options"],r:`-m "msg"|پیام همان‌جا؛ چند -m یعنی چند پاراگراف (عنوان و بدنه)|Inline message; repeated -m makes paragraphs (subject and body)
-a|فایل‌های tracked را خودکار stage کن (فایل جدید نه)|Auto-stage tracked files (not new ones)
-am|ترکیب -a و -m؛ پرکاربردترین میان‌بر|-a plus -m; the most common shortcut
--amend|کامیت آخر را جایگزین کن؛ فقط قبل از push|Replace the last commit; only before pushing
--no-edit|همراه amend پیام قبلی را نگه می‌دارد|With amend, keeps the previous message
--allow-empty|کامیت بدون تغییر؛ مثلاً برای راه‌انداختن CI|Commit with no changes; e.g. to trigger CI
-v|diff را در ویرایشگر پیام نشان بده|Show the diff in the message editor
-S|امضای GPG/SSH؛ نشان Verified در گیت‌هاب|GPG/SSH signature; the Verified badge on GitHub`},
{t:["git log: فیلتر و نمایش","git log: filters and views"],r:`--oneline|هر کامیت یک خط (هش کوتاه و پیام)|One line per commit (short hash and message)
--graph|نمودار شاخه‌ها و ادغام‌ها؛ با --all کامل می‌شود|Branch and merge graph; combine with --all
--all|همهٔ شاخه‌ها نه فقط فعلی|All branches, not only the current one
-n 5|فقط ۵ کامیت آخر|Only the last 5 commits
-p|diff هر کامیت|Each commit's diff
--stat|فایل‌های تغییرکرده و تعداد خط|Changed files and line counts
--author="Hamid"|فیلتر نویسنده|Filter by author
--since="2 weeks ago"|کامیت‌های بعد از یک زمان (--until برعکس)|Commits after a date (--until is the reverse)
--grep="fix"|جست‌وجو در پیام‌ها|Search commit messages
-- file|تاریخچهٔ یک فایل|History of one file
-S"text"|کامیت‌هایی که تعداد یک متن را عوض کرده‌اند؛ برای ردیابی ورود یا حذف یک تابع|Commits that changed the count of a string; to trace when a function appeared or vanished`},
{t:["git diff: چه چیزی با چه چیزی؟","git diff: what against what"],r:`(بدون پارامتر)|پوشهٔ کار در برابر staging (unstaged)|Working directory vs staging (unstaged)
--staged|staging در برابر آخرین کامیت؛ قبل از commit حتماً ببینید|Staging vs last commit; always check before committing
HEAD|همهٔ تغییرات نسبت به آخرین کامیت|All changes vs the last commit
a..b|تفاوت دو شاخه یا کامیت|Difference between two branches or commits
--stat|فقط خلاصه|Summary only
--name-only|فقط نام فایل‌ها|File names only
-w|فاصله‌ها را نادیده بگیر|Ignore whitespace`});
add("branch",
{t:["git branch: گزینه‌ها","git branch options"],r:`(بدون پارامتر)|فهرست شاخه‌های محلی؛ ستاره = شاخهٔ فعلی|List local branches; * marks the current one
-a|محلی و ریموت|Local and remote
-r|فقط ریموت|Remote only
-vv|آخرین کامیت و شاخهٔ ردیابی‌شده|Last commit and tracked upstream
-d|حذف امن؛ فقط اگر ادغام شده|Safe delete; only if merged
-D|حذف اجباری؛ کار ادغام‌نشده از دست می‌رود|Force delete; unmerged work is lost
-m new|تغییر نام شاخه|Rename a branch
--merged / --no-merged|شاخه‌های ادغام‌شده یا نشده؛ برای پاک‌سازی|Merged or unmerged branches; for cleanup`},
{t:["git switch: گزینه‌ها","git switch options"],r:`-c name|ساخت و رفتن|Create and switch
-c name start|ساخت از شاخه یا کامیت مشخص|Create from a given branch or commit
-|بازگشت به شاخهٔ قبلی|Return to the previous branch
--detach hash|رفتن به یک کامیت بدون شاخه (detached HEAD)؛ فقط برای بررسی|Go to a commit with no branch (detached HEAD); inspection only`},
{t:["انواع merge","Types of merge"],p:["انتخاب نوع ادغام شکل تاریخچه را تعیین می‌کند.","The merge type decides the shape of your history."],r:`Fast-forward|شاخهٔ مقصد جلو نرفته؛ فقط اشاره‌گر جلو می‌آید و کامیت ادغام ساخته نمی‌شود|Target has not diverged; the pointer just moves and no merge commit is made
Three-way|دو شاخه از هم جدا شده‌اند؛ کامیت ادغام با دو والد ساخته می‌شود|Branches diverged; a merge commit with two parents is created
--no-ff|همیشه کامیت ادغام بساز تا تاریخچهٔ قابلیت‌ها دیده شود|Always create a merge commit so feature history stays visible
--ff-only|فقط اگر fast-forward ممکن باشد؛ وگرنه خطا (ایمن)|Only if fast-forward is possible, else error (safe)
--squash|همهٔ کامیت‌ها را یکی می‌کند و خودتان commit می‌زنید؛ main تمیز می‌ماند|Combines all commits into one for you to commit; keeps main tidy
--abort|لغو ادغام تداخل‌دار|Cancel a conflicted merge`},
{t:["rebase: گزینه‌ها و تفاوت با merge","rebase: options and how it differs from merge"],p:["merge تاریخچهٔ واقعی را حفظ می‌کند؛ rebase کامیت‌ها را روی پایهٔ جدید بازنویسی می‌کند و تاریخچه را خطی می‌کند. هرگز شاخهٔ مشترک و push‌شده را rebase نکنید.","merge keeps the real history; rebase rewrites commits onto a new base for a linear history. Never rebase a shared, pushed branch."],r:`rebase main|کامیت‌های شاخه را روی نوک main بازپخش کن|Replay branch commits on top of main
-i|ویرایش تعاملی کامیت‌ها (بخش ابزارهای حرفه‌ای)|Interactive editing (see Pro Tools)
--onto|انتقال بخشی از کامیت‌ها به پایهٔ دیگر|Move a range of commits to another base
--continue|بعد از حل تداخل ادامه بده|Continue after resolving a conflict
--skip|کامیت مشکل‌دار را رد کن|Skip the problematic commit
--abort|انصراف و بازگشت به قبل از rebase|Cancel and return to the pre-rebase state`});
add("remote",
{t:["git remote","git remote"],r:`-v|فهرست ریموت‌ها با آدرس|List remotes with URLs
add name URL|افزودن ریموت؛ مثلاً upstream برای fork|Add a remote; e.g. upstream for a fork
rename a b|تغییر نام ریموت|Rename a remote
remove name|حذف ریموت|Remove a remote
set-url name URL|تغییر آدرس؛ مثلاً HTTPS به SSH|Change the URL; e.g. HTTPS to SSH
show origin|جزئیات و وضعیت شاخه‌ها|Details and branch status`},
{t:["git push: گزینه‌ها","git push options"],r:`-u|ثبت ردیابی؛ از آن به بعد فقط git push کافی است|Set upstream; afterwards plain git push works
--force-with-lease|push اجباری امن؛ اگر دیگری چیزی فرستاده باشد رد می‌شود (بعد از rebase)|Safe force push; refuses if someone else pushed (after rebase)
--force|بازنویسی بی‌قیدوشرط ریموت؛ خطرناک|Unconditionally overwrites the remote; dangerous
--tags|ارسال تگ‌ها|Push tags
--delete origin name|حذف شاخه از ریموت|Delete a branch on the remote
--all|ارسال همهٔ شاخه‌ها|Push all branches`},
{t:["fetch و pull","fetch and pull"],r:`fetch|دریافت بدون تغییر فایل‌های شما؛ ایمن و برای بررسی|Download without touching your files; safe, for review
fetch --prune|حذف ردیابی شاخه‌های پاک‌شده در ریموت|Drop tracking of branches deleted remotely
fetch --all|دریافت از همهٔ ریموت‌ها|Fetch from every remote
pull|معادل fetch و سپس merge|Equals fetch then merge
pull --rebase|دریافت و rebase؛ بدون کامیت ادغام اضافه|Fetch and rebase; no extra merge commit
pull --ff-only|فقط fast-forward؛ بدون غافلگیری|Fast-forward only; no surprises`});
add("ignore",
{t:["الگوهای .gitignore","gitignore patterns"],r:`*.log|هر فایل با پسوند log|Any file ending in .log
build/|پوشهٔ build با همهٔ محتویات|The build folder and all its content
/todo.txt|فقط todo.txt در ریشهٔ پروژه|Only todo.txt at the project root
**/temp|پوشهٔ temp در هر عمقی|A temp folder at any depth
!keep.log|استثنا: این فایل نادیده گرفته نشود|Exception: do not ignore this file
git check-ignore -v f|بفهمید کدام قاعده فایل را ignore کرده|Find which rule ignores a file
git rm --cached f|فایل tracked را از گیت خارج کن ولی روی دیسک نگه دار|Untrack a file but keep it on disk`},
{t:["انواع تگ و نسخه‌بندی","Tag types and versioning"],r:`Lightweight|فقط یک نام روی کامیت؛ نشانهٔ موقت|Just a name on a commit; a temporary marker
Annotated (-a)|شیء کامل با نویسنده، تاریخ و پیام؛ برای انتشار رسمی|Full object with author, date and message; for official releases
tag -l "v1.*"|فهرست تگ‌ها با الگو|List tags matching a pattern
tag -d v1.0.0|حذف تگ محلی|Delete a local tag
push origin v1.0.0|ارسال یک تگ|Push one tag
SemVer|MAJOR.MINOR.PATCH: تغییر ناسازگار، قابلیت جدید، رفع باگ|MAJOR.MINOR.PATCH: breaking change, new feature, bug fix`});
add("restore",
{t:["git restore: گزینه‌ها","git restore options"],r:`file|تغییرات پوشهٔ کار را دور بینداز؛ برگشت‌ناپذیر|Discard working changes; irreversible
--staged|از staging خارج کن، فایل دست‌نخورده|Unstage, file untouched
--source=HEAD~2 file|بازیابی فایل از یک کامیت دیگر|Restore a file from another commit
--staged --worktree|هر دو را هم‌زمان برگردان|Reset both at once
-p|برگرداندن تکه‌تکه|Restore hunk by hunk
.|همهٔ فایل‌ها|All files`},
{t:["git clean: حذف فایل‌های untracked","git clean: removing untracked files"],p:["همیشه اول با -n پیش‌نمایش بگیرید؛ فایل‌های حذف‌شده برنمی‌گردند.","Always preview with -n first; deleted files cannot come back."],r:`-n|پیش‌نمایش؛ همیشه اول|Preview; always first
-f|حذف فایل‌های untracked|Delete untracked files
-d|پوشه‌ها را هم حذف کن|Also remove folders
-x|فایل‌های ignore‌شده را هم؛ بسیار خطرناک|Also ignored files; very dangerous`});
add("revert",
{t:["git revert: گزینه‌ها","git revert options"],r:`-n|اثر را اعمال کن ولی commit نزن؛ برای ترکیب چند revert در یک کامیت|Apply the undo without committing; to combine several reverts
--no-edit|پیام پیش‌فرض را بپذیر|Accept the default message
-m 1|revert یک کامیت ادغام؛ والد ۱ معمولاً main است|Revert a merge commit; parent 1 is usually main
A..B|چند کامیت پشت‌سرهم|A range of commits`});
add("wrongbr",
{t:["git cherry-pick: گزینه‌ها","git cherry-pick options"],r:`-x|هش کامیت اصلی را در پیام ثبت کن؛ برای ردیابی|Record the original hash in the message; for traceability
-n|فقط اعمال کن، commit نزن|Apply without committing
A..B|چند کامیت پشت‌سرهم|A range of commits
--continue / --abort|ادامه یا انصراف بعد از تداخل|Continue or cancel after a conflict`});
add("stash",
{t:["git stash: همهٔ زیردستورها","git stash: all subcommands"],r:`push -m "msg"|ذخیره با پیام|Save with a message
push -u|فایل‌های untracked را هم ذخیره کن|Include untracked files
push -a|فایل‌های ignore‌شده را هم|Include ignored files too
list|فهرست stashها|List stashes
apply stash@{1}|اعمال بدون حذف؛ برای استفاده در چند شاخه|Apply without dropping; to reuse on several branches
pop|اعمال و حذف|Apply and drop
drop stash@{0}|حذف یکی|Drop one
show -p|نمایش محتوای stash|Show a stash's content
branch name|ساخت شاخه از stash|Create a branch from a stash
clear|حذف همه|Drop them all`});
add("pro",
{t:["دستورهای rebase -i","Interactive rebase commands"],r:`pick|کامیت را نگه دار|Keep the commit
reword|فقط پیام را عوض کن|Change only the message
edit|توقف برای تغییر محتوای کامیت|Stop to change the commit's content
squash|ادغام با کامیت قبلی و ترکیب پیام‌ها|Meld into the previous commit and combine messages
fixup|مثل squash ولی پیام این کامیت دور ریخته می‌شود|Like squash but discards this commit's message
drop|حذف کامیت|Delete the commit`},
{t:["bisect، blame و worktree","bisect, blame and worktree"],r:`bisect start / bad / good|جست‌وجوی دودویی: نسخهٔ خراب و سالم را بگویید تا گیت وسط را امتحان کند|Binary search: mark bad and good and Git checks the middle
bisect run script|پیدا کردن خودکار کامیت معیوب با یک اسکریپت تست|Find the bad commit automatically with a test script
bisect reset|پایان و بازگشت|Finish and return
blame -L 10,20 f|فقط خط‌های ۱۰ تا ۲۰|Only lines 10 to 20
blame -w|تغییر فاصله‌ها را نادیده بگیر|Ignore whitespace changes
worktree add path branch|شاخهٔ دوم در پوشهٔ دیگر، بدون stash یا کلون دوباره|A second branch in another folder, no stash or re-clone
worktree list / remove|فهرست یا حذف|List or remove`});

// Simple schematic figures, prepended to topics. Spec: "id:x:y[:cls] ...|a-b ...|label>node ..." (cls: n=new, g=ghost, m=merge)
const pre=(id,...b)=>(EXTRA[id]=EXTRA[id]||[]).unshift(...b);
const L1="A:0:0 B:1:0 C:2:0|A-B B-C|main>C",BR="A:0:0 B:1:0 C:2:0 D:1:1 E:2:1|A-B B-C B-D D-E|main>C feature>E";
pre("branch",
{t:["شاخه واقعاً چیست؟","What a branch really is"],p:["شاخه فقط یک برچسب متحرک روی یک کامیت است (فایلی کوچک که هش را نگه می‌دارد)، پس ساخت و حذفش تقریباً رایگان است. وقتی کامیت می‌زنید برچسب شاخهٔ فعلی یک قدم جلو می‌رود و بقیهٔ برچسب‌ها سر جایشان می‌مانند.","A branch is just a movable label on one commit (a tiny file holding a hash), so creating and deleting it is nearly free. When you commit, the current branch's label moves one step forward and the others stay put."],f:[["قبل از کامیت روی feature فقط main داریم؛ بعد، feature با یک کامیت جدید از main جدا شده است.","Before there is only main; afterwards feature has split off with one new commit.",L1,"A:0:0 B:1:0 C:2:0 D:3:1:n|A-B B-C C-D|main>C feature>D"]]},
{t:["merge، rebase، squash و cherry-pick: تفاوت در یک نگاه","merge, rebase, squash and cherry-pick at a glance"],p:["قاعدهٔ سرانگشتی: تا وقتی کارتان را با کسی به اشتراک نگذاشته‌اید، rebase برای به‌روز نگه‌داشتن شاخه مجاز است؛ بعد از push و اشتراک فقط merge. در بیشتر تیم‌ها Pull Request با squash merge بسته می‌شود.","Rule of thumb: until you share your work, rebase is fine to keep a branch up to date; after pushing and sharing, only merge. Most teams close Pull Requests with squash merge."],r:`merge|تاریخچهٔ واقعی را نگه می‌دارد و اگر شاخه‌ها از هم جدا شده باشند کامیت ادغام با دو والد می‌سازد. برای شاخه‌های مشترک امن است ولی تاریخچه شلوغ می‌شود.|Keeps the real history and, if branches diverged, creates a merge commit with two parents. Safe for shared branches but history gets busier.
rebase|کامیت‌های شما را کپی می‌کند و روی نوک شاخهٔ دیگر می‌گذارد؛ تاریخچه خطی می‌شود ولی هش‌ها عوض می‌شوند. فقط برای شاخهٔ شخصی و push‌نشده.|Copies your commits onto the tip of another branch; history becomes linear but hashes change. Only for personal, unpushed branches.
merge --squash|همهٔ کامیت‌های شاخه را در یک کامیت با یک والد فشرده می‌کند؛ شاخهٔ قبلی «ادغام‌شده» حساب نمی‌شود. مناسب PR تیمی.|Squashes the whole branch into one commit with a single parent; the old branch no longer counts as merged. Good for team PRs.
cherry-pick|فقط یک یا چند کامیت مشخص را کپی می‌کند، نه کل شاخه. برای hotfix یا انتقال کامیتی که روی شاخهٔ اشتباه رفته.|Copies only specific commits, not the whole branch. For hotfixes or moving a commit that landed on the wrong branch.`},
{t:["merge: دو نتیجهٔ ممکن","merge: two possible outcomes"],f:[["Fast-forward: main از C جلو نرفته بود، پس فقط برچسب جلو می‌آید و هیچ کامیت جدیدی ساخته نمی‌شود.","Fast-forward: main had not moved past C, so the label just slides forward and no new commit is made.","A:0:0 B:1:0 C:2:0 D:3:1 E:4:1|A-B B-C C-D D-E|main>C feature>E","A:0:0 B:1:0 C:2:0 D:3:0 E:4:0|A-B B-C C-D D-E|main=feature>E"],["Three-way: هر دو شاخه جلو رفته‌اند، پس گیت کامیت ادغام M را با دو والد می‌سازد و هیچ کامیت قبلی تغییر نمی‌کند.","Three-way: both branches moved on, so Git creates merge commit M with two parents and no existing commit changes.","A:0:0 B:1:0 C:2:0 F:3:0 D:2:1 E:3:1|A-B B-C C-F B-D D-E|main>F feature>E","A:0:0 B:1:0 C:2:0 F:3:0 D:2:1 E:3:1 M:4:0:m|A-B B-C C-F B-D D-E F-M E-M|main>M feature>E"]]},
{t:["rebase: کپی می‌کند، جابه‌جا نمی‌کند","rebase: it copies, it does not move"],p:["تفاوت ریز و مهم: D و E واقعاً جابه‌جا نمی‌شوند؛ نسخهٔ کپی D′ و E′ با هش جدید ساخته می‌شود و نسخه‌های قدیمی بی‌صاحب (خاکستری) می‌مانند. اگر قبلاً D و E را push کرده باشید، هم‌تیمی‌ها هنوز نسخهٔ قدیمی را دارند و تاریخچه‌ها با هم نمی‌خوانند.","The subtle but important point: D and E are not really moved; copies D′ and E′ get new hashes and the old ones (grey) are orphaned. If D and E were already pushed, teammates still have the old ones and histories no longer match."],f:[["rebase فقط شاخهٔ feature را عوض می‌کند و main دست‌نخورده می‌ماند؛ نتیجه یک خط مستقیم بدون کامیت ادغام است.","rebase changes only feature and leaves main untouched; the result is one straight line with no merge commit.",BR,"A:0:0 B:1:0 C:2:0 D':3:0:n E':4:0:n D:1:1:g E:2:1:g|A-B B-C C-D' D'-E' B-D D-E|main>C feature>E'"]]},
{t:["squash و cherry-pick","squash and cherry-pick"],f:[["squash: سه کامیت feature در یک کامیت S روی main فشرده می‌شود. S والد دوم ندارد، پس گیت نمی‌داند feature ادغام شده و حذفش با -D لازم است.","squash: three feature commits are squeezed into one commit S on main. S has no second parent, so Git does not know feature was merged and deleting it needs -D.","A:0:0 B:1:0 C:2:0 D:1:1 E:2:1 F:3:1|A-B B-C B-D D-E E-F|main>C feature>F","A:0:0 B:1:0 C:2:0 S:3:0:n D:1:1:g E:2:1:g F:3:1:g|A-B B-C C-S B-D D-E E-F|main>S feature>F"],["cherry-pick: فقط E کپی می‌شود (نه D). کپی E′ هش جدید دارد و feature دست‌نخورده می‌ماند.","cherry-pick: only E is copied (not D). The copy E′ has a new hash and feature is untouched.",BR,"A:0:0 B:1:0 C:2:0 E':3:0:n D:1:1 E:2:1|A-B B-C C-E' B-D D-E|main>E' feature>E"]]});
pre("reset",{t:["reset و revert: یک تفاوت ریز","reset vs revert: one subtle difference"],f:[["reset: برچسب main به B برمی‌گردد و C بی‌صاحب (خاکستری) می‌شود؛ تاریخچه بازنویسی شده است.","reset: the main label goes back to B and C is orphaned (grey); history is rewritten.",L1,"A:0:0 B:1:0 C:2:0:g|A-B B-C|main>B"],["revert: C سر جایش می‌ماند و کامیت جدید R اثر آن را برعکس می‌کند؛ تاریخچه فقط جلو می‌رود.","revert: C stays and a new commit R reverses its effect; history only moves forward.",L1,"A:0:0 B:1:0 C:2:0 R:3:0:n|A-B B-C C-R|main>R"]]});
pre("restore",{t:["amend: کامیت جدید می‌سازد","amend creates a new commit"],f:[["amend کامیت C را ویرایش نمی‌کند؛ کامیت جدید C′ می‌سازد و C را کنار می‌گذارد. اگر C را push کرده باشید، تاریخچهٔ شما با ریموت جدا می‌شود.","amend does not edit C; it creates a new commit C′ and abandons C. If C was pushed, your history now diverges from the remote.",L1,"A:0:0 B:1:0 C:2:0:g C':2:1:n|A-B B-C B-C'|main>C'"]]});
pre("remote",{t:["fetch و pull: فرقشان کجاست؟","fetch vs pull: where they differ"],f:[["fetch: فقط origin/main را جلو می‌برد؛ شاخهٔ main شما و فایل‌هایتان دست‌نخورده می‌مانند، پس برای بررسی امن است.","fetch: only moves origin/main; your main branch and files stay untouched, so it is safe for inspection.","A:0:0 B:1:0|A-B|main=origin/main>B","A:0:0 B:1:0 C:2:0:n|A-B B-C|main>B origin/main>C"],["pull: همان fetch است به‌علاوهٔ merge (یا rebase)، پس main شما هم جلو می‌آید.","pull: the same fetch plus a merge (or rebase), so your main moves forward too.","A:0:0 B:1:0|A-B|main=origin/main>B","A:0:0 B:1:0 C:2:0:n|A-B B-C|main=origin/main>C"]]});
pre("basics",{t:["مسیر فایل‌ها بین سه ناحیه","How files travel between the three areas"],w:1,p:["پیکان‌های رفت با add و commit جلو می‌روند و پیکان‌های برگشت با restore عقب می‌آیند.","Forward arrows move with add and commit; backward arrows move with restore."]});

// Scenario topics: story first (lead), then solution (EXTRA block), then commands. Row: id, title, blurb, story, solution, commands
const SC=[
["rejected",["push رد شد (rejected)","Push Rejected"],["هم‌تیمی‌تان جلوتر رفته","A teammate pushed first"],
["می‌خواهید کارتان را push کنید و گیت با پیام rejected و عبارت non-fast-forward جلویتان را می‌گیرد. دلیلش این است که هم‌تیمی‌تان بعد از آخرین باری که کد را گرفتید روی همان شاخه کامیتی فرستاده و ریموت چیزی دارد که شما ندارید. گیت اجازه نمی‌دهد push شما کار او را بازنویسی کند.","You try to push and Git stops you with rejected and non-fast-forward. A teammate pushed to the same branch after your last download, so the remote holds commits you do not have. Git refuses to let your push overwrite their work."],
["اول کار او را بگیرید و با کار خودتان ترکیب کنید، بعد push کنید. pull --rebase کامیت‌های شما را روی کار او می‌گذارد و تاریخچه خطی می‌ماند؛ pull معمولی یک کامیت ادغام می‌سازد. برای دور زدن خطا force push نزنید چون کار هم‌تیمی‌تان پاک می‌شود؛ فقط بعد از بازنویسی شخصی تاریخچه و با --force-with-lease.","First download their work and combine it with yours, then push. pull --rebase replays your commits on top of theirs and keeps history linear; a plain pull creates a merge commit. Do not force-push to get around the error because it erases your teammate's work; use --force-with-lease only after rewriting your own history."],
`git pull --rebase|دریافت و قراردادن کامیت‌های شما روی کار او|Download and replay your commits on top of theirs
git push|ارسال بعد از همگام‌شدن|Push once you are in sync
git push --force-with-lease|فقط اگر خودتان تاریخچه را بازنویسی کرده‌اید؛ اگر دیگری چیزی فرستاده باشد رد می‌شود|Only if you rewrote history yourself; refuses if someone else pushed`],
["onmain",["کار روی main زده شد","Work Landed on main"],["کامیت‌ها باید به شاخهٔ جدا بروند","Commits belong on a branch"],
["بی‌خبر چند کامیت را مستقیم روی main زده‌اید، در حالی که تیم می‌خواهد هر کار در شاخهٔ جدا و با Pull Request برود. هنوز push نکرده‌اید و می‌خواهید کامیت‌ها به یک شاخهٔ تازه بروند و main دوباره مثل ریموت تمیز شود.","Without noticing, you committed straight to main while your team wants every change on its own branch with a Pull Request. You have not pushed yet and want the commits on a fresh branch with main clean again, like the remote."],
["شاخهٔ تازه‌ای از وضعیت فعلی بسازید؛ کامیت‌ها همراهش می‌آیند. بعد به main برگردید و با reset --hard آن را به origin/main برگردانید. این فقط وقتی امن است که چیزی push نشده باشد و کار کامیت‌نشده‌ای در main نداشته باشید.","Create a new branch from where you are; the commits come with it. Then go back to main and reset it to origin/main with reset --hard. This is only safe when nothing was pushed and you have no uncommitted work on main."],
`git switch -c feature/my-work|ساخت شاخه با همین کامیت‌ها|Branch off with these commits
git switch main|رفتن به main|Go to main
git reset --hard origin/main|main را مثل ریموت کن (فقط اگر push نشده)|Make main match the remote (only if unpushed)
git switch feature/my-work|ادامهٔ کار|Carry on`],
["detached",["Detached HEAD","Detached HEAD"],["HEAD روی هیچ شاخه‌ای نیست","HEAD is on no branch"],
["با git switch --detach یا رفتن روی یک هش یا تگ، پیامی دربارهٔ detached HEAD دیده‌اید. یعنی HEAD به‌جای یک شاخه مستقیم به یک کامیت اشاره می‌کند. اگر در این حالت کامیت بزنید و بعد شاخه عوض کنید، آن کامیت‌ها هیچ برچسبی ندارند و ممکن است گم شوند.","After switching with --detach or to a hash or tag you saw a message about detached HEAD. HEAD now points straight at a commit instead of a branch. If you commit here and then switch away, those commits have no label and may get lost."],
["اگر فقط نگاه می‌کردید با git switch - به شاخهٔ قبلی برگردید. اگر کامیت زده‌اید و می‌خواهید بمانند، قبل از ترک این حالت یک شاخه بسازید. اگر رفته‌اید، reflog هش را نگه داشته است.","If you were only looking, return with git switch -. If you made commits you want to keep, create a branch before leaving. If you already left, reflog still holds the hash."],
`git switch -|بازگشت به شاخهٔ قبلی|Return to the previous branch
git switch -c rescue|نگه‌داشتن کامیت‌ها در شاخهٔ جدید|Keep the commits on a new branch
git reflog|پیدا کردن هش اگر رفته‌اید|Find the hash if you already left`],
["lostbranch",["شاخه را پاک کردم","Deleted a Branch by Mistake"],["بازیابی با reflog","Recover with reflog"],
["شاخه‌ای را با git branch -D حذف کرده‌اید و بعد یادتان آمده کار نیمه‌تمامی روی آن بود. نگران نباشید؛ حذف شاخه فقط برچسب را برمی‌دارد و کامیت‌ها هنوز در ریپو هستند.","You deleted a branch with git branch -D and then remembered unfinished work on it. Do not panic; deleting a branch only removes the label and the commits are still in the repo."],
["reflog جایی را که HEAD روی آن شاخه بوده ثبت کرده. هش را پیدا کنید و شاخه را دوباره از آن بسازید. معمولاً حدود ۹۰ روز فرصت دارید، بعد از آن garbage collection ممکن است کامیت‌ها را پاک کند.","reflog recorded where HEAD was on that branch. Find the hash and recreate the branch from it. You usually have about 90 days before garbage collection may remove the commits."],
`git reflog|پیدا کردن آخرین هش شاخه|Find the branch's last hash
git branch recovered abc1234|ساخت شاخه از آن هش|Recreate the branch from that hash
git switch recovered|رفتن به شاخهٔ بازیابی‌شده|Switch to the recovered branch`],
["pushedundo",["کامیت push‌شده خراب بود","A Pushed Commit Broke Things"],["لغو امن برای تاریخچهٔ مشترک","Safe undo for shared history"],
["کامیتی که همه دیده‌اند باعث خرابی شده و باید برگردد. reset اینجا درست نیست چون تاریخچه مشترک است و هم‌تیمی‌ها با تاریخچهٔ بازنویسی‌شده دچار مشکل می‌شوند.","A commit everyone has already seen broke something and must go. reset is wrong here because history is shared and teammates would be hurt by rewritten history."],
["از revert استفاده کنید: کامیت جدیدی می‌سازد که اثر کامیت خراب را خنثی می‌کند و تاریخچه دست‌نخورده می‌ماند؛ بعد عادی push کنید. اگر کامیت خراب یک ادغام است باید با -m 1 بگویید کدام والد خط اصلی است.","Use revert: it creates a new commit that cancels the bad one and leaves history intact; then push normally. If the bad commit is a merge, say which parent is the mainline with -m 1."],
`git revert abc1234|خنثی کردن کامیت خراب|Undo the bad commit
git push|ارسال کامیت خنثی‌کننده|Push the undoing commit
git revert -m 1 abc1234|وقتی کامیت خراب یک ادغام است|When the bad commit is a merge`],
["dirtypull",["pull به‌خاطر تغییرات محلی نمی‌شود","Pull Blocked by Local Changes"],["your local changes would be overwritten","your local changes would be overwritten"],
["با pull یا switch خطای your local changes would be overwritten می‌گیرید. گیت می‌ترسد تغییرات کامیت‌نشدهٔ شما روی فایل‌هایی که قرار است عوض شوند بازنویسی شود، پس می‌ایستد.","pull or switch fails with your local changes would be overwritten. Git is afraid your uncommitted edits would be overwritten by files that are about to change, so it stops."],
["تغییرات را موقتاً کنار بگذارید یا کامیت کنید، عملیات را انجام دهید و برگردانید. stash برای کار نیمه‌کاره بهتر است و commit برای کار تمام‌شده. اگر pop تداخل داد مثل تداخل ادغام حلش کنید.","Shelve the changes or commit them, run the operation, then bring them back. stash suits unfinished work and commit suits finished work. If pop conflicts, resolve it like a merge conflict."],
`git stash push -m "wip"|کنار گذاشتن کار نیمه‌کاره|Shelve unfinished work
git pull --rebase|دریافت تغییرات|Pull the changes
git stash pop|برگرداندن کار|Bring your work back`],
["ignorefail",["‎.gitignore کار نمی‌کند","gitignore Not Working"],["فایل هنوز در status است","The file still shows in status"],
["فایل را به .gitignore اضافه کرده‌اید ولی هنوز در status دیده می‌شود. دلیلش این است که قبلاً کامیت شده و tracked است؛ ignore فقط فایل‌های untracked را نادیده می‌گیرد.","You added a file to .gitignore but it still appears in status. It was committed earlier and is tracked; ignore rules only affect untracked files."],
["فایل را از ردیابی گیت خارج کنید بدون اینکه از دیسک پاک شود، سپس کامیت کنید. از این به بعد ignore کار می‌کند ولی نسخه‌های قدیمی در تاریخچه می‌مانند (برای رمزها بخش نشت رمز را ببینید).","Untrack the file without deleting it from disk, then commit. Ignore works from now on, but old copies stay in history (for secrets see the leaked-secret scenario)."],
`git rm --cached .env|untrack یک فایل|Untrack a file
git rm -r --cached .|untrack همه برای اعمال دوبارهٔ ignore|Untrack everything to re-apply ignore rules
git add .|stage دوباره (ignore‌شده‌ها نمی‌آیند)|Stage again (ignored files stay out)
git commit -m "chore: apply gitignore"|ثبت|Record`]];
TOPICS.splice(TOPICS.findIndex(t=>t[1]=="stash")+1,0,...SC.map(s=>[4,s[0],s[1],s[2],s[3],s[5]]));
SC.forEach(s=>EXTRA[s[0]]=[{t:["راه‌حل","Solution"],p:s[4]}]);
// Older scenarios rewritten as story + solution (story replaces the lead; the solution block goes first)
const RW={
wrongbr:[["روی قابلیت جدید کار می‌کردید و چند کامیت زدید، بعد متوجه شدید هنوز روی develop یا main هستید و باید روی شاخهٔ feature می‌بودید. اگر هنوز push نکرده‌اید مشکل بزرگی نیست؛ فقط باید کامیت‌ها را به شاخهٔ درست ببرید و از شاخهٔ اشتباه بردارید.","You were working on a new feature, made a few commits, then noticed you are still on develop or main instead of the feature branch. If you have not pushed yet this is not a big problem; you only need to move the commits to the right branch and remove them from the wrong one."],
["اگر شاخهٔ درست از قبل وجود دارد، با cherry-pick کامیت‌ها را به آن بیاورید و بعد با reset --hard از شاخهٔ اشتباه بردارید؛ هش‌ها را از git log می‌گیرید. اگر شاخهٔ درست هنوز وجود ندارد، سناریوی «کار روی main» ساده‌تر است. اگر کامیت‌ها push شده‌اند، reset نزنید و آن‌ها را با revert خنثی کنید.","If the right branch already exists, bring the commits over with cherry-pick, then remove them from the wrong branch with reset --hard; get the hashes from git log. If the right branch does not exist yet, the Work Landed on main scenario is simpler. If the commits are already pushed, do not reset; cancel them with revert."]],
conflict:[["شما و همکارتان هر دو یک خط از یک فایل را عوض کرده‌اید و او زودتر push کرده است. حالا که merge یا pull می‌کنید گیت می‌نویسد CONFLICT و ادغام نیمه‌کاره می‌ماند، و فایل پر از علامت‌های &lt;&lt;&lt;&lt;&lt;&lt;&lt; شده است. ترسناک به نظر می‌رسد ولی هیچ‌چیز از بین نرفته؛ گیت فقط نمی‌تواند خودش تصمیم بگیرد کدام نسخه درست است.","You and a teammate both changed the same line of a file and they pushed first. Now merge or pull prints CONFLICT, the merge stops halfway, and the file is full of &lt;&lt;&lt;&lt;&lt;&lt;&lt; markers. It looks scary but nothing is lost; Git just cannot decide which version is right."],
["status فایل‌های دارای تداخل را نشان می‌دهد. هر کدام را باز کنید، دو نسخهٔ بین نشانه‌ها را بخوانید و تصمیم بگیرید نسخهٔ نهایی یکی از دو طرف است یا ترکیب هر دو، سپس همهٔ نشانه‌ها را پاک کنید و تست بگیرید. بعد add بزنید (یعنی «حل شد») و commit کنید. اگر وسط کار گیج شدید، merge --abort شما را به قبل از ادغام برمی‌گرداند. ویرایشگرهایی مثل VS Code دکمه‌های Accept Current، Incoming و Both دارند. تمرین کامل در همین صفحه است.","status lists the conflicted files. Open each one, read the two versions between the markers and decide whether the result is one side or a mix of both, then delete all markers and run your tests. Then add (meaning resolved) and commit. If you get lost halfway, merge --abort returns you to before the merge. Editors such as VS Code have Accept Current, Incoming and Both buttons. A full practice run is on this page."]],
secret:[["کلید API یا رمز دیتابیس داخل فایل .env بود و بی‌دقتی کامیت و push شد، شاید حتی روی ریپوی عمومی. حذف فایل در یک کامیت بعدی کافی نیست، چون کامیت قدیمی هنوز در تاریخچه است. هر کسی که کلون کرده و رباتی که گیت‌هاب را اسکن می‌کنند، معمولاً در چند دقیقه آن را دیده‌اند.","An API key or database password sat in a .env file and was committed and pushed by accident, maybe even to a public repo. Deleting the file in a later commit is not enough because the old commit is still in history. Anyone who cloned, and bots that scan GitHub, usually see it within minutes."],
["اولویت اول باطل‌کردن رمز و ساخت رمز جدید در همان سرویس است؛ از لحظهٔ push رمز را لو رفته فرض کنید. دوم فایل را از ردیابی خارج و ignore کنید تا تکرار نشود. سوم، برای تمیز شدن تاریخچه، آن را با git filter-repo از همهٔ کامیت‌ها پاک و push اجباری کنید و به هم‌تیمی‌ها بگویید دوباره کلون کنند. بدون مرحلهٔ اول، دو مرحلهٔ بعد فقط ظاهر کار را درست می‌کنند.","First priority is revoking the secret and issuing a new one at the provider; treat it as leaked from the moment of the push. Second, untrack and ignore the file so it cannot happen again. Third, to clean history, purge it from every commit with git filter-repo and force-push, then tell teammates to clone again. Without step one, the other two only fix appearances."]],
stash:[["وسط کار روی یک قابلیت هستید و فایل‌ها نیمه‌کاره‌اند؛ کامیت‌کردنشان درست نیست. ناگهان باگی فوری گزارش می‌شود و باید همین الان روی شاخهٔ دیگری اصلاحش کنید. گیت با تغییرات کامیت‌نشده اجازهٔ عوض‌کردن شاخه نمی‌دهد یا می‌ترسید کارتان گم شود.","You are halfway through a feature and your files are unfinished; committing them would be wrong. Suddenly an urgent bug is reported and you must fix it on another branch right now. Git will not switch branches with uncommitted changes, or you fear losing your work."],
["stash تغییرات را در یک قفسهٔ موقت می‌گذارد و پوشهٔ کار را تمیز می‌کند. برای اینکه فایل‌های جدید (untracked) هم بروند -u بزنید. بعد به شاخهٔ دیگر بروید، باگ را درست کنید، برگردید و pop بزنید. اگر چند stash دارید به هر کدام پیام بدهید و با list ببینید؛ apply آن را نگه می‌دارد ولی pop حذفش می‌کند. stash جای کامیت نیست؛ مدت طولانی رهایش نکنید.","stash puts your changes on a temporary shelf and cleans the working directory. Add -u so new (untracked) files go too. Then switch to the other branch, fix the bug, come back and pop. If you have several stashes, give each a message and check them with list; apply keeps the stash but pop removes it. stash is not a substitute for commits; do not leave work there for long."]]};
for(const id in RW){TOPICS.find(t=>t[1]==id)[4]=RW[id][0];(EXTRA[id]=EXTRA[id]||[]).unshift({t:["راه‌حل","Solution"],p:RW[id][1]})}

// Extra topics (install, ssh, github, strategies, hooks, extras, internals) and the Reference group (glossary, errors, cheat sheet)
const ins=(after,...t)=>TOPICS.splice(TOPICS.findIndex(x=>x[1]==after)+1,0,...t);
ins("setup",
[0,"install",["نصب گیت","Installing Git"],["ویندوز، مک و لینوکس","Windows, macOS, Linux"],["گیت را از git-scm.com دانلود کنید یا با مدیر بسته نصب کنید. نصب‌کنندهٔ Git for Windows هم گیت و هم ترمینال Git Bash را می‌دهد؛ در مک اولین اجرای git از شما Xcode Command Line Tools می‌خواهد. بعد از نصب ترمینال را ببندید، دوباره باز کنید و نسخه را بررسی کنید.","Download Git from git-scm.com or install it with a package manager. The Git for Windows installer gives you both Git and the Git Bash terminal; on macOS the first run of git asks for the Xcode Command Line Tools. After installing, close and reopen the terminal and check the version."],`winget install Git.Git|ویندوز (winget)|Windows (winget)
brew install git|مک (Homebrew)|macOS (Homebrew)
sudo apt install git|اوبونتو و دبیان|Ubuntu and Debian
sudo dnf install git|فدورا|Fedora
git --version|بررسی نصب|Verify the install`],
[0,"ssh",["اتصال امن: SSH و توکن","Secure Access: SSH and Tokens"],["پایان رمز عبور در push","No more passwords on push"],["گیت‌هاب برای push رمز حساب را قبول نمی‌کند. دو راه دارید: HTTPS با Personal Access Token یا SSH با کلید. SSH یک‌بار تنظیم می‌شود و دیگر چیزی نمی‌پرسد، پس برای استفادهٔ روزانه بهتر است. کلید خصوصی را هرگز به کسی ندهید؛ فقط کلید عمومی (فایل pub) را در گیت‌هاب ثبت کنید.","GitHub does not accept your account password for pushes. You have two options: HTTPS with a Personal Access Token, or SSH with a key. SSH is set up once and never asks again, so it suits daily use. Never share your private key; register only the public key (the pub file) on GitHub."],`ssh-keygen -t ed25519 -C "hamid@mail.com"|ساخت جفت کلید|Create a key pair
cat ~/.ssh/id_ed25519.pub|نمایش کلید عمومی برای چسباندن در Settings و SSH keys|Show the public key to paste in Settings and SSH keys
ssh -T git@github.com|تست اتصال|Test the connection
git remote set-url origin git@github.com:user/repo.git|تبدیل ریموت HTTPS به SSH|Switch a remote from HTTPS to SSH
gh auth login|ورود با GitHub CLI (راه ساده‌تر)|Sign in with GitHub CLI (the easy way)`]);
ins("bn",
[2,"github",["Fork و Pull Request","Fork and Pull Request"],["مشارکت در پروژهٔ دیگران","Contribute to others' projects"],["برای مشارکت در پروژهٔ دیگران ابتدا آن را Fork می‌کنید (کپی در حساب خودتان)، کلون می‌کنید، روی یک شاخه کار می‌کنید، push می‌کنید و از گیت‌هاب Pull Request باز می‌کنید. نگه‌دارندهٔ پروژه تغییرات را بازبینی و ادغام می‌کند. برای همگام ماندن با پروژهٔ اصلی ریموت دومی به نام upstream اضافه کنید.","To contribute to someone else's project you Fork it (a copy in your account), clone it, work on a branch, push, and open a Pull Request on GitHub. The maintainer reviews and merges your changes. To stay in sync with the original project add a second remote called upstream."],`git clone URL|کلون fork خودتان|Clone your fork
git remote add upstream URL|افزودن پروژهٔ اصلی|Add the original project
git fetch upstream|دریافت تغییرات پروژهٔ اصلی|Get the original project's changes
git switch -c fix/typo|شاخهٔ کار|A working branch
git rebase upstream/main|به‌روز کردن شاخه قبل از PR|Update your branch before the PR
git push -u origin fix/typo|ارسال به fork؛ سپس PR باز کنید|Push to your fork, then open the PR`],
[2,"strategies",["استراتژی‌های شاخه‌بندی","Branching Strategies"],["GitHub Flow، Trunk، Git Flow","GitHub Flow, Trunk, Git Flow"],["تیم‌ها معمولاً یکی از سه الگو را انتخاب می‌کنند و انتخاب به اندازهٔ تیم، سرعت انتشار و قدرت CI بستگی دارد. اگر مطمئن نیستید با GitHub Flow شروع کنید.","Teams usually pick one of three patterns, depending on team size, release speed and CI strength. If unsure, start with GitHub Flow."],`git switch -c feature/x|GitHub Flow: شاخهٔ کوتاه از main|GitHub Flow: a short branch off main
git switch -c release/1.4.0|Git Flow: آماده‌سازی انتشار|Git Flow: release preparation
git merge --no-ff feature/x|حفظ تاریخچهٔ قابلیت‌ها|Keep feature history visible`]);
ins("pro",
[5,"hooks",["Hooks: خودکارسازی","Hooks: Automation"],["اسکریپت در لحظه‌های کلیدی","Scripts at key moments"],["hook اسکریپتی است که گیت در لحظه‌های مشخص اجرا می‌کند، مثلاً قبل از commit. با آن می‌توانید کد را قبل از ثبت فرمت و تست کنید یا پیام کامیت را با قالب Conventional Commits بسنجید. فایل‌ها در پوشهٔ hooks داخل .git هستند و کلون نمی‌شوند؛ برای تیم از Husky، pre-commit یا core.hooksPath استفاده کنید.","A hook is a script Git runs at specific moments, for example before a commit. You can format and test code before it is recorded, or check commit messages against Conventional Commits. Hook files live in the hooks folder inside .git and are not cloned; for teams use Husky, pre-commit or core.hooksPath."],`git config core.hooksPath .githooks|hookهای مشترک داخل خود ریپو|Share hooks inside the repo
git commit --no-verify|رد کردن hookها؛ فقط در اضطرار|Skip hooks; emergencies only
git push --no-verify|رد کردن pre-push|Skip pre-push`],
[5,"extras",["LFS، submodule، sparse-checkout","LFS, submodule, sparse-checkout"],["فایل بزرگ، زیرپروژه، ریپوی عظیم","Big files, subprojects, huge repos"],["این ابزارها مسئله‌های خاص را حل می‌کنند: فایل‌های بزرگ، وابستگی به ریپوهای دیگر و ریپوهای عظیم. فایل .gitattributes هم نوع فایل‌ها و پایان خط را تنظیم می‌کند.","These tools solve specific problems: big files, dependencies on other repos, and huge repositories. The .gitattributes file also sets file types and line endings."],`git lfs track "*.psd"|فایل‌های بزرگ را بیرون از تاریخچهٔ اصلی نگه می‌دارد|Keeps big files out of the main history
git submodule add URL libs/x|ریپوی دیگر را داخل پروژه قرار بده|Embed another repo in your project
git submodule update --init --recursive|دریافت زیرپروژه‌ها بعد از کلون|Fetch submodules after cloning
git sparse-checkout set docs|فقط یک پوشه از ریپوی عظیم|Only one folder of a huge repo`],
[5,"internals",["ساختار داخلی گیت","Git Internals"],["blob، tree، commit و هش","blob, tree, commit and hashes"],["گیت در اصل یک پایگاه داده از چهار نوع شیء با نام هش SHA است: blob محتوای یک فایل، tree یک پوشه، commit یک tree به‌همراه والد و پیام، و tag یک نام برای شیء. چون هش از محتوا ساخته می‌شود، تغییر هر چیز در یک کامیت هش آن و همهٔ کامیت‌های بعدی را عوض می‌کند؛ به همین دلیل rebase هش‌ها را تغییر می‌دهد.","Git is essentially a database of four object types named by SHA hashes: a blob is a file's content, a tree is a folder, a commit is a tree plus parents and a message, and a tag is a name for an object. Because a hash is derived from content, changing anything in a commit changes its hash and that of every later commit; that is why rebase changes hashes."],`git cat-file -p HEAD|محتوای کامیت|A commit's content
git cat-file -t HEAD|نوع شیء|Object type
git ls-tree HEAD|فهرست یک tree|List a tree
git rev-parse HEAD|هش کامل HEAD|Full hash of HEAD
git count-objects -vH|حجم ریپو|Repo size
git gc|پاک‌سازی و فشرده‌سازی|Clean up and compress`]);
EXTRA.install=[{t:["رابط‌های گرافیکی","Graphical clients"],r:`GitHub Desktop|ساده‌ترین رابط برای مبتدی‌ها|The simplest UI for beginners
VS Code Source Control|داخل ویرایشگر؛ stage، commit و حل تداخل|Inside the editor; stage, commit and resolve conflicts
Sourcetree / GitKraken|نمایش گرافیکی شاخه‌ها و ادغام‌ها|Graphical view of branches and merges
lazygit|رابط ترمینالی سریع برای حرفه‌ای‌ها|A fast terminal UI for power users`}];
EXTRA.github=[{t:["بازبینی کد: عادت‌های خوب","Code review habits"],r:`Small PR|تغییر کوچک و متمرکز، یک موضوع در هر PR؛ سریع‌تر بازبینی می‌شود|Small, focused change, one topic per PR; reviewed faster
Description|بنویسید چه و چرا؛ ایشو را با Closes #12 وصل کنید|Say what and why; link the issue with Closes #12
CI|قبل از درخواست بازبینی تست‌ها سبز باشند|Make tests green before asking for review
Review|نقد دربارهٔ کد است نه آدم؛ سؤال بپرسید و پیشنهاد بدهید|Critique the code, not the person; ask questions and suggest`}];
EXTRA.strategies=[{t:["مقایسه","Comparison"],r:`GitHub Flow|main همیشه قابل‌انتشار و شاخه‌های کوتاه با PR؛ ساده و مناسب انتشار پیوسته|main stays deployable with short PR branches; simple and fits continuous delivery
Trunk-based|همه روی main یا شاخه‌های کمتر از یک روز، همراه feature flag؛ برای تیم‌های حرفه‌ای با CI قوی|Everyone on main or branches under a day, with feature flags; for mature teams with strong CI
Git Flow|شاخه‌های develop، release و hotfix؛ مناسب نرم‌افزار نسخه‌دار مثل اپ موبایل ولی سنگین‌تر|develop, release and hotfix branches; suits versioned software like mobile apps but is heavier`}];
ins("ignore",
[1,"gitignore",["راهنمای کامل ‎.gitignore","The Complete .gitignore Guide"],["الگوها، سطح‌ها و دام‌ها","Patterns, levels and pitfalls"],["فایل .gitignore به گیت می‌گوید کدام فایل‌ها را نادیده بگیرد: وابستگی‌ها (node_modules)، خروجی ساخت (dist)، فایل‌های موقت و لاگ، تنظیمات شخصی ویرایشگر و مهم‌تر از همه رمزها (.env). هر خط یک الگو است. نکتهٔ مهم: ignore فقط فایل‌های هنوز-ردیابی‌نشده را نادیده می‌گیرد؛ فایلی که قبلاً کامیت شده باید جداگانه با rm --cached از ردیابی خارج شود. خود فایل .gitignore را کامیت کنید تا همهٔ تیم از آن استفاده کند.","The .gitignore file tells Git which files to skip: dependencies (node_modules), build output (dist), temp and log files, personal editor settings and, above all, secrets (.env). Each line is a pattern. Important: ignore only affects files that are not tracked yet; a file that was already committed must be untracked separately with rm --cached. Commit the .gitignore file itself so the whole team uses it."],`touch debug.log|تمرین در کنسول: یک فایل لاگ بساز|Console practice: create a log file
echo "*.log" > .gitignore|الگوی ignore را بنویس|Write the ignore pattern
git status|debug.log دیگر در فهرست نیست|debug.log no longer shows up
git check-ignore -v debug.log|کدام خط .gitignore این فایل را ignore کرده|Which .gitignore line ignores this file
git status --ignored|نمایش فایل‌های ignore‌شده|Show ignored files
git ls-files -ci --exclude-standard|فایل‌های tracked که الان با الگو می‌خوانند و باید untrack شوند|Tracked files that now match a pattern and should be untracked
git rm -r --cached .|untrack همه برای اعمال دوبارهٔ ignore|Untrack everything to re-apply ignore rules
git add -f build/keep.txt|اجبار به افزودن فایل ignore‌شده|Force-add an ignored file
git clean -fdX|حذف فقط فایل‌های ignore‌شده؛ برگشت‌ناپذیر|Delete only ignored files; irreversible
git config --global core.excludesFile ~/.gitignore_global|تعریف ignore سراسری|Define a global ignore file
echo ".DS_Store" >> ~/.gitignore_global|افزودن به ignore سراسری|Add to the global ignore
echo "scratch.txt" >> .git/info/exclude|ignore شخصی بدون کامیت|Personal ignore that is never committed`]);
EXTRA.gitignore=[
{t:["ignore در سه سطح","Three levels of ignore"],r:`.gitignore|در ریشه یا هر پوشه؛ کامیت می‌شود و برای همهٔ تیم است. برای چیزهای مخصوص پروژه|In the root or any folder; committed and shared with the team. For project-specific things
.git/info/exclude|فقط روی دستگاه شما و کامیت نمی‌شود؛ ignore شخصی همین ریپو|Only on your machine and never committed; a personal ignore for this repo
core.excludesFile|فایل سراسری برای همهٔ ریپوهای شما؛ مناسب .DS_Store و فایل‌های ویرایشگر|A global file for all your repos; suits .DS_Store and editor files`},
{t:["الگوها: نحو کامل","Pattern syntax in full"],r:`# comment|خط کامنت؛ خط خالی نادیده گرفته می‌شود|Comment line; blank lines are ignored
*.log|ستاره یعنی هر تعداد حرف به‌جز اسلش؛ هر فایل با پسوند log|A star matches any characters except a slash; any file ending in .log
?|دقیقاً یک حرف: file?.txt|Exactly one character: file?.txt
[abc]|یکی از حروف داخل کروشه: *.[oa]|One of the listed characters: *.[oa]
build/|اسلش آخر یعنی فقط پوشه، با همهٔ محتویاتش|A trailing slash means folders only, with everything inside
/todo.txt|اسلش اول یعنی فقط نسبت به ریشه؛ doc/todo.txt را شامل نمی‌شود|A leading slash anchors to the root; it does not match doc/todo.txt
**/logs|هر پوشهٔ logs در هر عمقی|Any logs folder at any depth
logs/**|همهٔ محتوای پوشهٔ logs|Everything inside the logs folder
a/**/b|a/b و a/x/b و a/x/y/b|a/b, a/x/b and a/x/y/b
!keep.log|علامت ! الگو را برعکس می‌کند؛ استثنا از قاعدهٔ قبلی|A ! negates a pattern; an exception to an earlier rule
\\#file|بک‌اسلش برای نامی که با # یا ! شروع می‌شود|Backslash for a name starting with # or !`},
{t:["قواعد و دام‌ها","Rules and pitfalls"],r:`Last match wins|اگر چند الگو بخورد آخری برنده است، پس استثنا (!) باید بعد از قاعده بیاید|When several patterns match the last one wins, so an exception (!) must come after the rule
Parent folder|اگر پوشهٔ والد ignore شده باشد ! برای فایل داخلش کار نمی‌کند؛ به‌جای build/ بنویسید build/* و بعد !build/keep.txt|If a parent folder is ignored, ! cannot re-include a file inside it; write build/* instead of build/ then !build/keep.txt
Already tracked|ignore روی فایل tracked اثری ندارد؛ git rm --cached لازم است|ignore has no effect on tracked files; git rm --cached is required
Empty folders|گیت پوشهٔ خالی را ردیابی نمی‌کند؛ فایل .gitkeep در آن بگذارید|Git does not track empty folders; put a .gitkeep file in it
Trailing spaces|فاصلهٔ آخر خط نادیده گرفته می‌شود مگر با بک‌اسلش|Trailing spaces are ignored unless escaped with a backslash
Nested files|هر پوشه می‌تواند .gitignore خودش را داشته باشد؛ فقط برای همان پوشه و زیرپوشه‌هاست|Each folder can have its own .gitignore that applies to it and below`},
{t:["نمونه‌های آماده","Ready-made examples"],r:`Node.js|node_modules/ ، dist/ ، .env ، *.log|node_modules/, dist/, .env, *.log
Python|__pycache__/ ، *.pyc ، .venv/ ، .env|__pycache__/, *.pyc, .venv/, .env
Java / Maven|target/ ، *.class ، .idea/|target/, *.class, .idea/
Unity|Library/ ، Temp/ ، Obj/ ، Logs/ ، UserSettings/|Library/, Temp/, Obj/, Logs/, UserSettings/
Editors and OS|.DS_Store ، Thumbs.db ، .vscode/ (بهتر است در ignore سراسری باشند)|.DS_Store, Thumbs.db, .vscode/ (better in the global ignore)
Templates|مخزن github/gitignore برای هر زبان قالب دارد و سایت gitignore.io هم قالب می‌سازد|The github/gitignore repo has a template per language and gitignore.io generates one`}];
GROUPS.push(["مرجع","Reference"]);const RG=GROUPS.length-1;
const CHT=TOPICS.flatMap(t=>t[5].split("\n")).filter((x,i,a)=>x.startsWith("git ")&&a.findIndex(y=>y.split("|")[0]==x.split("|")[0])==i).join("\n");
TOPICS.push(
[RG,"glossary",["واژه‌نامه","Glossary"],["اصطلاحات گیت به زبان ساده","Git terms in plain language"],["اگر با اصطلاحی روبه‌رو شدید که نمی‌شناسید، اینجا را ببینید. برای تعریف‌های پایه (repository، commit، branch) به صفحهٔ مقدمه هم سر بزنید.","If you meet a term you do not know, look here. For the basics (repository, commit, branch) also see the introduction page."],`git help glossary|واژه‌نامهٔ رسمی گیت|Git's official glossary`],
[RG,"errors",["خطاهای رایج","Common Errors"],["معنی پیام‌ها و راه‌حل سریع","What messages mean and quick fixes"],["پیام‌های گیت اول ترسناک‌اند ولی معمولاً دقیقاً می‌گویند مشکل چیست. متن خطا را کامل بخوانید؛ سطر hint اغلب راه‌حل را می‌دهد.","Git messages look scary at first but usually say exactly what is wrong. Read the full text; the hint line often gives the fix."],`git status|اول وضعیت را ببینید|Check the state first
git reflog|اگر چیزی گم شد|If something seems lost`],
[RG,"cheat",["برگهٔ تقلب","Cheat Sheet"],["همهٔ دستورها در یک صفحه","Every command on one page"],["همهٔ دستورهای این سایت یک‌جا. برای چاپ (Ctrl+P) مناسب است و دستورهای خطرناک با علامت ⚠ مشخص شده‌اند.","Every command from this site in one place. Print-friendly (Ctrl+P); dangerous commands are marked with ⚠."],CHT]);
EXTRA.glossary=[{t:["اصطلاحات","Terms"],r:`Staging Area / Index|ناحیهٔ آماده‌سازی کامیت بعدی|The preparation area for the next commit
Upstream|شاخهٔ ریموتی که شاخهٔ محلی با آن همگام می‌شود (origin/main)|The remote branch your local branch syncs with (origin/main)
Fast-forward|ادغامی که فقط اشاره‌گر را جلو می‌برد|A merge that only moves the pointer forward
Detached HEAD|HEAD روی یک کامیت است نه یک شاخه|HEAD sits on a commit instead of a branch
SHA / Hash|شناسهٔ منحصربه‌فرد هر شیء که از محتوایش ساخته می‌شود|The unique ID of each object, derived from its content
Hunk|یک تکه از تغییرات در یک فایل (در add -p)|One chunk of changes in a file (in add -p)
Stash|قفسهٔ موقت برای تغییرات کامیت‌نشده|A temporary shelf for uncommitted changes
Tag|نام ثابت برای یک کامیت، معمولاً یک نسخه|A fixed name for a commit, usually a release
Fork|کپی ریپوی دیگران در حساب خودتان|A copy of someone else's repo in your account
Origin|نام پیش‌فرض ریموتی که از آن کلون کرده‌اید|The default name of the remote you cloned from
Orphan commit|کامیتی که هیچ شاخه یا تگی به آن اشاره نمی‌کند|A commit no branch or tag points to`}];
EXTRA.errors=[{t:["پیام‌ها","Messages"],r:`fatal: not a git repository|داخل پوشهٔ ریپو نیستید؛ به پروژه بروید یا git init بزنید|You are not inside a repo; cd into the project or run git init
rejected non-fast-forward|ریموت جلوتر است؛ pull --rebase و دوباره push|The remote is ahead; pull --rebase then push again
CONFLICT (content)|تداخل ادغام؛ فایل را دستی حل کنید، add و commit بزنید|Merge conflict; resolve the file, then add and commit
detached HEAD|روی کامیت هستید نه شاخه؛ git switch - یا ساخت شاخه|You are on a commit, not a branch; git switch - or create a branch
Permission denied (publickey)|کلید SSH تنظیم نیست؛ صفحهٔ SSH را ببینید|Your SSH key is not set up; see the SSH page
refusing to merge unrelated histories|دو ریپوی بی‌ارتباط؛ در صورت اطمینان --allow-unrelated-histories|Two unrelated repos; use --allow-unrelated-histories if intended
local changes would be overwritten|تغییر کامیت‌نشده دارید؛ stash یا commit|You have uncommitted changes; stash or commit
Please tell me who you are|user.name و user.email را تنظیم کنید|Set user.name and user.email
pathspec did not match|نام فایل یا شاخه اشتباه است|Wrong file or branch name
Repository not found|آدرس اشتباه است یا دسترسی ندارید|Wrong URL or no access
LF will be replaced by CRLF|هشدار پایان خط؛ core.autocrlf را ببینید|Line-ending notice; see core.autocrlf`}];

// Agent-friendly skill: the conventions as a SKILL.md for AI agents
GROUPS.push(["برای ایجنت‌ها","For AI Agents"]);
const SKILL=`---
name: git-conventions
description: Use whenever you create commits, name branches, push, undo changes or resolve merge conflicts in a Git repository. Enforces Conventional Commits, branch naming and safe-undo rules.
---

# Git conventions

## Before you act
1. Run "git status --short" and "git branch --show-current".
2. Never commit directly to main or master; create a branch first.
3. Stage only files related to the task (git add -p or explicit paths). Never run "git add ." blindly.
4. Run "git diff --staged" and read it before committing.

## Commit message
Format: type(scope): summary
- Types: feat, fix, docs, style, refactor, perf, test, build, ci, chore, revert.
- Summary: imperative mood, lowercase, no trailing period, max 72 characters.
- Optional body after a blank line explains WHY (wrap at 72).
- Footer: "Closes #123". Breaking change: "!" after the type or a "BREAKING CHANGE:" footer.
- One logical change per commit. Never use messages like "fix", "update" or "wip".

## Branch names
type/short-description, lowercase with hyphens. Prefixes: feature/, bugfix/, hotfix/, release/, docs/, refactor/, chore/. Include the ticket id when one exists (feature/PROJ-123-login).

## Undo: pick the safest tool
- Discard an unstaged edit: git restore FILE (irreversible, confirm first)
- Unstage: git restore --staged FILE
- Fix the last commit, not pushed: git commit --amend
- Remove unpushed commits, keep changes: git reset --soft HEAD~N
- Undo a pushed commit: git revert HASH (for a merge commit add -m 1)
- Lost commits: git reflog, then git reset --hard HASH

## Safety rules
- Never force-push shared branches. If unavoidable use --force-with-lease and tell the user.
- Never run git reset --hard, git clean -fd or git branch -D without explicit user approval.
- Never rewrite (rebase, amend, reset) commits that are already pushed.
- Never commit secrets (.env, keys). If one leaks: rotate it first, then purge history.
- Merge conflicts: read both sides, preserve the intent of both, remove ALL markers, run tests, then commit. Never resolve by blindly taking one side.
- Sync with git pull --rebase or --ff-only to avoid accidental merge commits.

## Pull request checklist
Tests pass, commits follow the convention, branch is up to date with main, description explains what and why.
`;
TOPICS.push([GROUPS.length-1,"agent",["اسکیل SKILL.md برای ایجنت‌ها","SKILL.md for AI Agents"],["کانونشن‌ها برای هوش مصنوعی","Conventions for AI agents"],["ایجنت‌های هوش مصنوعی (مثل Claude Code) برای رعایت کانونشن‌های تیم به یک فایل دستورالعمل ساختاریافته نیاز دارند. این صفحه همهٔ قواعد کانونشن، نام‌گذاری شاخه و برگشت امن را در قالب یک اسکیل آمادهٔ استفاده می‌دهد. متن اسکیل انگلیسی است چون ایجنت‌ها با آن بهتر کار می‌کنند.","AI agents such as Claude Code need a structured instruction file to follow your team's conventions. This page packages the commit convention, branch naming and safe-undo rules as a ready-to-use skill. The skill text is in English because agents follow it most reliably that way."],`git status --short|ایجنت پیش از هر کار این را اجرا کند|The agent runs this before any work
git diff --staged|پیش از commit باید خوانده شود|Must be read before committing
git branch --show-current|اطمینان از نبودن روی main|Make sure it is not on main`]);
EXTRA.agent=[{t:["فایل SKILL.md","The SKILL.md file"],p:["فایل را کپی یا دانلود کنید و در پوشهٔ skills ایجنت بگذارید (مثلاً .claude/skills/git-conventions/SKILL.md) یا محتوایش را در AGENTS.md یا CLAUDE.md پروژه قرار دهید.","Copy or download the file and place it in your agent's skills folder (e.g. .claude/skills/git-conventions/SKILL.md), or paste its content into your project's AGENTS.md or CLAUDE.md."],k:SKILL}];

// Shared UI components, used by build.js (static pages) and by the browser
let ROOT="./",LG=0;
const setCtx=(r,g)=>{ROOT=r;LG=g};
const lk=(id,l)=>ROOT+["fa","en"][l]+"/"+(id?id+"/":"");
const esc=s=>s.replace(/&/g,"&amp;").replace(/</g,"&lt;");
const DG=/--hard|clean -\w*f|--force(?!-)|branch -D|filter-repo/;
const Code=c=>`<code${DG.test(c)?' class="dg"':""}>${esc(c)}</code>`;
const LVB=new Set("intro setup install ssh basics branch remote ignore gitignore cc bn glossary errors cheat rescue".split(" ")),LVP=new Set("pro secret internals hooks extras".split(" "));
const lv=id=>LVB.has(id)?0:LVP.has(id)?2:1;
const Lv=(id,l)=>`<i class="lv l${lv(id)}">${U.lv[lv(id)][l]}</i>`;
const Card=(t,l)=>`<a class="card" href="${lk(t[1],l)}">${Lv(t[1],l)}<h3>${t[2][l]}</h3><p>${t[3][l]}</p></a>`;
const Row=(r,l)=>`<div class="row">${Code(r[0])}<button class="cp" data-cp aria-label="copy">⧉</button><span>${r[l+1]}</span></div>`;
const Term=(r,l)=>`<div class="row"><b class="tm">${esc(r[0])}</b><span>${r[l+1]}</span></div>`;
const List=(s,f,l)=>`<div class="cmds">${s.split("\n").map(x=>f(x.split("|"),l)).join("")}</div>`;
const Block=(b,l,i)=>`<h2 id="s${i}">${b.t[l]}</h2>`+(b.p?`<p class="pt">${b.p[l]}</p>`:"")+(b.w?Flow(l):"")+(b.f?b.f.map(f=>Pair(f,l)).join(""):"")+(b.r?List(b.r,Term,l):"")+(b.c?List(b.c,Row,l):"")+(b.k?Skill(b.k):"");
const Tree=(l,id)=>GROUPS.map((g,i)=>`<details open><summary>${g[l]}</summary>${TOPICS.filter(t=>t[0]==i).map(t=>`<a href="${lk(t[1],l)}"${t[1]==id?' class="on"':""}>${t[2][l]}</a>`).join("")}</details>`).join("");
const Path=l=>`<h2>${U.path[l]}</h2><div class="cmds">${[0,1,2].map(n=>`<div class="row"><i class="lv l${n}">${U.lv[n][l]}</i><span>${TOPICS.filter(t=>lv(t[1])==n).map(t=>`<a href="${lk(t[1],l)}">${t[2][l]}</a>`).join(" · ")}</span></div>`).join("")}</div>`;
const Home=l=>`<h1>${U.title[l]}</h1><p class="sub">${U.sub[l]}</p>`+Path(l)+GROUPS.map((g,i)=>`<h2>${g[l]}</h2><div class="grid">${TOPICS.filter(t=>t[0]==i).map(t=>Card(t,l)).join("")}</div>`).join("");
const Topic=(t,l)=>{const i=TOPICS.indexOf(t),p=TOPICS[i-1],n=TOPICS[i+1],B=EXTRA[t[1]]||[];
 return `<nav class="bc"><a href="${lk("",l)}">${U.home[l]}</a> / ${GROUPS[t[0]][l]} ${Lv(t[1],l)}</nav><h1>${t[2][l]}</h1><p class="lead">${t[4][l]}</p><nav class="toc" aria-label="${U.toc[l]}">${B.map((b,k)=>`<a href="#s${k}">${b.t[l]}</a>`).join("")}<a href="#cmds">${U.cmds[l]}</a></nav>${B.map((b,k)=>Block(b,l,k)).join("")}<h2 id="cmds">${U.cmds[l]}</h2>${List(t[5],Row,l)}<div class="pn">${p?`<a href="${lk(p[1],l)}">${U.prev[l]}: ${p[2][l]}</a>`:"<i></i>"}${n?`<a href="${lk(n[1],l)}">${U.next[l]}: ${n[2][l]}</a>`:""}</div>`};
// Figures: tiny commit-graph SVGs (spec: "id:x:y[:cls] ...|a-b ...|label>node ...")
const Fig=s=>{const[nd,ed,lb]=s.split("|"),P={};let mx=0,my=0,o="";
 nd.split(" ").forEach(t=>{const[i,x,y,c]=t.split(":");P[i]=[36+x*50,46+y*44,c||""];mx=Math.max(mx,+x);my=Math.max(my,+y)});
 ed.split(" ").forEach(e=>{const[a,b]=e.split("-");o+=`<line x1="${P[a][0]}" y1="${P[a][1]}" x2="${P[b][0]}" y2="${P[b][1]}"${P[a][2]=="g"||P[b][2]=="g"?' class="gd"':""}/>`});
 let W=mx*50+72;
 for(const i in P){const[x,y,c]=P[i];o+=`<g class="nd ${c}"><circle cx="${x}" cy="${y}" r="11"/><text x="${x}" y="${y+3}">${i}</text></g>`}
 lb.split(" ").forEach((e,k)=>{const[t,i]=e.split(">"),[x,y]=P[i],w=t.length*7+12,ly=y>46||k%2?y+30:y-34;W=Math.max(W,x+w/2+6);o+=`<g class="lb"><rect x="${x-w/2}" y="${ly-12}" width="${w}" height="18" rx="9"/><text x="${x}" y="${ly+1}">${t}</text></g>`});
 return`<svg viewBox="0 0 ${W} ${my*44+86}" width="${W}">${o}</svg>`};
const Pair=(f,l)=>`<div class="fig">${Fig(f[2])}${f[3]?`<span class="ar">→</span>${Fig(f[3])}`:""}</div><p class="cap">${f[l]}</p>`;
const Flow=l=>`<div class="flow"><b>${["پوشهٔ کار","Working Directory"][l]}</b><i>git add →<br>← git restore</i><b>${["Staging","Staging Area"][l]}</b><i>git commit →<br>← git restore --staged</i><b>${["مخزن (.git)","Repository (.git)"][l]}</b></div>`;
const Skill=k=>`<div class="skb"><button data-act="cp">Copy</button><button data-act="dl">Download SKILL.md</button></div><pre class="sk" id="sk">${esc(k)}</pre>`;
// Search over topics, block titles and every command/option row
let IX;
const BuildIx=()=>{const r=[];TOPICS.forEach(t=>{const id=t[1],ad=(k,s)=>r.push({id,k,s:s.toLowerCase()}),row=ln=>{const c=ln.split("|")[0];ad([c,c],ln)};
 ad(t[2],t[2].concat(t[3],t[4]).join(" "));
 (EXTRA[id]||[]).forEach(b=>{ad(b.t,b.t.concat(b.p||[]).join(" "));[b.r,b.c].forEach(x=>x&&x.split("\n").forEach(row))});
 t[5].split("\n").forEach(row)});return r};
const Hits=(q,l)=>{IX=IX||BuildIx();const w=q.split(/\s+/),r=IX.filter(e=>w.every(x=>e.s.includes(x))).slice(0,40);
 return r.length?r.map(e=>`<a class="hit" href="${lk(e.id,l)}"><b>${esc(e.k[l])}</b><small>${TOPICS.find(t=>t[1]==e.id)[2][l]}</small></a>`).join(""):`<p class="pt">${U.none[l]}</p>`};

// Practice console: a mini Git simulator. The repo lives in localStorage (cookies as fallback). Height is resizable and remembered.
ROOT=document.body.dataset.root;LG=+document.body.dataset.l;
const out=document.getElementById("out"),inp=document.getElementById("inp"),rz=document.getElementById("rz"),ps=document.querySelector(".in span");
const CK="gs",CAP=2800,hist=[],HELP='Shell: touch f | echo text > f | echo text >> f | cat f | ls | rm f | clear | reset-sandbox | task | check | teammate\nGit: init status add commit(-m -a --amend) log(--oneline) diff(--staged) branch switch(-c) merge(--abort)\n     reset(--soft|--mixed|--hard) restore(--staged) revert show stash(push|list|pop|apply|drop|show) tag(-d) reflog\n     remote clone push(--force-with-lease) fetch pull(--rebase) cherry-pick rebase merge(--no-ff) check-ignore(-v)';
let hi=0,S;
const fresh=()=>({i:0,wd:{},ix:{},br:{},cur:"main",c:{},sh:[],tg:{},rl:[],mg:null,rem:{},ob:{},tr:{},ch:0,ev:{}});
const killCk=()=>{for(let i=0;i<3;i++)document.cookie=CK+i+"=;path=/;max-age=0"};
function load(){
 let s="";
 try{s=localStorage.getItem(CK)||""}catch(e){}
 if(!s){let i=0,m;while((m=document.cookie.match(new RegExp("(?:^|; )"+CK+i+"=([^;]*)")))){s+=m[1];i++}}
 try{return s?JSON.parse(decodeURIComponent(s)):fresh()}catch(e){return fresh()}}
function save(){const s=encodeURIComponent(JSON.stringify(S));
 try{localStorage.setItem(CK,s);killCk();return}catch(e){}
 killCk();
 if(s.length<=CAP*2)for(let i=0;i*CAP<s.length;i++)document.cookie=CK+i+"="+s.slice(i*CAP,(i+1)*CAP)+";path=/;max-age=31536000;SameSite=Lax";}
S=load();["rem","ob","tr","ev"].forEach(k=>S[k]??={});S.ch??=0;
const rid=()=>Math.random().toString(16).slice(2,9),head=()=>S.br[S.cur]||null,tree=id=>id?S.c[id].t:{};
const ut=()=>Object.fromEntries(Object.entries(S.wd).filter(([f])=>!(f in S.ix)));
const anc=id=>{const r=[],q=[id];while(q.length){const k=q.pop();if(k&&!r.includes(k)){r.push(k);q.push(...S.c[k].p)}}return r};
function res(x){const m=x.match(/^(.+?)~(\d+)$/);let n=0;if(m){x=m[1];n=+m[2]}
 let id=x=="HEAD"?head():S.br[x]||S.tg[x]||(x.startsWith("origin/")&&S.tr[x.slice(7)])||Object.keys(S.c).find(k=>k.startsWith(x));while(n--&&id)id=S.c[id].p[0];return id}
const ig=f=>{let r=null;(S.wd[".gitignore"]||"").split("\n").forEach((l,n)=>{const p=l.trim();if(!p||p[0]=="#")return;const ng=p[0]=="!",q=ng?p.slice(1):p,b=q.replace(/^\/|\/$/g,""),re=new RegExp("^"+(q[0]=="/"||b.includes("/")?"":"(.*/)?")+b.replace(/[.+^${}()|[\]\\]/g,"\\$&").replace(/\*\*/g,"\0").replace(/\*/g,"[^/]*").replace(/\0/g,".*").replace(/\?/g,"[^/]")+(q.endsWith("/")?"/.*":"(/.*)?")+"$");if(re.test(f))r=ng?null:{p,n:n+1}});return r};
function st(){const T=tree(head()),s=[],u=[],n=[];
 for(const f in S.ix)if(!(f in T))s.push("new file:   "+f);else if(S.ix[f]!=T[f])s.push("modified:   "+f);
 for(const f in T)if(!(f in S.ix))s.push("deleted:    "+f);
 for(const f in S.ix)if(!(f in S.wd))u.push("deleted:    "+f);else if(S.wd[f]!=S.ix[f])u.push("modified:   "+f);
 for(const f in S.wd)if(!(f in S.ix)&&!ig(f))n.push(f);return[s,u,n]}
function mk(m,p){const id=rid();S.c[id]={m,p,t:{...S.ix}};S.br[S.cur]=id;S.rl.unshift(id+" commit: "+m);return id}
function pk(id,onto){const c=S.c[id],B=tree(c.p[0]),T={...tree(onto)};for(const f of new Set([...Object.keys(c.t),...Object.keys(B)]))if(c.t[f]!==B[f])c.t[f]===undefined?delete T[f]:T[f]=c.t[f];const n=rid();S.c[n]={m:c.m,p:[onto],t:T};S.rl.unshift(n+" pick: "+c.m);return n}
const CHL=[
[["۱) بعد از git init یک فایل بساز، add کن و با پیامی که با feat: شروع می‌شود commit بزن.","1) After git init create a file, add it and commit with a message starting with feat:."],()=>Object.values(S.c).some(c=>/^feat/.test(c.m))],
[["۲) شاخهٔ feature/login را بساز و یک کامیت روی آن بزن.","2) Create branch feature/login and make a commit on it."],()=>S.br["feature/login"]&&S.br["feature/login"]!=S.br.main],
[["۳) به main برگرد و feature/login را با merge --no-ff ادغام کن.","3) Go back to main and merge feature/login with --no-ff."],()=>S.cur=="main"&&S.c[S.br.main].p.length==2],
[["۴) آخرین کامیت را با git revert HEAD خنثی کن.","4) Undo the last commit with git revert HEAD."],()=>/^Revert/.test(S.c[head()].m)],
[["۵) origin اضافه کن و push کن؛ teammate بزن؛ بدون pull یک کامیت بزن؛ push رد می‌شود؛ با pull --rebase حل کن و push کن.","5) Add origin and push; run teammate; commit without pulling; the push is rejected; fix it with pull --rebase and push."],()=>S.ob.main==head()&&anc(head()).some(x=>S.c[x].m=="teammate: update")],
[["۶) فایل debug.log بساز و با یک .gitignore حاوی *.log طوری کن که در status دیده نشود؛ .gitignore را کامیت کن.","6) Create debug.log and ignore it with a .gitignore containing *.log so it is not in status; commit the .gitignore."],()=>tree(head())[".gitignore"]!==undefined&&S.wd["debug.log"]!==undefined&&!("debug.log" in S.ix)&&!!ig("debug.log")],
[["۷) روی آخرین کامیت تگ v1.0 بزن و با git tag ببینش.","7) Tag the latest commit as v1.0 and list it with git tag."],()=>!!S.tg["v1.0"]&&S.tg["v1.0"]===head()],
[["۸) یک فایل ردیابی‌شده را تغییر بده، با git stash کنارش بگذار و با git stash pop برگردانش.","8) Modify a tracked file, park it with git stash, then bring it back with git stash pop."],()=>!!S.ev.pop&&S.sh.length===0],
[["۹) شاخهٔ feature/tag را بساز، رویش کامیت بزن، به main برگرد و بدون --no-ff ادغام کن تا fast-forward شود.","9) Create feature/tag, commit on it, go back to main and merge without --no-ff so it fast-forwards."],()=>S.cur=="main"&&!!S.br["feature/tag"]&&S.br.main===S.br["feature/tag"]&&S.c[S.br.main].p.length===1]];
function put(id){const x=ut();S.ix={...tree(id)};S.wd={...S.ix,...x}}
function sim(c){
 const a=(c.match(/"[^"]*"|'[^']*'|\S+/g)||[]).map(x=>x.replace(/^(["'])(.*)\1$/,"$2")),o=a[0],k=a[1],W=S.wd;
 if(!o)return"";
 if(o=="clear"){out.textContent="";return""}
 if(o=="help")return HELP;
 if(o=="reset-sandbox"){S=fresh();return"Sandbox reset."}
 if(o=="touch"){a.slice(1).forEach(f=>W[f]??="");return""}
 if(o=="ls")return Object.keys(W).join("  ");
 if(o=="cat")return a.slice(1).map(f=>f in W?W[f]:"cat: "+f+": No such file").join("\n");
 if(o=="rm"){a.slice(1).forEach(f=>delete W[f]);return""}
 if(o=="echo"){const r=a.findIndex(x=>x==">"||x==">>"),t=(r<0?a.slice(1):a.slice(1,r)).join(" ");if(r<0)return t;const f=a[r+1];W[f]=a[r]==">>"&&W[f]?W[f]+"\n"+t:t;return""}
const LL=()=>document.documentElement.lang=="fa"?0:1;
 if(o=="task")return S.ch<CHL.length?CHL[S.ch][0][LL()]:"All tasks done!";
 if(o=="check"){if(S.ch>=CHL.length)return"All tasks done!";let ok=false;try{ok=CHL[S.ch][1]()}catch(e){}if(!ok)return"Not yet. Re-read the task and try again.";S.ch++;return"Passed!"+(S.ch<CHL.length?"\nNext: "+CHL[S.ch][0][LL()]:" All tasks done!")}
 if(o=="teammate"){const b=S.ob[S.cur]?S.cur:"main",ob=S.ob[b];if(!ob)return"No remote yet: use git clone URL, or git remote add origin URL and git push.";const n=rid();S.c[n]={m:"teammate: update",p:[ob],t:{...tree(ob),["team-"+n.slice(0,3)+".txt"]:"hello"}};S.ob[b]=n;return"A teammate pushed to origin/"+b+" ("+n+"). Run git fetch or git pull.";}
 if(o!="git")return"command not found: "+o+" (type help)";
 if(k=="config")return"";
 if(k=="init"){if(S.i)return"Reinitialized existing Git repository";S.i=1;return"Initialized empty Git repository in .git/"}
 if(!S.i)return"fatal: not a git repository (run: git init)";
 const h=head();
 if(k=="check-ignore"){const v=a.includes("-v");return a.slice(2).filter(x=>x[0]!="-").map(f=>{const m=ig(f);return m?(v?".gitignore:"+m.n+":"+m.p+"\t":"")+f:null}).filter(Boolean).join("\n")}
 if(k=="status"){const[s,u,n]=st(),L=["On branch "+S.cur];
  if(S.mg)L.push("\nYou have unmerged paths (fix conflicts, git add, then git commit):\n"+S.mg.f.map(f=>"\tboth modified: "+f).join("\n"));
  if(s.length)L.push("\nChanges to be committed:\n"+s.map(x=>"\t"+x).join("\n"));
  if(u.length)L.push("\nChanges not staged for commit:\n"+u.map(x=>"\t"+x).join("\n"));
  if(n.length)L.push("\nUntracked files:\n"+n.map(x=>"\t"+x).join("\n"));
  if(!s.length&&!u.length&&!n.length)L.push("nothing to commit, working tree clean");return L.join("\n")}
 if(k=="add"){const fs=a[2]=="."?Object.keys({...W,...S.ix}).filter(f=>f in S.ix||!ig(f)):a.slice(2).filter(x=>x[0]!="-");for(const f of fs){if(!(f in S.ix)&&ig(f)&&!a.includes("-f"))return"The following paths are ignored by one of your .gitignore files:\n"+f+"\nhint: Use -f if you really want to add it.";if(f in W)S.ix[f]=W[f];else if(f in S.ix)delete S.ix[f];else return"fatal: pathspec '"+f+"' did not match any files";if(S.mg)S.mg.f=S.mg.f.filter(x=>x!=f)}return""}
 if(k=="commit"){const am=a.includes("--amend"),i=a.findIndex(x=>/^-\w*m$/.test(x)),m=i>0?a[i+1]:null;
  if(a.some(x=>/^-\w*a\w*$/.test(x)))for(const f in S.ix)f in W?S.ix[f]=W[f]:delete S.ix[f];
  if(S.mg&&S.mg.f.length)return"error: Committing is not possible because you have unmerged files.";
  if(!am&&!S.mg&&!st()[0].length)return"nothing to commit (use git add)";
  if(!m&&!am&&!S.mg)return'error: use git commit -m "message"';
  let id;if(S.mg){id=mk(m||"Merge branch '"+S.mg.o+"'",[h,S.mg.b]);S.mg=null}
  else if(am){if(!h)return"nothing to amend";id=mk(m||S.c[h].m,S.c[h].p)}else id=mk(m,h?[h]:[]);
  return`[${S.cur} ${id}] ${S.c[id].m}`}
 if(k=="show"){const id=res(a[2]||"HEAD");if(!id)return"fatal: bad revision";const c=S.c[id],B=tree(c.p[0]),L=["commit "+id,"","    "+c.m,""];
  for(const f of new Set([...Object.keys(c.t),...Object.keys(B)]))if(c.t[f]!==B[f]){L.push("diff --git a/"+f+" b/"+f);if(B[f]!==undefined)L.push(...B[f].split("\n").map(x=>"-"+x));if(c.t[f]!==undefined)L.push(...c.t[f].split("\n").map(x=>"+"+x))}
  return L.join("\n")}
 if(k=="log"){if(!h)return"fatal: no commits yet";const one=a.includes("--oneline"),dec=id=>{const n=Object.keys(S.br).filter(b=>S.br[b]==id).map(b=>(id==h&&b==S.cur?"HEAD -> ":"")+b).concat(Object.keys(S.tg).filter(t=>S.tg[t]==id).map(t=>"tag: "+t));n.sort((x,y)=>y.startsWith("HEAD")-x.startsWith("HEAD"));return n.length?" ("+n.join(", ")+")":""};
  return anc(h).map(id=>one?id+dec(id)+" "+S.c[id].m:"commit "+id+dec(id)+"\n\n    "+S.c[id].m+"\n").join("\n")}
 if(k=="diff"){const sg=a.includes("--staged"),P=sg?tree(h):S.ix,Q=sg?S.ix:W,ks=sg?new Set([...Object.keys(P),...Object.keys(Q)]):Object.keys(S.ix),L=[];
  for(const f of ks)if(P[f]!=Q[f]){L.push("diff --git a/"+f+" b/"+f);if(P[f]!==undefined)L.push(...P[f].split("\n").map(x=>"-"+x));if(Q[f]!==undefined)L.push(...Q[f].split("\n").map(x=>"+"+x))}return L.join("\n")}
 if(k=="branch"){const n=a.slice(2).find(x=>x[0]!="-");
  if(!n)return Object.keys(S.br).map(b=>(b==S.cur?"* ":"  ")+b).join("\n")||"* "+S.cur;
  if(a.includes("-d")||a.includes("-D")){if(n==S.cur)return"error: cannot delete the branch you are on";delete S.br[n];return"Deleted branch "+n}
  if(!h)return"fatal: make a commit first";S.br[n]=h;return""}
 if(k=="switch"||k=="checkout"){const nw=/^-[cb]$/.test(a[2]),n=a[nw?3:2];if(!n)return"usage: git switch <branch>";
  if(nw){if(S.br[n])return"fatal: a branch named '"+n+"' already exists";if(h)S.br[n]=h;S.cur=n;return"Switched to a new branch '"+n+"'"}
  if(!(n in S.br))return"error: pathspec '"+n+"' did not match any branch";
  const[s,u]=st();if(s.length||u.length)return"error: your local changes would be overwritten; commit or stash them first";
  S.cur=n;put(head());return"Switched to branch '"+n+"'"}
 if(k=="merge"){if(a[2]=="--abort"){if(!S.mg)return"fatal: no merge to abort";S.mg=null;put(h);return"Merge aborted."}
  const n=a.slice(2).find(x=>x[0]!="-"),b=S.br[n];if(!b)return"merge: "+n+" - not something we can merge";if(anc(h).includes(b))return"Already up to date.";
  const[s,u]=st();if(s.length||u.length)return"error: commit or stash your changes before merging";
  const A=anc(h),base=anc(b).find(x=>A.includes(x)),x0=ut();
  if(base==h&&!a.includes("--no-ff")){S.br[S.cur]=b;put(b);return"Fast-forward"}
  const B=tree(base),X=tree(h),Y=tree(b),r={},cf=[];
  for(const f of new Set([...Object.keys(X),...Object.keys(Y)])){const x=X[f],y=Y[f],z=B[f];let v;if(x==y)v=x;else if(x==z)v=y;else if(y==z)v=x;else{cf.push(f);v="<<<<<<< HEAD\n"+x+"\n=======\n"+y+"\n>>>>>>> "+n}if(v!==undefined)r[f]=v}
  S.ix={...r};S.wd={...r,...x0};
  if(!cf.length){const id=mk("Merge branch '"+n+"'",[h,b]);return"Merge made by the 'ort' strategy. ["+id+"]"}
  cf.forEach(f=>S.ix[f]=X[f]);S.mg={o:n,b,f:cf};
  return cf.map(f=>"CONFLICT (content): Merge conflict in "+f).join("\n")+"\nAutomatic merge failed; fix conflicts and then commit the result."}
 if(k=="reset"){const md=a.includes("--hard")?3:a.includes("--soft")?1:2,r=a.slice(2).find(x=>x[0]!="-")||"HEAD",id=res(r);
  if(!id)return h?"fatal: ambiguous argument '"+r+"'":"fatal: no commits yet";
  const x=ut();S.br[S.cur]=id;if(md>1)S.ix={...tree(id)};if(md==3)S.wd={...S.ix,...x};S.mg=null;S.rl.unshift(id+" reset: moving to "+r);
  return md==3?"HEAD is now at "+id+" "+S.c[id].m:""}
 if(k=="restore"){const sg=a.includes("--staged"),T=tree(h),fs=a.slice(2).filter(x=>x[0]!="-"),all=fs[0]=="."?Object.keys(sg?{...S.ix,...T}:S.ix):fs;
  for(const f of all){if(sg){f in T?S.ix[f]=T[f]:delete S.ix[f]}else if(f in S.ix)W[f]=S.ix[f];else return"error: pathspec '"+f+"' did not match any file(s) known to git"}return""}
 if(k=="revert"){const id=res(a[2]||"HEAD");if(!id)return"fatal: bad revision";const[s,u]=st();if(s.length||u.length)return"error: your local changes would be overwritten by revert";
  const c=S.c[id],B=tree(c.p[0]),x=ut();
  for(const f of new Set([...Object.keys(c.t),...Object.keys(B)]))if(c.t[f]!=B[f]){if(S.ix[f]!=c.t[f])return"error: could not revert "+id+" (conflict in "+f+")";B[f]===undefined?delete S.ix[f]:S.ix[f]=B[f]}
  S.wd={...S.ix,...x};const n=mk('Revert "'+c.m+'"',[h]);return`[${S.cur} ${n}] Revert "${c.m}"`}
 if(k=="stash"){const sub=a[2]||"push";
  if(sub=="list")return S.sh.map((s,i)=>"stash@{"+i+"}: "+s.m).join("\n");
  if(sub=="apply"||sub=="pop"||sub=="drop"||sub=="show"){
   const ix=(a.slice(2).join(" ").match(/stash@\{(\d+)\}/)||[])[1],n=ix?+ix:0,t=S.sh[n];
   if(!t)return"No stash entries found.";
   if(sub=="show"){const T=tree(head()),L=[];
    for(const f of new Set([...Object.keys(t.wd),...Object.keys(T)]))if(t.wd[f]!==T[f])L.push(" "+f+" | "+(t.wd[f]===undefined?"deleted":T[f]===undefined?"new file":"modified"));
    return L.join("\n")||" (no changes)"}
   if(sub=="drop"){S.sh.splice(n,1);return"Dropped stash@{"+n+"}"}
   const x=ut();S.ix={...t.ix};S.wd={...t.wd,...x};if(sub=="pop")S.sh.splice(n,1);S.ev.pop=1;
   return sub=="pop"?"Restored changes and dropped stash@{"+n+"}":"Applied stash@{"+n+"} (not dropped)"}
  const[s,u]=st();if(!s.length&&!u.length)return"No local changes to save";const i=a.indexOf("-m"),tw={};for(const f in S.ix)if(f in W)tw[f]=W[f];
  S.sh.unshift({m:i>0?a[i+1]:"WIP on "+S.cur,ix:{...S.ix},wd:tw});put(h);return"Saved working directory and index state: "+S.sh[0].m}
 if(k=="tag"){const n=a.slice(2).find(x=>x[0]!="-"&&x!=a[a.indexOf("-m")+1]);if(!n)return Object.keys(S.tg).join("\n")||"(no tags)";
  if(a.includes("-d")){if(!(n in S.tg))return"error: tag '"+n+"' not found.";const id=S.tg[n];delete S.tg[n];return"Deleted tag '"+n+"' (was "+id+")"}
  if(!h)return"fatal: no commits yet";S.tg[n]=h;return""}
 if(k=="reflog")return S.rl.map((x,i)=>x.replace(/^(\w+) /,"$1 HEAD@{"+i+"}: ")).join("\n")||"(empty)";
if(k=="remote"){if(a[2]=="add"){S.rem[a[3]]=a[4];return""}return Object.entries(S.rem).map(([n,u])=>a[2]=="-v"?n+"\t"+u+" (fetch)\n"+n+"\t"+u+" (push)":n).join("\n")}
 if(k=="fetch"){const c=JSON.stringify(S.ob)!=JSON.stringify(S.tr);S.tr={...S.ob};return c?"From "+S.rem.origin+"\n   origin updated":""}
 if(k=="push"){if(!S.rem.origin)return"fatal: No configured push destination. Use git remote add origin URL";const o=S.ob[S.cur],f=a.includes("--force"),fl=a.includes("--force-with-lease");
  if(!h)return"error: nothing to push";
  if(o&&!anc(h).includes(o)&&!f&&!(fl&&S.tr[S.cur]==o))return"! [rejected] "+S.cur+" -> "+S.cur+" (non-fast-forward)\nerror: failed to push some refs\nhint: Updates were rejected. Try git pull --rebase first.";
  S.ob[S.cur]=h;S.tr[S.cur]=h;return"To "+S.rem.origin+"\n   "+(o||"new")+".."+h+"  "+S.cur+" -> "+S.cur}
 if(k=="clone"){if(S.i)return"fatal: destination path is not empty";S.i=1;S.rem.origin=a[2]||"URL";S.ix={"README.md":"# project"};S.cur="main";const id=mk("init",[]);S.ob.main=id;S.tr.main=id;S.wd={...S.ix};return"Cloning into repo... done."}
 if(k=="pull"){const t=S.tr[S.cur]=S.ob[S.cur];if(!t)return"There is no tracking information for the current branch.";if(anc(h).includes(t))return"Already up to date.";
  S.br.__o=t;const r=sim("git "+(a.includes("--rebase")?"rebase":"merge")+" __o");delete S.br.__o;const x=S.c[head()];if(x)x.m=x.m.replace("__o","origin/"+S.cur);return r}
 if(k=="cherry-pick"){const id=res(a[2]||"");if(!id)return"fatal: bad revision";const[s,u]=st();if(s.length||u.length)return"error: commit or stash your changes first";const n=pk(id,h);S.br[S.cur]=n;put(n);return`[${S.cur} ${n}] ${S.c[n].m}`}
 if(k=="rebase"){const t=res(a[2]||"");if(!t)return"fatal: invalid upstream";const[s,u]=st();if(s.length||u.length)return"error: commit or stash your changes first";
  if(anc(h).includes(t))return"Current branch is up to date.";const A=anc(h),base=anc(t).find(x=>A.includes(x));
  if(base==h){S.br[S.cur]=t;put(t);return"Fast-forwarded "+S.cur;}
  const ch=[];for(let x=h;x&&x!=base;x=S.c[x].p[0])ch.unshift(x);let tip=t;for(const c of ch)tip=pk(c,tip);S.br[S.cur]=tip;put(tip);return"Successfully rebased and updated refs/heads/"+S.cur+". (simulator: conflicts are not modelled)"}
 return"git "+k+": not simulated here (no network or advanced features) — try it in a real terminal";
}
const pr=()=>ps.textContent=(S.i?"("+S.cur+") ":"")+"$";pr();
const TBT=[["task","تمرین بعدی","Show task","تمرین","Task"],["check","بررسی پاسخ تمرین","Check the task","بررسی","Check"],["clear","پاک‌کردن خروجی کنسول","Clear the console output","پاک","Clear"],["reset-sandbox","پاک‌کردن مخزن تمرین و شروع دوباره","Reset the practice repo and start over","از نو","Reset"]];
const faN=n=>String(n).replace(/\d/g,d=>"۰۱۲۳۴۵۶۷۸۹"[d]);
const updProg=()=>{const p=document.getElementById("pg");if(!p)return;const n=Math.min(S.ch,CHL.length);p.textContent=n>=CHL.length?(LG?"All tasks passed":"همهٔ تمرین‌ها انجام شد"):(LG?"Task "+(n+1)+" of "+CHL.length:"تمرین "+faN(n+1)+" از "+faN(CHL.length))};
function run(cmd){const c=(cmd||"").trim();if(!c)return;inp.value="";hist.push(c);hi=hist.length;
 out.textContent+=ps.textContent+" "+c+"\n";let r;try{r=sim(c)}catch(x){r="error: "+(x&&x.message?x.message:x)}
 if(r)out.textContent+=r+"\n";save();pr();updProg();out.scrollTop=1e9}
inp.onkeydown=e=>{if(e.key=="Enter")run(inp.value);
 else if(e.key=="ArrowUp"&&hi>0)inp.value=hist[--hi];else if(e.key=="ArrowDown"){hi=Math.min(hi+1,hist.length);inp.value=hist[hi]||""}};
const tb=document.getElementById("hint");
if(tb){tb.classList.add("tbb");
 tb.innerHTML='<span class="ht"></span><span class="pg" id="pg"></span>'+TBT.map(([a,f,e,sf,se])=>`<button type="button" data-run="${a}" aria-label="${LG?e:f}" title="${LG?e:f}">${LG?se:sf}</button>`).join("");
 tb.querySelector(".ht").textContent=U.hint[LG];
 tb.onclick=e=>{const a=e.target.dataset&&e.target.dataset.run;if(!a)return;
  if(a=="reset-sandbox"&&!confirm(LG?"Reset the practice repo and all task progress?":"مخزن تمرین و پیشرفت تمرین‌ها پاک شود؟"))return;
  run(a);inp.focus()}}
out.setAttribute("role","log");out.setAttribute("aria-live","polite");out.setAttribute("aria-label",LG?"Console output":"خروجی کنسول");
updProg();
// Resize: drag the top edge (or use arrow keys); double-click collapses/expands; height is remembered
const setH=v=>{const h=Math.round(Math.min(Math.max(v,40),innerHeight*.75));document.documentElement.style.setProperty("--ch",h+"px");try{localStorage.setItem("gs_ch",h)}catch(e){}};
try{const h=+localStorage.getItem("gs_ch");if(h>40)setH(h)}catch(e){}
const curH=()=>document.getElementById("con").offsetHeight;
let rzg=false;
rz.onpointerdown=e=>{e.preventDefault();rzg=true;try{rz.setPointerCapture(e.pointerId)}catch(_){}setH(innerHeight-e.clientY)};
addEventListener("pointermove",e=>{if(rzg)setH(innerHeight-e.clientY)});
addEventListener("pointerup",()=>rzg=false);
addEventListener("pointercancel",()=>rzg=false);
rz.ondblclick=()=>setH(curH()>60?40:115);
rz.onkeydown=e=>{if(e.key=="ArrowUp")setH(curH()+30);if(e.key=="ArrowDown")setH(curH()-30)};
function sendToConsole(c){inp.value=c;inp.focus()}

// Browser behaviour on top of the pre-rendered static pages
try{localStorage.setItem("gs_lang",LG?"en":"fa")}catch(e){}
// Reading progress: tick the topics you finished, remembered in the browser
const RDK="gs_read";let rdSet=new Set();
try{rdSet=new Set(JSON.parse(localStorage.getItem(RDK)||"[]"))}catch(e){}
const rdSave=()=>{try{localStorage.setItem(RDK,JSON.stringify([...rdSet]))}catch(e){}};
const slugOf=h=>((h||"").match(/\/(?:fa|en)\/([^/]+)\/?$/)||[])[1];
const rdSlug=slugOf(location.pathname);
const rdPaint=()=>{
 document.querySelectorAll("aside a").forEach(a=>{const s=slugOf(a.getAttribute("href"));if(s)a.classList.toggle("read",rdSet.has(s)&&!a.classList.contains("on"))});
 document.querySelectorAll("main a.card").forEach(a=>{const s=slugOf(a.getAttribute("href"));if(s)a.classList.toggle("read",rdSet.has(s))});
 const bar=document.getElementById("rdb");
 if(bar){const all=[...new Set([...document.querySelectorAll("aside a")].map(a=>slugOf(a.getAttribute("href"))).filter(Boolean))];
  const n=all.filter(x=>rdSet.has(x)).length;
  bar.querySelector("span").textContent=LG?`${n} of ${all.length} topics read`:`${faN(n)} از ${faN(all.length)} موضوع خوانده شده`;
  bar.querySelector("i").style.setProperty("--p",(all.length?Math.round(n/all.length*100):0)+"%")}
 const btn=document.getElementById("rdt");
 if(btn){const done=rdSet.has(rdSlug);btn.classList.toggle("done",done);
  btn.textContent=done?(LG?"✓ Read":"✓ خوانده شد"):(LG?"Mark as read":"علامت‌گذاری به‌عنوان خوانده‌شده");
  btn.setAttribute("aria-pressed",done?"true":"false")}};
if(rdSlug){const h1=document.querySelector("main h1");
 if(h1){const b=document.createElement("button");b.type="button";b.id="rdt";b.className="rd";
  b.onclick=()=>{rdSet.has(rdSlug)?rdSet.delete(rdSlug):rdSet.add(rdSlug);rdSave();rdPaint()};
  h1.insertAdjacentElement("afterend",b)}}
else{const sub=document.querySelector("main .sub");
 if(sub){const w=document.createElement("div");w.className="rdbar";w.id="rdb";w.innerHTML="<span></span><i></i>";sub.insertAdjacentElement("afterend",w)}}
rdPaint();
const sb=document.getElementById("tree"),sq=document.getElementById("sq"),mn=document.getElementById("mn"),t0=sb.innerHTML;
sq.oninput=()=>{const q=sq.value.trim().toLowerCase();sb.innerHTML=q?Hits(q,LG):t0};
addEventListener("keydown",e=>{if(e.key=="/"&&e.target.tagName!="INPUT"){e.preventDefault();sq.focus()}});
// Mobile drawer: state, outside click, Escape and screen-reader visibility
const mbEl=document.getElementById("mb"),asideEl=document.querySelector("aside"),mq=matchMedia("(max-width:760px)");
const setMenu=open=>{document.body.classList.toggle("menu",open);mbEl.setAttribute("aria-expanded",open?"true":"false");
 if(mq.matches){asideEl.setAttribute("aria-hidden",open?"false":"true");asideEl.inert=!open}};
mbEl.setAttribute("aria-controls","side");mbEl.setAttribute("aria-expanded","false");
mbEl.onclick=()=>setMenu(!document.body.classList.contains("menu"));
document.addEventListener("click",e=>{if(!document.body.classList.contains("menu"))return;
 if(asideEl.contains(e.target)||mbEl.contains(e.target))return;setMenu(false)});
addEventListener("keydown",e=>{if(e.key==="Escape"&&document.body.classList.contains("menu")){setMenu(false);mbEl.focus()}});
const syncMenu=mq2=>{if(mq2.matches){if(!document.body.classList.contains("menu")){asideEl.setAttribute("aria-hidden","true");asideEl.inert=true}}
 else{document.body.classList.remove("menu");asideEl.removeAttribute("aria-hidden");asideEl.inert=false;mbEl.setAttribute("aria-expanded","false")}};
syncMenu(mq);if(mq.addEventListener)mq.addEventListener("change",()=>syncMenu(mq));
addEventListener("resize",()=>syncMenu(mq));
// Keyboard access to commands
document.querySelectorAll("main code").forEach(c=>{c.tabIndex=0;c.setAttribute("role","button");c.setAttribute("title",LG?"Send to console":"ارسال به کنسول");
 c.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();sendToConsole(c.textContent)}})});
mn.onclick=e=>{const t=e.target,a=t.dataset.act;
 if(t.tagName=="CODE")sendToConsole(t.textContent);
 if("cp" in t.dataset){navigator.clipboard.writeText(t.previousElementSibling.textContent);t.textContent="✓";setTimeout(()=>t.textContent="⧉",1200)}
 if(a=="cp"){navigator.clipboard.writeText(document.getElementById("sk").textContent);t.textContent="Copied ✓"}
 if(a=="dl"){const u=URL.createObjectURL(new Blob([SKILL],{type:"text/markdown"})),d=document.createElement("a");d.href=u;d.download="SKILL.md";d.click();URL.revokeObjectURL(u)}};
// Extra reference blocks appended by the content update
EXTRA["basics"]=(EXTRA["basics"]||[]).concat([{t:["git show، فیلترهای log و fixup","git show, log filters and fixup"],p:["پیش از هر کاری با تاریخچه، بدانید چه کامیتی چه چیزی را عوض کرده. این دستورها فقط می‌خوانند و چیزی را خراب نمی‌کنند.","Before you touch history, know which commit changed what. These commands only read and never modify anything."],r:`git show HEAD|آخرین کامیت با پیام و diff فایل‌های تغییرکرده|The last commit with its message and the diff of changed files\ngit show HEAD~2:file.txt|محتوای فایل در آن کامیت را چاپ می‌کند، بدون تغییر چیزی|Prints the file as it was in that commit, changing nothing\ngit log --oneline --stat -5|پنج کامیت آخر به‌همراه فهرست فایل‌های تغییرکرده|The last five commits with the files each one touched\ngit log --author="sara"|فقط کامیت‌های یک نفر؛ با --grep="fix" بر اساس متن پیام فیلتر کنید|Only one author's commits; filter message text with --grep="fix"\ngit log -S "API_KEY"|کامیت‌هایی که این رشته در آن‌ها اضافه یا حذف شده (pickaxe)|Commits where that string was added or removed (pickaxe)\ngit log --since="2 weeks ago"|محدودهٔ زمانی؛ با --until هم ترکیب می‌شود، برای بازبینی یک اسپرینت|A time range; combine with --until to review a sprint\ngit commit --fixup <hash>|کامیت اصلاحی که بعداً با rebase -i --autosquash در هدفش ادغام می‌شود|A follow-up commit that later folds into its target with rebase -i --autosquash`}]);
EXTRA["pro"]=(EXTRA["pro"]||[]).concat([{t:["جست‌وجو، پچ، بایگانی و نگهداری","Search, patches, archive and maintenance"],p:["این ابزارها بیشتر در ریپوهای بزرگ و تیمی به کار می‌آیند: پیداکردن متن، تحویل بیلد بدون .git، و نگه‌داشتن مخزن سالم و سریع.","These tools matter most in big, shared repositories: finding text, handing off a build without .git, and keeping the repo fast and healthy."],r:`git grep -n "kw"|جست‌وجو فقط در فایل‌های ردیابی‌شده، سریع‌تر و دقیق‌تر از grep|Search tracked files only, faster and more accurate than grep\ngit grep -n "kw" v1.0|همان جست‌وجو در یک تگ یا کامیت قدیمی|The same search inside an older tag or commit\ngit describe --tags|نزدیک‌ترین تگ و تعداد کامیت بعد از آن؛ برای نام‌گذاری بیلد|Nearest tag plus commits since it; used to name builds\ngit shortlog -sn|تعداد کامیت هر نفر؛ سریع‌ترین نمای سهم تیم|Commit count per author; the quickest team contribution view\ngit format-patch -1|کامیت را به فایل .patch با سرایمیل تبدیل می‌کند|Turns one commit into a .patch file with a mail header\ngit am 0001-add-login.patch|پچ ایمیل‌شده را اعمال می‌کند؛ مثل cherry-pick ولی با نویسندهٔ اصلی|Applies a mailed patch; like cherry-pick but keeps the original author\ngit archive --format=zip -o src.zip HEAD|خروجی تمیز از یک کامیت بدون .git، برای تحویل بیلد|A clean export of a commit without .git, for build handoff\ngit mergetool|بازکردن ابزار گرافیکی برای حل تداخل|Opens a graphical three-way merge tool\ngit rerere|یادگیری حل تداخل تکراری و اعمال خودکار آن دفعهٔ بعد|Records a conflict resolution and replays it next time\ngit rebase -i HEAD~5|بازنویسی پنج کامیت آخر: ترکیب، ویرایش، حذف یا تغییر ترتیب|Rewrite the last five commits: squash, edit, drop or reorder\ngit rebase --onto main old-base feature|انتقال بازهٔ کامیت‌ها از یک پایه به پایهٔ دیگر|Moves a range of commits from one base onto another\ngit gc --prune=now|فشرده‌سازی و پاک‌کردن اشیای بی‌استفاده|Pack objects and prune what is unreachable\ngit maintenance start|زمان‌بندی نگهداری دوره‌ای در پس‌زمینه|Schedules periodic repository maintenance in the background`}]);
EXTRA["stash"]=(EXTRA["stash"]||[]).concat([{t:["apply، show و drop: مدیریت استش‌ها","apply, show and drop: managing stashes"],p:["pop هم بازیابی می‌کند و هم حذف، ولی apply نسخهٔ ذخیره‌شده را نگه می‌دارد تا اگر نتیجه را نپسندیدید دوباره امتحان کنید.","pop restores and deletes, while apply keeps the entry so you can retry if the result is not what you wanted."],r:`git stash apply|بازگرداندن بدون حذف از لیست؛ امن‌تر از pop|Restore without deleting the entry; safer than pop\ngit stash list|فهرست استش‌ها با شماره، stash@{0} جدیدترین است|List stashes by index; stash@{0} is the newest\ngit stash apply stash@{1}|بازگرداندن یک استش قدیمی‌تر|Restore an older entry\ngit stash show -p|دیدن diff همان استش پیش از بازگرداندن|See the stash diff before restoring it\ngit stash drop|حذف استش بدون بازگرداندن|Delete the entry without restoring\ngit stash branch fix-x|ساخت شاخه از همان نقطه و بازگرداندن استش روی آن|Create a branch at that point and restore the stash onto it\ngit stash push -u -m "wip"|شامل فایل‌های untracked و یک پیام برای پیدا کردنش|Include untracked files plus a message so you can find it`}]);
EXTRA["ssh"]=(EXTRA["ssh"]||[]).concat([{t:["امضای کامیت و تگ با SSH","Signing commits and tags with SSH"],p:["امضا ثابت می‌کند کامیت واقعاً از شماست؛ از همان کلید SSH استفاده می‌کند و از تگ‌زدن با gpg ساده‌تر است. گیت‌هاب و گیت‌لب امضاها را با برچسب Verified نشان می‌دهند.","A signature proves a commit really came from you. It reuses your SSH key and is simpler than GPG; GitHub and GitLab mark signed commits as Verified."],r:`git config --global gpg.format ssh|به گیت بگویید برای امضا از SSH استفاده کند|Tell Git to use SSH for signing\ngit config --global user.signingkey ~/.ssh/id_ed25519.pub|کلید عمومی شما به‌عنوان کلید امضا|Your public key as the signing key\ngit config --global commit.gpgsign true|امضای خودکار همهٔ کامیت‌ها|Sign every commit automatically\ngit commit -S -m "feat: login"|امضای فقط همین کامیت|Sign this one commit\ngit tag -s v1.0 -m "release"|تگ امضاشده برای انتشار|A signed release tag\ngit log --show-signature -1|بررسی امضای آخرین کامیت|Check the last commit's signature\ngit cat-file -p HEAD|دیدن بلوک امضا در متن خام کامیت|See the signature block in the raw commit`}]);
EXTRA["extras"]=(EXTRA["extras"]||[]).concat([{t:["کلون سبک، sparse-checkout و خط‌پایان‌ها","Shallow clone, sparse-checkout and line endings"],p:["ریپوی چند گیگابایتی را کامل کلون نکنید: با عمق یک یا فیلتر blob فقط تاریخچه یا فایل‌های لازم را بگیرید. برای تفاوت CRLF ویندوز و LF لینوکس هم یک بار .gitattributes را درست کنید تا diff پر از تغییر خط نباشد.","Do not clone a multi-gigabyte repo in full: fetch only the history or files you need. Fix CRLF versus LF once with .gitattributes so diffs stop filling up with line-ending noise."],r:`git clone --depth 1 URL|فقط آخرین کامیت؛ سریع‌ترین راه برای CI|Only the latest commit; the fastest option for CI\ngit clone --filter=blob:none URL|تاریخچه کامل ولی فایل‌ها به‌صورت تنبل و فقط در صورت نیاز|Full history with file contents fetched lazily on demand\ngit fetch --unshallow|تبدیل کلون سطحی به کلون کامل|Turn a shallow clone into a full one\ngit sparse-checkout init --cone|فقط بخشی از درخت کاری را روی دیسک نگه دار|Keep only part of the working tree on disk\ngit sparse-checkout set apps/web|انتخاب همان مسیرهایی که لازم دارید|Pick the exact paths you need\n* text=auto|خط اول .gitattributes: خط‌پایان‌ها در مخزن یکسان می‌شوند|First line of .gitattributes: normalize line endings in the repo\ngit config --global core.autocrlf true|ویندوز: تبدیل به CRLF در چک‌اوت و LF در کامیت (macOS/Linux: input)|Windows: CRLF on checkout, LF in commits (macOS/Linux: input)\ngit add --renormalize .|اعمال دوبارهٔ قواعد خط‌پایان روی فایل‌های موجود|Re-apply the line-ending rules to existing files`}]);
EXTRA["internals"]=(EXTRA["internals"]||[]).concat([{t:["بازرسی و پاک‌سازی مخزن","Inspecting and cleaning the repository"],p:["وقتی مخزن بزرگ یا مشکوک شد، این‌ها را بزنید: اندازه و تعداد اشیا را ببینید، اشیای یتیم را پیدا کنید و در نهایت فشرده‌سازی کنید. دستورهای پاک‌سازی برگشت‌پذیر نیستند؛ اول backup بگیرید.","When a repo grows or looks suspicious, check sizes and object counts, find orphaned objects, then compact. Cleanup commands are not undoable, so back up first."],r:`git cat-file -t <hash>|نوع شیء: blob، tree، commit یا tag|Object type: blob, tree, commit or tag\ngit cat-file -p <hash>|محتوای خوانای شیء، بدون نیاز به checkout|Readable object content without a checkout\ngit count-objects -vH|تعداد و حجم اشیای loose و pack با واحد خوانا|Count and size of loose and packed objects in human units\ngit fsck --lost-found|پیداکردن کامیت‌های یتیم و نوشتن آن‌ها در .git/lost-found|Find dangling commits and write them under .git/lost-found\ngit reflog expire --expire=now --all|پاک‌کردن رفلگ؛ بعد از آن بازیابی با reflog ممکن نیست|Expire the reflog; after this reflog recovery is gone\ngit gc --prune=now --aggressive|فشرده‌سازی کامل؛ کند ولی مخزن را کوچک می‌کند|A thorough repack; slow but shrinks the repo\ngit maintenance start|نگهداری خودکار در پس‌زمینه به‌جای gc دستی|Automatic background maintenance instead of manual gc`}]);
EXTRA["hooks"]=(EXTRA["hooks"]||[]).concat([{t:["اشتراک هوک‌ها با تیم","Sharing hooks with the team"],p:["پوشهٔ .git/hooks در مخزن نیست، پس هم‌تیمی‌ها هوک شما را نمی‌گیرند. راه استاندارد این است که هوک‌ها را در پوشه‌ای مثل .githooks در ریپو بگذارید و مسیرشان را تنظیم کنید؛ ابزارهایی مثل husky و lefthook همین کار را خودکار می‌کنند.",".git/hooks is not part of the repo, so teammates never get your hook. The standard fix is to keep hooks in a tracked folder such as .githooks and point Git at it; tools like husky and lefthook automate this."],r:`git config core.hooksPath .githooks|گیت به‌جای .git/hooks از پوشهٔ ردیابی‌شده استفاده کند|Point Git at the tracked folder instead of .git/hooks\nchmod +x .githooks/pre-commit|روی macOS و لینوکس هوک باید اجرایی باشد|On macOS and Linux the hook file must be executable\ngit commit --no-verify|دور زدن موقت هوک‌ها؛ فقط در شرایط اضطراری|Temporarily skip hooks; emergencies only\ngit config --unset core.hooksPath|بازگشت به هوک‌های پیش‌فرض|Go back to the default hook location`}]);
EXTRA["dirtypull"]=(EXTRA["dirtypull"]||[]).concat([{t:["چرا pull مسدود می‌شود و ترتیب درست کارها","Why it blocks and the right order of steps"],p:["گیت پیش از ادغام، تغییرهای محلی uncommitted را بررسی می‌کند: اگر فایلی که ریموت عوض کرده محلی هم تغییریافته باشد، برای اینکه کارتان را پاک نکند متوقف می‌شود. راه‌حل همیشه یکی است: اول کار محلی را جایی امن بگذارید (کامیت یا استش)، بعد pull، بعد بازگردانی — هرگز با reset --hard پیش نروید.","Before merging, Git checks local uncommitted changes: if a file changed both remotely and locally it stops so your work is not destroyed. The fix is always the same: park local work safely (commit or stash), pull, then restore. Never reach for reset --hard."],r:`git stash push -m "wip"|کنارگذاشتن تغییرهای نیمه‌کاره با یک نام|Park unfinished changes under a name\ngit pull --rebase|دریافت کار ریموت و گذاشتن کامیت‌های شما روی آن|Fetch remote work and replay your commits on top\ngit stash pop|بازگرداندن تغییرها؛ اگر تداخل شد، دستی حل کنید|Bring the changes back; resolve conflicts by hand if any\ngit pull --autostash|همان جریان، ولی stash و pop خودکار|The same flow with automatic stash and pop\ngit restore <file>|دور ریختن تغییر یک فایل که مطمئن نیستید لازم است|Throw away one file's changes when you are sure\ngit merge --abort|بازگشت به وضعیت قبل از ادغام نیمه‌تمام|Return to the state before a half-done merge`}]);

// New scenario and rescue topics added with the content expansion
TOPICS.push([4,"rebaseconf",["تداخل در rebase", "Conflicts during rebase"],["وقتی rebase وسط راه متوقف می‌شود", "When rebase stops halfway"],["rebase کامیت‌های شما را یکی‌یکی روی پایهٔ جدید بازمی‌چیند؛ اگر هر کامیت با تغییرات پایهٔ جدید تعارض داشته باشد همان‌جا متوقف می‌شود. برخلاف merge که یک بار تداخل می‌دهد، این‌جا ممکن است چند کامیت، چند تداخل جدا بسازند.", "Rebase replays your commits one by one on top of the new base. If a commit conflicts with the new base it stops right there. Unlike merge, which conflicts once, you can hit several separate conflicts."],`git status|وضعیت و فایل‌های متنازع|State and conflicting files\ngit add .|علامت‌گذاری حل‌شده‌ها|Mark files as resolved\ngit rebase --continue|ادامه|Continue\ngit rebase --skip|دور انداختن کامیت|Skip the commit\ngit rebase --abort|انصراف کامل|Abort everything\ngit reflog|مسیر بازگشت|Way back`]);
EXTRA["rebaseconf"]=[{t:["چرخهٔ حل تداخل در rebase", "The rebase conflict cycle"],p:["هر بار فقط یک کامیت در جریان است: فایل‌ها را حل کنید، add بزنید و continue. اگر دیدید کامیت دیگر لازم نیست skip کنید؛ اگر همه‌چیز به‌هم ریخت، abort همه را برمی‌گرداند.","Only one commit is in flight at a time: resolve, add, continue. If a commit is no longer needed, skip it; if everything is a mess, abort restores the starting point."],r:`git rebase main|شروع rebase؛ در صورت تداخل متوقف می‌شود|Start the rebase; it stops on a conflict\ngit status|می‌گوید کدام فایل‌ها both modified هستند و در چه مرحله‌ای هستید|Shows which files are both modified and where you are\ngit diff|نشانه‌های <<<<<<< و ======= و >>>>>>> را ببینید|Read the <<<<<<< / ======= / >>>>>>> markers\ngit add <file>|پس از حل هر فایل، به‌عنوان حل‌شده علامت بزنید|Mark each resolved file\ngit rebase --continue|ادامه به کامیت بعدی|Move on to the next commit\ngit rebase --skip|این کامیت را کامل دور بیندازید|Drop this commit entirely\ngit rebase --abort|برگشت به وضعیت قبل از شروع rebase|Return to the state before the rebase\ngit rebase --edit-todo|تغییر برنامهٔ کامیت‌ها در میانهٔ کار|Edit the remaining plan mid-run`},{t:["قواعد عملی", "Rules of thumb"],p:["rebase تاریخچه را بازنویسی می‌کند، پس روی شاخه‌ای که push شده و دیگران از آن استفاده می‌کنند نزنید. قبل از شروع هش فعلی را ذخیره کنید و اگر گم شدید با reflog برگردید. اگر همان تداخل‌ها تکرار می‌شوند، rerere آن‌ها را به خاطر می‌سپارد.","Rebase rewrites history, so never run it on a shared, pushed branch. Save the current hash before you start so reflog can bring you back. If the same conflicts repeat, rerere remembers your resolutions."],r:`git rev-parse HEAD|نقطهٔ بازگشت را پیش از شروع ذخیره کنید|Save your return point before starting\ngit reflog|مسیر حرکت HEAD؛ نجات بعد از rebase اشتباه|The path HEAD moved along; rescue after a bad rebase\ngit reset --hard HEAD@{2}|بازگشت کامل به قبل از rebase|Go back to before the rebase\ngit config --global rerere.enabled true|حل تداخل تکراری به‌صورت خودکار|Reuse earlier conflict resolutions\ngit pull --rebase|pull هم می‌تواند همین تداخل‌ها را بسازد|A pull --rebase hits the same conflicts\ngit rebase -i HEAD~3|مرتب‌کردن کامیت‌ها پیش از ارسال PR|Tidy commits before opening a PR`}];
TOPICS.push([4,"undomerge",["برگرداندن یک merge", "Undoing a merge"],["merge اشتباه، قبل یا بعد از push", "A wrong merge, before or after push"],["دو حالت داریم: اگر merge هنوز push نشده با reset تاریخچه را برمی‌گردانید؛ اگر push شده، reset ممنوع است و باید با revert یک کامیت معکوس بسازید. برای merge commit باید بگویید کدام والد «خط اصلی» است.", "Two cases: if the merge is not pushed yet, reset rewinds it; if it is pushed, reset is off-limits and you build an inverse commit with revert. A merge commit has two parents, so you must say which one is the main line."],`git log --oneline --graph|نمای merge|See the merge\ngit merge --abort|انصراف از merge نیمه‌تمام|Abort a half-done merge\ngit reset --hard ORIG_HEAD|برگشت محلی|Local undo\ngit show --no-patch HEAD|والدها|Parents\ngit revert -m 1 HEAD|revert امن merge|Safe merge revert\ngit reflog|مسیر بازگشت|Way back`]);
EXTRA["undomerge"]=[{t:["قبل از push: reset", "Before push: reset"],p:["اگر merge تمام شده ولی هنوز push نشده، آخرین کامیت را بردارید. تغییرات uncommitted را اول stash کنید تا reset --hard آن‌ها را نبرد.","If the merge is done but not pushed, drop the last commit. Stash uncommitted work first so reset --hard does not take it with it."],r:`git log --oneline --graph -8|پیدا کردن merge commit|Find the merge commit\ngit merge --abort|اگر merge هنوز تمام نشده|If the merge is still in progress\ngit reset --hard HEAD~1|حذف merge commit محلی|Remove the local merge commit\ngit reset --hard ORIG_HEAD|برگشت به وضعیت پیش از آخرین merge|Back to the state before the last merge\ngit stash push -m before-reset|کار نیمه‌کاره را امن کنید|Keep unfinished work safe\ngit reflog|اگر reset اشتباه زدید|If you reset the wrong thing`},{t:["بعد از push: revert یک merge", "After push: reverting a merge"],p:["merge commit دو والد دارد؛ با -m 1 می‌گویید شاخهٔ اصلی والد اول است. revert یک کامیت معمولی می‌سازد، پس تاریخچهٔ مشترک امن می‌ماند. اگر بعداً همان کار را دوباره merge کنید باید revert همان revert را بزنید.","A merge commit has two parents; -m 1 says the main branch is the first parent. Revert creates an ordinary commit, so shared history stays safe. If you merge that work again later, revert the revert."],r:`git show --no-patch <merge>|دیدن والدها و پیام merge|See the parents and the merge message\ngit revert -m 1 <merge>|کامیت معکوس نسبت به والد اول|Inverse commit relative to the first parent\ngit revert -m 2 <merge>|اگر شاخهٔ ادغام‌شده والد اول است|When the merged branch is the first parent\ngit revert --no-commit -m 1 <merge>|پیش از commit بازبینی کنید|Review before committing\ngit revert <revert-hash>|بعداً همان کار را برمی‌گردانید|Bring that work back later\ngit push|انتشار revert|Publish the revert`}];
TOPICS.push([4,"wrongauthor",["نام و ایمیل اشتباه در کامیت", "Wrong author name or email"],["اصلاح نویسندهٔ کامیت", "Fixing the commit author"],["اگر user.name و user.email را تنظیم نکرده باشید، کامیت‌ها با نام اشتباه ثبت می‌شوند و در گیت‌هاب به حساب شما وصل نمی‌شوند. آخرین کامیت با amend درست می‌شود؛ کامیت‌های قدیمی‌تر نیاز به بازنویسی تاریخچه دارند.", "If user.name and user.email are not set, commits land under the wrong identity and are never linked to your GitHub account. amend fixes the last commit; older ones require rewriting history."],`git log -1 --format="%an <%ae>"|نویسندهٔ کامیت|The author\ngit config user.email|ایمیل فعلی|Current email\ngit commit --amend --reset-author --no-edit|اصلاح نویسنده|Fix the author\ngit shortlog -sne|همهٔ نویسنده‌ها|All authors\ngit push --force-with-lease|ارسال ایمن|Push safely`]);
EXTRA["wrongauthor"]=[{t:["آخرین کامیت", "The last commit"],p:["اول ببینید واقعاً چه ثبت شده؛ بعضی وقت‌ها نام درست است و فقط ایمیل با ایمیل حساب گیت‌هاب فرق دارد.","First check what was actually recorded; sometimes the name is fine and only the email differs from your GitHub account."],r:`git log -1 --format="%an <%ae>"|نویسندهٔ کامیت آخر|The last commit's author\ngit config user.name "Sara Ahmadi"|تنظیم برای همین ریپو|Set it for this repo\ngit config --global user.email "sara@example.com"|تنظیم سراسری|Set it globally\ngit commit --amend --reset-author --no-edit|نویسندهٔ کامیت آخر را با کانفیگ فعلی بازنویسی کن|Rewrite the last commit's author from config\ngit commit --amend --author="Sara <sara@example.com>"|نویسندهٔ دلخواه برای همان کامیت|Pick an author for this commit\ngit push --force-with-lease|اگر کامیت قبلاً push شده بود|If the commit was already pushed`},{t:["چند کامیت یا کل تاریخچه", "Several commits or the whole history"],p:["بازنویسی تاریخچه هش همهٔ کامیت‌های بعدی را عوض می‌کند؛ در شاخهٔ مشترک فقط با هماهنگی تیم و با force-with-lease انجام دهید.","Rewriting history changes every later hash; on a shared branch do it only with the team's agreement and force-with-lease."],r:`git shortlog -sne|فهرست نویسنده‌ها و ایمیل‌های ثبت‌شده|Authors and emails in the repo\ngit rebase -i HEAD~5|برای چند کامیت اخیر: edit و سپس amend|For the last few commits: edit, then amend\ngit rebase --exec "git commit --amend --reset-author --no-edit" origin/main|اصلاح گروهی کامیت‌های شاخه|Fix all commits of the branch\ngit filter-repo --mail-map mailmap.txt|بازنویسی ایمیل‌ها در کل تاریخچه|Rewrite emails across all history\ngit push --force-with-lease|بازنویسی تاریخچه با هماهنگی|Rewrite with coordination`}];
TOPICS.push([4,"forcepush",["force push کار هم‌تیمی را پاک کرد", "A force push erased a teammate's work"],["بازیابی کامیت‌های از دست‌رفته", "Recovering lost commits"],["با push --force شاخهٔ ریموت را روی نسخهٔ خودتان بازنویسی می‌کنید؛ هر کامیتی که فقط روی ریموت بود از شاخه حذف می‌شود. خبر خوب این است که کامیت‌ها معمولاً پاک نشده‌اند، فقط دیگر به شاخه اشاره نمی‌کنند.", "push --force overwrites the remote branch with your version; commits that existed only there fall off the branch. The good news: those commits usually still exist, they just are no longer referenced."],`git fetch origin|به‌روزرسانی|Refresh\ngit reflog|مسیر بازیابی|Recovery trail\ngit fsck --lost-found|کامیت‌های گم‌شده|Find lost commits\ngit branch rescue HEAD@{1}|حفظ نسخهٔ قبلی|Keep the old version\ngit push --force-with-lease|push ایمن|Safe push\ngit push --dry-run|تمرین|Rehearse`]);
EXTRA["forcepush"]=[{t:["بازیابی", "Recovering"],p:["اگر آن کامیت‌ها را یک بار fetch کرده‌اید، در رفلگ محلی ریموت هستند. اگر نه، از هم‌تیمی بخواهید از کلون خودش push کند؛ آن نسخه هنوز کامل است.","If you fetched them once, they are in your remote reflog. If not, ask the teammate to push from their clone; their copy is still complete."],r:`git fetch origin|آخرین وضعیت ریموت|Refresh the remote state\ngit reflog show origin/main|تاریخچهٔ محلی ریموت (اگر fetch شده باشد)|Local history of the remote, if fetched\ngit fsck --lost-found|کامیت‌های یتیم را در .git/lost-found بنویس|Write dangling commits to .git/lost-found\ngit branch rescue <hash>|شاخه روی کامیت پیدا‌شده|Branch at the found commit\ngit push origin rescue|امن‌کردن آن روی ریموت|Secure it on the remote\ngit reset --hard rescue|بازگرداندن شاخه به همان وضعیت|Restore the branch to it`},{t:["پیشگیری", "Prevention"],p:["force-with-lease قبل از بازنویسی بررسی می‌کند که ریموت همان‌جایی باشد که شما دیده‌اید؛ اگر کسی در این فاصله push کرده باشد دستور رد می‌شود و جلوی فاجعه را می‌گیرد.","force-with-lease checks that the remote is exactly where you last saw it; if anyone pushed meanwhile the command is rejected and the disaster is prevented."],r:`git push --force-with-lease|جای امن push --force|The safe replacement for force\ngit config --global alias.pushf "push --force-with-lease"|میان‌بر ایمن برای خودتان|A safe shortcut for yourself\ngit log --oneline @{u}..HEAD|ببینید چه چیزی push می‌شود|See what will be pushed\ngit pull --rebase|قبل از push کار جدید را بگیرید|Fetch new work before pushing\ngit branch --show-current|مطمئن شوید روی شاخهٔ درست هستید|Confirm you are on the right branch\ngit push --dry-run|تمرین بدون ارسال واقعی|Rehearse without pushing`}];
TOPICS.push([4,"upstream",["سینک فورک با upstream", "Keeping a fork in sync"],["به‌روز نگه‌داشتن فورک", "Keeping your fork up to date"],["در فورک، origin مخزن شماست و upstream مخزن اصلی. برای به‌روزکردن main خودتان با پروژهٔ اصلی، upstream را اضافه کنید و آن را به‌صورت fast-forward جلو ببرید؛ شاخهٔ کار را همیشه از upstream بسازید تا PR تمیز بماند.", "In a fork, origin is your copy and upstream is the original project. Add upstream and fast-forward your main from it; start every work branch from upstream so the PR stays clean."],`git remote -v|ریموت‌ها|Remotes\ngit fetch upstream --prune|به‌روزرسانی|Refresh\ngit switch main|رفتن به main|Switch to main\ngit merge --ff-only upstream/main|همگام‌سازی|Sync\ngit push origin main|ارسال|Push\ngit branch -vv|وضعیت شاخه‌ها|Branch state`]);
EXTRA["upstream"]=[{t:["افزودن و به‌روزرسانی", "Adding and updating"],p:["یک بار upstream را اضافه کنید و بعد از آن هر بار fetch و fast-forward کافی است. هرگز روی main خودتان کامیت نکنید تا این به‌روزرسانی همیشه ساده بماند.","Add upstream once; after that a fetch and fast-forward is enough. Never commit directly on your main so this stays trivial."],r:`git remote add upstream https://github.com/OWNER/REPO.git|آدرس مخزن اصلی|The original repository URL\ngit remote -v|origin و upstream|See origin and upstream\ngit fetch upstream --prune|گرفتن شاخه‌ها و حذف شاخه‌های پاک‌شده|Fetch and drop deleted branches\ngit merge --ff-only upstream/main|جلو بردن main بدون کامیت ادغام|Fast-forward main, no merge commit\ngit push origin main|به‌روزکردن فورک خودتان|Update your fork\ngit remote set-url origin URL|تغییر آدرس ریموت|Change a remote URL`},{t:["شاخهٔ درست برای PR", "The right branch for a PR"],p:["شاخه را از آخرین upstream بسازید، فقط تغییرات همان موضوع را در آن بگذارید و قبل از ارسال با rebase به‌روزش کنید.","Branch from the latest upstream, keep it limited to that one topic, and rebase it before you push."],r:`git switch -c fix/typo upstream/main|شروع از آخرین نسخهٔ اصلی|Start from the latest upstream\ngit push -u origin fix/typo|ارسال شاخه و تنظیم ردیابی|Push the branch and set upstream\ngit rebase upstream/main|به‌روزکردن شاخهٔ خودتان|Update your branch\ngit fetch --all --prune|همهٔ ریموت‌ها یک‌جا|All remotes at once\ngit branch -vv|وضعیت ردیابی شاخه‌ها|Branch tracking state`}];
TOPICS.push([6,"rescue",["نقشهٔ نجات: چه شد، چه بزن", "Rescue map: what broke, what to run"],["از هر اشتباهی یک راه برگشت", "A way back from every mistake"],["این صفحه یک جدول تصمیم است: وضعیت را پیدا کنید و دستور امن را بزنید. قاعدهٔ طلایی: قبل از هر بازنویسی، git status و git log --oneline -5 بگیرید و بدانید کامیت push شده یا نه.", "This page is a decision table: find your situation and run the safe command. Golden rule: before any rewrite, run git status and git log --oneline -5 and know whether the commit was pushed."],`git status|وضعیت|State\ngit log --oneline --graph|تاریخچه|History\ngit reflog|مسیر بازگشت|Way back\ngit restore .|دور ریختن تغییرات|Discard changes\ngit reset --soft HEAD~1|برگشت نرم|Soft undo\ngit revert HEAD|خنثی‌کردن|Neutralize\ngit stash list|کنارگذاشته‌ها|Shelved work`]);
EXTRA["rescue"]=[{t:["جدول نجات", "The rescue table"],p:["ستون اول وضعیت است و ستون دوم دستوری که آن را درست می‌کند. هر دستور را می‌توانید روی همان صفحه در کنسول تمرین امتحان کنید.","The first column is the situation, the second the command that fixes it. You can practise any of them in the console on this page."],r:`git commit --amend|آخرین کامیت را اشتباه زدم: پیام یا محتوا را اصلاح کن|The last commit is wrong: fix its message or content\ngit add f && git commit --amend --no-edit|فایلی جا افتاده بود|A file was left out\ngit restore f|تغییرهای یک فایل را نمی‌خواهم|I do not want a file's changes\ngit restore --staged f|اشتباهاً stage کرده‌ام|I staged the wrong thing\ngit reset --soft HEAD~1|آخرین کامیت برود، تغییرات بماند|Drop the last commit, keep the changes\ngit reset --hard HEAD~1|کامیت push‌نشده را کامل پاک کن|Discard an unpushed commit\ngit revert <hash>|کامیت push‌شده را خنثی کن|Neutralize a pushed commit\ngit reset --hard ORIG_HEAD|merge یا pull را برمی‌گردانم|Undo a merge or pull\ngit reflog|شاخه را پاک کردم یا reset اشتباه زدم|I deleted a branch or reset wrongly\ngit branch rescue <hash>|بازیابی شاخه از هش پیدا‌شده|Recover a branch from a found hash\ngit stash push -m wip|تغییرات را موقتاً کنار بگذارم|Shelve changes for a moment\ngit rm --cached f|فایل را از ردیابی خارج کنم (در .gitignore بماند)|Untrack a file but keep it on disk\ngit status|نمی‌دانم چه شد؛ اول این را بزن|I am lost; start here`},{t:["سه قانون قبل از هر نجات", "Three rules before any rescue"],p:["یک: اگر push شده، تاریخچه را بازنویسی نکنید؛ revert بسازید. دو: قبل از reset --hard، خروجی status و stash list را ببینید. سه: رفلگ پیش‌فرض حدود ۹۰ روز نگه داشته می‌شود، پس تقریباً همه‌چیز قابل بازیابی است.","One: if it was pushed, do not rewrite history, build a revert. Two: before reset --hard, read status and stash list. Three: the reflog is kept for about 90 days by default, so almost everything is recoverable."],r:`git reflog --date=iso|تاریخ‌دار، برای پیدا کردن لحظهٔ خطا|Timestamped, to find the moment it broke\ngit stash list|چه چیزی کنار گذاشته شده|What is shelved\ngit log --oneline --graph --all -20|نمای کلی همهٔ شاخه‌ها|An overview of all branches\ngit diff|دقیقاً چه چیزی تغییر کرده|Exactly what changed`}];

// Command coverage blocks appended with the content expansion
EXTRA["basics"]=(EXTRA["basics"]||[]).concat([{t:["جابه‌جایی، حذف و تمیزکاری", "Moving, deleting and cleaning up"],p:["گیت جابه‌جایی و حذف را هم مثل تغییر محتوا ردیابی می‌کند؛ برای اینکه تاریخچهٔ فایل حفظ شود از mv و rm خود گیت استفاده کنید، نه از حذف در فایل‌منیجر. clean هم فقط فایل‌های untracked را پاک می‌کند و برگشت‌پذیر نیست.","Git tracks moves and deletions like content changes; use its mv and rm so the file history survives instead of deleting in your file manager. clean only removes untracked files and cannot be undone."],r:`git mv old.txt new.txt|تغییر نام یا جابه‌جایی با حفظ تاریخچه|Rename or move while keeping history\ngit log --follow new.txt|تاریخچه را حتی پیش از نام قبلی نشان بده|Follow the history across the rename\ngit rm f.txt|حذف از دیسک و از index|Remove from disk and index\ngit rm --cached f.txt|فقط از ردیابی خارج کن، فایل روی دیسک بماند|Untrack the file but keep it on disk\ngit rm -r --cached folder/|خارج‌کردن یک پوشه از ردیابی|Untrack a whole folder\ngit clean -n|پیش‌نمایش چیزهایی که پاک می‌شوند|Dry run of what would be deleted\ngit clean -fd|حذف واقعی untrackedها؛ برگشت‌پذیر نیست|Really delete untracked files; not undoable\ngit add -p|انتخاب تکه‌تکهٔ تغییرات برای stage|Stage changes hunk by hunk\ngit commit -p|همان انتخاب، ولی مستقیم در commit|Pick hunks straight into a commit\ngit restore --source=HEAD~2 f.txt|برگرداندن نسخهٔ فایل از یک کامیت قدیمی|Restore a file from an older commit\ngit diff --word-diff|تغییرات کلمه‌به‌کلمه در خط‌های بلند|Word-level diff for long lines\ngit switch -|برگشت سریع به شاخهٔ قبلی|Jump back to the previous branch\ngit branch -m new-name|تغییر نام شاخهٔ فعلی|Rename the current branch`}]);
EXTRA["remote"]=(EXTRA["remote"]||[]).concat([{t:["شاخه‌های ریموت: هرس، حذف و تگ", "Remote branches: prune, delete and tags"],p:["شاخه‌های ریموت در کلون شما فقط آینهٔ محلی‌اند؛ با fetch --prune شاخه‌هایی که روی سرور حذف شده‌اند هم از فهرست شما پاک می‌شوند. برای حذف واقعی روی سرور از push --delete استفاده کنید و مطمئن شوید کسی روی آن شاخه کار نمی‌کند.","Remote branches in your clone are only a local mirror; fetch --prune also drops branches deleted on the server. To delete on the server use push --delete, and be sure nobody is still working on that branch."],r:`git push origin --delete old-branch|حذف شاخه روی ریموت|Delete the branch on the remote\ngit fetch --prune|پاک‌کردن شاخه‌های ریموتِ حذف‌شده از نمای محلی|Drop deleted remote branches locally\ngit remote prune origin|همان کار فقط برای origin|The same for one remote\ngit branch -r|شاخه‌های ریموت|Remote branches\ngit branch -a|شاخه‌های محلی و ریموت با هم|Local and remote branches together\ngit branch -vv|وضعیت ردیابی هر شاخه|Tracking state of every branch\ngit push --tags|ارسال همهٔ تگ‌ها|Push all tags\ngit push --follow-tags|فقط تگ‌های مربوط به کامیت‌های ارسالی|Only tags for the commits being pushed\ngit fetch origin main|به‌روزرسانی یک شاخه بدون کل ریموت|Update one branch only\ngit ls-remote --heads origin|دیدن شاخه‌های سرور بدون fetch|Look at server branches without fetching`}]);
EXTRA["conflict"]=(EXTRA["conflict"]||[]).concat([{t:["حل سریع با ours/theirs و merge -X", "Fast resolution with ours/theirs and merge -X"],p:["وقتی کل یک فایل را از یک طرف می‌خواهید، دستی ویرایش نکنید: ours یعنی نسخهٔ شاخهٔ فعلی و theirs یعنی نسخهٔ شاخه‌ای که ادغام می‌شود. در rebase این دو برعکس می‌شوند، چون گیت کامیت‌های شما را روی طرف مقابل می‌چیند.","When you want a whole file from one side, do not edit it by hand: ours is the current branch and theirs is the branch being merged. In a rebase they swap, because Git replays your commits on top of the other side."],r:`git checkout --ours f|نسخهٔ شاخهٔ فعلی را نگه دار|Keep the current branch version\ngit checkout --theirs f|نسخهٔ شاخهٔ در حال ادغام را نگه دار|Keep the incoming version\ngit restore --ours f|شکل جدید همان دستور|Modern form of the same command\ngit restore --theirs f|شکل جدید برای طرف مقابل|Modern form for the incoming side\ngit merge -X ours other|در همهٔ تداخل‌ها سمت خودمان برنده باشد|Prefer our side in every conflict\ngit merge -X theirs other|سمت مقابل برنده باشد|Prefer their side\ngit diff --name-only --diff-filter=U|فقط فایل‌های دارای تداخل|Only conflicted files\ngit config merge.conflictStyle zdiff3|نشان دادن نسخهٔ پایه کنار دو طرف|Show the base version as well\ngit rerere|به‌خاطر سپردن و تکرار حل‌های قبلی|Remember and replay earlier resolutions`}]);
EXTRA["ssh"]=(EXTRA["ssh"]||[]).concat([{t:["ذخیرهٔ اعتبارنامه‌ها", "Storing credentials"],p:["اگر هر بار رمز یا توکن می‌پرسد، هنوز credential helper تنظیم نکرده‌اید. برای HTTPS یک helper انتخاب کنید یا کلاً به SSH سوییچ کنید؛ توکن را هرگز داخل آدرس ریموت ننویسید چون در config و تاریخچهٔ شل می‌ماند.","If Git keeps asking for a password or token, no credential helper is configured. Pick one for HTTPS or switch to SSH; never put a token inside the remote URL, it stays in config and your shell history."],r:`git config --global credential.helper store|ذخیرهٔ سادهٔ رمز در فایل (فقط روی دستگاه شخصی)|Plain storage on disk (personal machines only)\ngit config --global credential.helper cache|نگه‌داشتن در حافظه برای مدتی کوتاه|Keep it in memory for a short while\ngit config --global credential.helper manager|روی ویندوز: Git Credential Manager|On Windows: Git Credential Manager\ngit config --global credential.helper osxkeychain|روی مک: Keychain|On macOS: Keychain\ngh auth login|ورود و تنظیم اعتبارنامه با GitHub CLI|Sign in and configure credentials with GitHub CLI\ngit remote -v|ببینید ریموت HTTPS است یا SSH|Check whether the remote uses HTTPS or SSH\nssh -T git@github.com|تست اتصال SSH|Test the SSH connection`}]);
